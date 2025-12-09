// sync/push.ts

import { ensureMeta, metaGet, metaSet } from "@/app/db/meta";
import { dbMutex } from "@/app/db/mutex";
import {
    Attachments,
    HardwareObservation,

    HumanResponse,
    ProcessObservation,
    Rectification,
    userProgress,
} from "@/app/db/schema";
import { gt, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { type SQLiteDatabase } from "expo-sqlite";

/** Your API endpoint that accepts a consolidated push */
const PUSH_URL = "https://uat.icheck.elementree.co.in/api/native/sire/sync/push";

/** If you need to upload file:// attachments first, implement here. */
async function uploadAttachmentIfNeeded(att: any): Promise<string> {
    // Example: if local file (file://) or blob uri, upload then return HTTPS URL.
    // For now, pass-through:
    return att.url;
}

type PushPayload = {
    userProgress: any[];
    hardwareObservations: any[];
    processObservations: any[];
    humanResponses: any[];
    rectifications: any[];
    attachments: any[];
    clientPushedAt: number;
};

export async function pushPendingChanges(db: SQLiteDatabase) {
    return dbMutex.run(async () => {
        try {
            await ensureMeta(db);
            const lastPushStr = (await metaGet(db, "last_push_ts")) ?? "0";
            const lastPush = Number(lastPushStr) || 0;

            // Drizzle on the SAME db connection (already open via provider)
            const d = drizzle(db);

            // 1) Collect edited rows since last push
            const [ups, hws, pros, hums, rects, atts] = await Promise.all([
                d.select().from(userProgress).where(gt(userProgress.updatedAt, new Date(lastPush))),
                d.select().from(HardwareObservation).where(gt(HardwareObservation.updatedAt, new Date(lastPush))),
                d.select().from(ProcessObservation).where(gt(ProcessObservation.updatedAt, new Date(lastPush))),
                d.select().from(HumanResponse).where(gt(HumanResponse.updatedAt, new Date(lastPush))),
                // Push rectifications either when updated or explicitly pending
                d.select()
                    .from(Rectification)
                    .where(
                        sql`${Rectification.updatedAt} > ${lastPush} OR ${Rectification.reviewStatus} = 'pending'`
                    ),
                d.select().from(Attachments).where(gt(Attachments.updatedAt, new Date(lastPush))),
            ]);

            // If absolutely nothing to push, exit early.
            const nothingToPush =
                ups.length + hws.length + pros.length + hums.length + rects.length + atts.length === 0;
            if (nothingToPush) {
                return { pushed: false, reason: "no-local-changes" as const };
            }

            // 2) Prepare attachments (upload if needed)
            const attachmentsPrepared = [];
            for (const a of atts) {
                const url = await uploadAttachmentIfNeeded(a);
                attachmentsPrepared.push({ ...a, url });
            }

            // 3) Build payload
            const payload: PushPayload = {
                userProgress: ups,
                hardwareObservations: hws,
                processObservations: pros,
                humanResponses: hums,
                rectifications: rects,
                attachments: attachmentsPrepared,
                clientPushedAt: Date.now(),
            };

            // 4) Send to API
            const res = await fetch(PUSH_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                const txt = await res.text().catch(() => "");
                throw new Error(`Push failed (${res.status}): ${txt}`);
            }
            const server = await res.json().catch(() => ({} as any));
            // Expect server to return a "serverReceivedAt" or "serverUpdatedAt"
            const serverTs: number =
                Number(server?.serverUpdatedAt ?? server?.serverTime ?? Date.now());

            // 5) Mark rows as synced and advance last_push_ts in a transaction
            await db.withTransactionAsync(async () => {
                // If you keep a status flag, e.g., reviewStatus on Rectification:
                if (rects.length > 0) {
                    const ids = rects.map(r => r.id).filter(Boolean);
                    if (ids.length > 0) {
                        await db.runAsync(
                            `UPDATE rectification SET review_status='synced', updated_at = MAX(updated_at, ?) WHERE id IN (${ids.map(() => "?").join(",")})`,
                            [serverTs, ...ids]
                        );
                    }
                }

                // Bump meta cursor
                await metaSet(db, "last_push_ts", String(serverTs));
            });

            return { pushed: true, counts: { ups: ups.length, hws: hws.length, pros: pros.length, hums: hums.length, rects: rects.length, atts: atts.length } };
        } catch (e) {
            // Log and bubble up — caller can show a snackbar/toast
            console.error("[pushPendingChanges] error:", e);
            throw e;
        }
    });
}
