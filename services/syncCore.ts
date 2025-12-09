// src/services/syncCore.ts
import { syncSingleVesselFromServer } from "@/app/sync/DemoSync";
import { syncFromApi } from "@/services/SireService";
import type { SQLiteDatabase } from "expo-sqlite";
export type SyncResult = { ok: true } | { ok: false };

export async function syncAfterLoginCore(opts: {
    sqlite: SQLiteDatabase;          // must be provided (same DB file)
    vesselId: number | string;
    userId: number;
}): Promise<SyncResult> {
    let syncResponse
    try {
        // Pull from server
        const resp: any = await syncFromApi(opts.vesselId, opts.userId);

        syncResponse = await syncSingleVesselFromServer(resp.data, opts.sqlite);

        console.log('syncResponse!Array================', syncResponse);


        // alert('syncAfterLogin called Successfully')
        return { ok: true };
    } catch (e: any) {
        console.log('syncResponsefalse================', syncResponse);
        //  alert('syncAfterLogin failed')
        return { ok: false };
    }
}
