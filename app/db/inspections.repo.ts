// // src/db/inspections.repo.ts
import * as schema from "@/app/db/schema";
import { and, asc, desc, eq, getTableColumns, inArray, isNull, not } from "drizzle-orm";
import { drizzle } from "drizzle-orm/expo-sqlite";
import * as SQLite from 'expo-sqlite';
import { type SQLiteDatabase } from "expo-sqlite";
import { logToFile } from "../applog";

type FlatQuestion = {
    id: number;
    questionNo: string;
    chapter: number | null;
    section: number | null;
    question: string | null;
    responseType: string | null;
    sectionName: string | null;
    optionNames: string | null;
    Ranks: string | null;
    status: "Completed" | "Incomplete";
};

type DrizzleDB = ReturnType<typeof drizzle>;
let drizzleDb: ReturnType<typeof drizzle> | null = null;

// Initialize drizzleDb only once
const initDrizzleDb = async (sqliteDB: SQLiteDatabase) => {
    if (!drizzleDb) {
        drizzleDb = await drizzle(sqliteDB, { schema });
    }
};
export async function getInspectionsLocalByVessel(
    vesselId: number,
    sqlite: SQLiteDatabase
) {
    try {
        // Ensure drizzleDb is initialized
        const db = await drizzle(sqlite, { schema });

        // Query the VesselInspection table using Drizzle ORM
        const result = await db
            .select()
            .from(schema.VesselInspection)
            .where(eq(schema.VesselInspection.vesselId, vesselId))  // Use Drizzle model property directly
            .orderBy(desc(schema.VesselInspection.vesselId));


        // Filter based on PIQ and SIRE inspection types
        const piqInspections = result.filter((row: any) => row.isPIQ === true);
        const sireInspections = result.filter((row: any) => row.isPIQ === false);
        // Return success response
        return { success: true, data: { piqInspections, sireInspections } };

    } catch (error: any) {
        logToFile(JSON.stringify({ "[getInspectionsLocalByVessel] failed:": error }));
        // Return failure response
        return { success: false as const, error };
    }
}

type Attachment = {
    id: number;
    url: string | null;
    fileName: string | null;
    size: number | null;
    attachmentType: string | null;
    createdAt: string | null;
    updatedAt: string | null;
}

type ObsWithAttachments = {
    id: number;
    selectedOption: string | null;
    selectedConcern: string | null;
    comment: string | null;
    Attachment: Attachment[];
};

type UserProgressRowOut = {
    id: number;
    inspectionId: number;
    questionNo: string;
    remarks: string | null;
    response: string | null;
    photographNOC: any | null;
    hardwareComment: any | null,
    processComment: any | null,
    humanComment: any | null,
    hardwareNOC: any | null,
    processNOC: any | null,
    humanNOC: any | null,
    hardwareNAComment: any | null,
    humanNAComment: any | null,
    processNAComment: any | null,
    selectedHardWareOption: any | null,
    selectedHumanOption: any | null,
    selectedProcessOption: any | null,
    selectedPhotographOption: any | null,
    photographComment: any | null,
    isLastQuestion: any | null,
    Attachment: Attachment[];                    // UP-level attachments (if you keep them)
    hardwareObservation: ObsWithAttachments[];
    processObservation: ObsWithAttachments[];
    HumanResponse: ObsWithAttachments[];
};

type ObsBase = {
    id: number;
    selectedOption: string | null;
    comment: string | null;
    Attachment: Attachment[];
};

type HWPROC = ObsBase & { selectedConcern: string | null };

type HUMAN = ObsBase & {
    PIFComment: string | null;
    PIFOptions: string | null;
    selectedRank: string | null;
};

// const cache = new WeakMap<SQLiteDatabase, ReturnType<typeof drizzle>>();



// export function getDrizzle(sqlite?: SQLiteDatabase) {
//     // If caller passed a sync handle, use/cache it
//     if (isSyncHandle(sqlite)) {
//         const found = cache.get(sqlite!);
//         if (found) return found;
//         const db = drizzle(sqlite!, { schema });
//         cache.set(sqlite!, db);
//         return db;
//     }

//     // Otherwise: open our own sync DB and use that
//     const fallback = SQLite.openDatabaseSync("app.db");
//     try { fallback.execSync?.("PRAGMA foreign_keys = ON;"); } catch { }
//     const found = cache.get(fallback);
//     if (found) return found;
//     const db = drizzle(fallback, { schema });
//     cache.set(fallback, db);
//     return db;
// }
// let _sharedSyncDb: SQLiteDatabase | null = null;
// let _sharedDrizzle: ReturnType<typeof drizzle> | null = null;
// function ensureSharedSyncDb(): SQLiteDatabase {
//     if (_sharedSyncDb) return _sharedSyncDb;
//     const db = SQLite.openDatabaseSync("app.db");
//     try { db.execSync?.("PRAGMA foreign_keys = ON;"); } catch { }
//     _sharedSyncDb = db;
//     return db;
// }

// function isSyncHandle(db?: SQLiteDatabase) {
//     return !!db && typeof (db as any).execSync === "function";
// }

// const perHandleCache = new Map<SQLiteDatabase, ReturnType<typeof drizzle>>();

// export function getDrizzle(sqlite?: SQLiteDatabase) {
//     // Caller provided a sync handle (e.g., your own openDatabaseSync)
//     if (isSyncHandle(sqlite)) {
//         const existing = perHandleCache.get(sqlite!);
//         if (existing) return existing;
//         const db = drizzle(sqlite!, { schema });
//         perHandleCache.set(sqlite!, db);
//         return db;
//     }

//     // Otherwise, use the shared sync connection
//     if (_sharedDrizzle) return _sharedDrizzle;

//     const shared = ensureSharedSyncDb();
//     const db = drizzle(shared, { schema });
//     _sharedDrizzle = db;
//     perHandleCache.set(shared, db);
//     return db;
// }

export type OfflineObservationRow = {
    questionNo: string;
    questionDescription: string | null;
    observationValue: string | null;          // "Open" | "Closed" | etc.
    reviewStatus?: string | null;             // "Pending" | "Completed" | etc.
    totalObservations?: number;
    closedObservations?: number;
    completedObservations?: number;
    isChapter11?: boolean;
    responseDateOfCompletion?: string | null; // if chapter 11 (photoRect)
    photographNOC?: string | null;            // copied from user_progress
}

async function getQuestionsForChecklist(
    checklistId: number,
    companyId?: number | null,
    dbOrSqlite?: DrizzleDB | SQLiteDatabase
): Promise<Array<{ questionNo: string; Question: string }>> {
    const ddb = ensureDrizzle(dbOrSqlite);
    // @ts-ignore get the underlying sqlite from drizzle (expo adapter exposes .session.db)
    const sqlite: SQLiteDatabase =
        // try to grab from drizzle (expo adapter)
        ((ddb as any)?.session?.db as SQLiteDatabase) ||
        // or if dbOrSqlite was already sqlite, use it
        ((dbOrSqlite as any)?.getAllAsync ? (dbOrSqlite as SQLiteDatabase) : SQLite.openDatabaseSync('app.db'));
    const base: Array<{ question_no: string; Question: string }> =
        await sqlite.getAllAsync(
            `SELECT question_no, Question
       FROM checklist_questions
       WHERE checklist_id = ?
       ORDER BY chapter ASC, section ASC, id ASC`,
            [checklistId]
        );

    if (!companyId) {
        // Normalize to camel
        return base.map((b) => ({ questionNo: b.question_no, Question: b.Question }));
    }

    const overrides: Array<{ questionNo: string; Question: string }> =
        await sqlite.getAllAsync(
            `SELECT questionNo, Question
       FROM company_questions
       WHERE companyId = ? AND checklist_id = ?`,
            [companyId, checklistId]
        );

    const overrideMap = mapBy(overrides, "questionNo");

    return base.map((b) => {
        const qNo = b.question_no;
        const ovr = overrideMap[qNo];
        return { questionNo: qNo, Question: ovr?.Question ?? b.Question };
    });
}

export async function getQuestionsForChecklist(
    checklistId: number,
    companyId?: number | null,
    sqlite: SQLiteDatabase
): Promise<Array<{ questionNo: string; Question: string }>> {
    const base: Array<{ question_no: string; Question: string }> =
        await sqlite.getAllAsync(
            `SELECT question_no, Question
       FROM checklist_questions
       WHERE checklist_id = ?
       ORDER BY chapter ASC, section ASC, id ASC`,
            [checklistId]
        );

    if (!companyId) {
        // Normalize to camel
        return base.map((b) => ({ questionNo: b.question_no, Question: b.Question }));
    }

    const overrides: Array<{ questionNo: string; Question: string }> =
        await sqlite.getAllAsync(
            `SELECT questionNo, Question
       FROM company_questions
       WHERE companyId = ? AND checklist_id = ?`,
            [companyId, checklistId]
        );

    const overrideMap = mapBy(overrides, "questionNo");

    return base.map((b) => {
        const qNo = b.question_no;
        const ovr = overrideMap[qNo];
        return { questionNo: qNo, Question: ovr?.Question ?? b.Question };
    });
}

export async function getObservationForInspectionOffline(params: {
    inspectionId: any;
    checklistId: number;
    companyId?: number | null;
}): Promise<OfflineObservationRow[]> {
    const { inspectionId, checklistId, companyId } = params;

    // 1) User progress (INNER join rectification to ensure at least one rect exists)
    // We’ll still include observations (hardware/process/human) below.
    const userProgress: Array<{
        id: number;
        question_no: string;
        remarks: string | null;
        photographNOC: string | null;
    }> = await sqlite.getAllAsync(
        `SELECT DISTINCT up.id, up.question_no, up.remarks, up.photographNOC
     FROM user_progress up
     INNER JOIN rectification r ON r.user_progress_id = up.id
     WHERE up.inspectionId = ?`,
        [inspectionId]
    );

    if (!userProgress.length) {
        return []; // nothing to show
    }

    // 2) Questions with optional company overrides
    const questions = await getQuestionsForChecklist(checklistId, companyId ?? null);
    const questionMap = new Map<string, string>(
        questions.map((q) => [q.questionNo, q.Question])
    );

    const isSire = Number(checklistId) === 1;

    // Helpers to pull observation rows for a single UP row
    async function getHardwareObs(upId: number) {
        // include any rect tie (by hardware_id)
        const rows: Array<{
            id: number;
            selectedOption: string | null;
            comment: string | null;
            reviewStatus: string | null;
            observationValue: string | null;
        }> = await sqlite.getAllAsync(
            `SELECT hw.id,
              hw.selectedOption,
              hw.comment,
              r.reviewStatus,
              r.observationValue
       FROM hardware_observation hw
       LEFT JOIN rectification r ON r.hardware_id = hw.id AND r.user_progress_id = ?
       WHERE hw.user_progress_id = ?`,
            [upId, upId]
        );
        return rows;
    }

    async function getProcessObs(upId: number) {
        const rows: Array<{
            id: number;
            selectedOption: string | null;
            comment: string | null;
            reviewStatus: string | null;
            observationValue: string | null;
        }> = await sqlite.getAllAsync(
            `SELECT po.id,
              po.selectedOption,
              po.comment,
              r.reviewStatus,
              r.observationValue
       FROM process_observation po
       LEFT JOIN rectification r ON r.process_id = po.id AND r.user_progress_id = ?
       WHERE po.user_progress_id = ?`,
            [upId, upId]
        );
        return rows;
    }

    async function getHumanObs(upId: number) {
        const rows: Array<{
            id: number;
            selectedOption: string | null;
            comment: string | null;
            reviewStatus: string | null;
            observationValue: string | null;
        }> = await sqlite.getAllAsync(
            `SELECT hr.id,
              hr.selectedOption,
              hr.comment,
              r.reviewStatus,
              r.observationValue
       FROM human_response hr
       LEFT JOIN rectification r ON r.human_id = hr.id AND r.user_progress_id = ?
       WHERE hr.user_progress_id = ? AND (hr.selectedOption = 'Not as Expected' OR hr.selectedOption IS NULL)`,
            [upId, upId]
        );
        return rows;
    }

    // If Chapter 11 (Photos) we may take the first rect directly
    async function getFirstRectForUP(upId: number) {
        const rows: Array<{
            observationValue: string | null;
            reviewStatus: string | null;
            responseDateOfCompletion: string | null;
        }> = await sqlite.getAllAsync(
            `SELECT observationValue, reviewStatus, responseDateOfCompletion
       FROM rectification
       WHERE user_progress_id = ?
       ORDER BY id ASC
       LIMIT 1`,
            [upId]
        );
        return rows[0] ?? null;
    }

    const out: OfflineObservationRow[] = [];

    for (const up of userProgress) {
        const qNo = up.question_no;
        const qTitle = questionMap.get(qNo) ?? null;

        if (!isSire) {
            // Non-SIRE: just use the first rectification for the UP (like your server’s “non sire” path)
            const rect = await getFirstRectForUP(up.id);
            out.push({
                questionNo: qNo,
                questionDescription: qTitle,
                observationValue: rect?.observationValue ?? null,
                reviewStatus: rect?.reviewStatus ?? null,
                responseDateOfCompletion: rect?.responseDateOfCompletion ?? null,
            });
            continue;
        }

        // SIRE: aggregate hardware/process/human
        const [hw, proc, human] = await Promise.all([
            getHardwareObs(up.id),
            getProcessObs(up.id),
            getHumanObs(up.id),
        ]);

        // Chapter 11 special rule (based on left of qNo)
        const isChapter11 = String(qNo).split(".")[0] === "11";
        let photoRect: { observationValue: string | null; reviewStatus: string | null; responseDateOfCompletion: string | null } | null =
            null;

        if (isChapter11) {
            photoRect = await getFirstRectForUP(up.id);
        }

        // Compute final observation & review status (when not chapter 11)
        // Count totals
        const allObservationValues = [
            ...hw.map((x) => x.observationValue),
            ...proc.map((x) => x.observationValue),
            ...human.map((x) => x.observationValue),
        ].filter((v) => v != null) as string[];

        const totalObservations = allObservationValues.length;

        const closedObservations = allObservationValues.filter(
            (v) => v.toLowerCase() === "closed"
        ).length;

        const finalObservationValue =
            isChapter11
                ? (photoRect?.observationValue ?? null)
                : totalObservations > 0 && closedObservations === totalObservations
                    ? "Closed"
                    : "Open";

        const allReviewValues = [
            ...hw.map((x) => x.reviewStatus),
            ...proc.map((x) => x.reviewStatus),
            ...human.map((x) => x.reviewStatus),
        ].filter((v) => v != null) as string[];

        const completedObservations = allReviewValues.filter(
            (v) => v.toLowerCase() === "completed"
        ).length;

        const finalReviewValue =
            isChapter11
                ? (photoRect?.reviewStatus ?? null)
                : totalObservations > 0 && completedObservations === totalObservations
                    ? "Completed"
                    : "Pending";

        out.push({
            questionNo: qNo,
            questionDescription: qTitle,
            observationValue: finalObservationValue,
            totalObservations,
            closedObservations,
            completedObservations,
            reviewStatus: finalReviewValue,
            isChapter11,
            responseDateOfCompletion: photoRect?.responseDateOfCompletion ?? null,
            photographNOC: up.photographNOC ?? null,
        });
    }

    // Optional: sort the same way your server does (by chapter, section, question)
    // If you have a sort utility, call it here; otherwise basic sort by numeric parts:
    const sorted = out.sort((a, b) => {
        const pa = String(a.questionNo).split(".").map((n) => parseInt(n, 10) || 0);
        const pb = String(b.questionNo).split(".").map((n) => parseInt(n, 10) || 0);
        for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
            const da = pa[i] ?? 0;
            const db = pb[i] ?? 0;
            if (da !== db) return da - db;
        }
        return 0;
    });

    return sorted;
}

function ensureDrizzle(dbOrSqlite?: DrizzleDB | SQLiteDatabase) {
    if (!dbOrSqlite) {
        const sqlite = SQLite.openDatabaseSync('app.db');
        try { sqlite.execSync?.('PRAGMA foreign_keys = ON;'); } catch { }
        return drizzle(sqlite, { schema: { ChecklistQuestions: schema.ChecklistQuestions } });
    }
    // If caller passed SQLiteDatabase, wrap it
    // @ts-ignore – runtime check
    if (typeof (dbOrSqlite as any).runAsync === 'function') {
        const sqlite = dbOrSqlite as SQLiteDatabase;
        try { sqlite.execSync?.('PRAGMA foreign_keys = ON;'); } catch { }
        return drizzle(sqlite, { schema: { ChecklistQuestions: schema.ChecklistQuestions } });
    }
    // Otherwise it’s already a Drizzle DB
    return dbOrSqlite as DrizzleDB;
}

async function tableHasColumn(sqlite: SQLiteDatabase, table: string, column: string) {
    const rows = await sqlite.getAllAsync?.(`PRAGMA table_info(${table});`);
    return Array.isArray(rows) && rows.some((r: any) => r.name === column);
}

export async function getObservationForInspectionOffline(
    params: { inspectionId: number; checklistId: number; companyId?: number | null },
    dbOrSqlite?: DrizzleDB | SQLiteDatabase
): Promise<OfflineObservationRow[]> {
    const { inspectionId, checklistId } = params;

    // Build both: drizzle for ORM (questions), sqlite for raw SQL
    const ddb = ensureDrizzle(dbOrSqlite);
    // @ts-ignore get the underlying sqlite from drizzle (expo adapter exposes .session.db)
    const sqlite: SQLiteDatabase =
        // try to grab from drizzle (expo adapter)
        ((ddb as any)?.session?.db as SQLiteDatabase) ||
        // or if dbOrSqlite was already sqlite, use it
        ((dbOrSqlite as any)?.getAllAsync ? (dbOrSqlite as SQLiteDatabase) : SQLite.openDatabaseSync('app.db'));

    // --- Detect schema shape (Path 1 vs Path 2) ---
    const hasUPonRect = await tableHasColumn(sqlite, 'rectification', 'user_progress_id');
    const hasUPonHW = await tableHasColumn(sqlite, 'hardware_observation', 'user_progress_id');
    const hasUPonPO = await tableHasColumn(sqlite, 'process_observation', 'user_progress_id');
    const hasUPonHR = await tableHasColumn(sqlite, 'human_response', 'user_progress_id');

    const usePath1 = hasUPonRect && hasUPonHW && hasUPonPO && hasUPonHR;

    // 1) user_progress for this inspection
    const userProgress = await sqlite.getAllAsync?.(
        `SELECT DISTINCT id, question_no, remarks, photograph_noc
     FROM user_progress
     WHERE inspection_id = ?`,
        [inspectionId]
    ) as Array<{ id: number; question_no: string; remarks: string | null; photograph_noc: string | null }> | undefined;

    if (!userProgress || userProgress.length === 0) return [];

    // 2) get checklist questions (local) for titles
    const questions = await sqlite.getAllAsync?.(
        `SELECT question_no AS questionNo, question AS Question
     FROM checklist_questions
     WHERE checklist_id = ?`,
        [checklistId]
    ) as Array<{ questionNo: string; Question: string }>;

    const questionMap = new Map<string, string>((questions ?? []).map(q => [q.questionNo, q.Question]));
    const isSire = Number(checklistId) === 1;

    // helpers – Path 1 (has user_progress_id everywhere)
    async function getHardwareObsP1(upId: number) {
        return sqlite.getAllAsync?.(
            `SELECT hw.id,
              hw.selected_option  AS selectedOption,
              hw.comment          AS comment,
              r.review_status     AS reviewStatus,
              r.observation_value AS observationValue
       FROM hardware_observation hw
       LEFT JOIN rectification r
         ON r.hardware_id = hw.id AND r.user_progress_id = ?
       WHERE hw.user_progress_id = ?`,
            [upId, upId]
        ) as Promise<Array<{ id: number; selectedOption: string | null; comment: string | null; reviewStatus: string | null; observationValue: string | null }>>;
    }
    async function getProcessObsP1(upId: number) {
        return sqlite.getAllAsync?.(
            `SELECT po.id,
              po.selected_option  AS selectedOption,
              po.comment          AS comment,
              r.review_status     AS reviewStatus,
              r.observation_value AS observationValue
       FROM process_observation po
       LEFT JOIN rectification r
         ON r.process_id = po.id AND r.user_progress_id = ?
       WHERE po.user_progress_id = ?`,
            [upId, upId]
        ) as Promise<Array<any>>;
    }
    async function getHumanObsP1(upId: number) {
        return sqlite.getAllAsync?.(
            `SELECT hr.id,
              hr.selected_option  AS selectedOption,
              hr.comment          AS comment,
              r.review_status     AS reviewStatus,
              r.observation_value AS observationValue
       FROM human_response hr
       LEFT JOIN rectification r
         ON r.human_id = hr.id AND r.user_progress_id = ?
       WHERE hr.user_progress_id = ?
         AND (hr.selected_option = 'Not as Expected' OR hr.selected_option IS NULL)`,
            [upId, upId]
        ) as Promise<Array<any>>;
    }
    async function getFirstRectForUPP1(upId: number) {
        const rows = await sqlite.getAllAsync?.(
            `SELECT observation_value AS observationValue,
              review_status      AS reviewStatus,
              response_date_of_completion AS responseDateOfCompletion
       FROM rectification
       WHERE user_progress_id = ?
       ORDER BY id ASC
       LIMIT 1`,
            [upId]
        ) as Array<any>;
        return rows?.[0] ?? null;
    }

    // helpers – Path 2 (no user_progress_id; join via rectification_id on obs)
    async function getHardwareObsP2(_upId: number) {
        return sqlite.getAllAsync?.(
            `SELECT hw.id,
              hw.selected_option  AS selectedOption,
              hw.comment          AS comment,
              r.review_status     AS reviewStatus,
              r.observation_value AS observationValue
       FROM hardware_observation hw
       LEFT JOIN rectification r ON r.id = hw.rectification_id`
        ) as Promise<Array<any>>;
    }
    async function getProcessObsP2(_upId: number) {
        return sqlite.getAllAsync?.(
            `SELECT po.id,
              po.selected_option  AS selectedOption,
              po.comment          AS comment,
              r.review_status     AS reviewStatus,
              r.observation_value AS observationValue
       FROM process_observation po
       LEFT JOIN rectification r ON r.id = po.rectification_id`
        ) as Promise<Array<any>>;
    }
    async function getHumanObsP2(_upId: number) {
        return sqlite.getAllAsync?.(
            `SELECT hr.id,
              hr.selected_option  AS selectedOption,
              hr.comment          AS comment,
              r.review_status     AS reviewStatus,
              r.observation_value AS observationValue
       FROM human_response hr
       LEFT JOIN rectification r ON r.id = hr.rectification_id
       WHERE (hr.selected_option = 'Not as Expected' OR hr.selected_option IS NULL)`
        ) as Promise<Array<any>>;
    }
    async function getFirstRectForUPP2(_upId: number) {
        // No direct link to UP; best-effort: earliest rectification for photo chapter queries
        const rows = await sqlite.getAllAsync?.(
            `SELECT observation_value AS observationValue,
              review_status      AS reviewStatus,
              response_date_of_completion AS responseDateOfCompletion
       FROM rectification
       ORDER BY id ASC
       LIMIT 1`
        ) as Array<any>;
        return rows?.[0] ?? null;
    }

    const out: OfflineObservationRow[] = [];

    for (const up of userProgress) {
        const qNo = String(up.question_no);
        const qTitle = questionMap.get(qNo) ?? null;
        const isChapter11 = qNo.split('.')[0] === '11';

        if (!isSire) {
            // non-SIRE: just take first rect for this UP
            const rect = usePath1 ? await getFirstRectForUPP1(up.id) : await getFirstRectForUPP2(up.id);
            out.push({
                questionNo: qNo,
                questionDescription: qTitle,
                observationValue: rect?.observationValue ?? null,
                reviewStatus: rect?.reviewStatus ?? null,
                responseDateOfCompletion: rect?.responseDateOfCompletion ?? null,
                photographNOC: up.photograph_noc ?? null,
            });
            continue;
        }

        // SIRE: aggregate observations
        const [hw, po, hr] = usePath1
            ? await Promise.all([getHardwareObsP1(up.id), getProcessObsP1(up.id), getHumanObsP1(up.id)])
            : await Promise.all([getHardwareObsP2(up.id), getProcessObsP2(up.id), getHumanObsP2(up.id)]);

        let photoRect: { observationValue: string | null; reviewStatus: string | null; responseDateOfCompletion: string | null } | null = null;
        if (isChapter11) {
            photoRect = usePath1 ? await getFirstRectForUPP1(up.id) : await getFirstRectForUPP2(up.id);
        }

        const allObsValues = [
            ...(hw ?? []).map((x: any) => x.observationValue),
            ...(po ?? []).map((x: any) => x.observationValue),
            ...(hr ?? []).map((x: any) => x.observationValue),
        ].filter(Boolean) as string[];

        const totalObservations = allObsValues.length;
        const closedObservations = allObsValues.filter(v => v?.toLowerCase?.() === 'closed').length;

        const finalObservationValue = isChapter11
            ? (photoRect?.observationValue ?? null)
            : totalObservations > 0 && closedObservations === totalObservations
                ? 'Closed'
                : 'Open';

        const allReviewValues = [
            ...(hw ?? []).map((x: any) => x.reviewStatus),
            ...(po ?? []).map((x: any) => x.reviewStatus),
            ...(hr ?? []).map((x: any) => x.reviewStatus),
        ].filter(Boolean) as string[];

        const completedObservations = allReviewValues.filter(v => v?.toLowerCase?.() === 'completed').length;
        const finalReviewValue = isChapter11
            ? (photoRect?.reviewStatus ?? null)
            : totalObservations > 0 && completedObservations === totalObservations
                ? 'Completed'
                : 'Pending';

        out.push({
            questionNo: qNo,
            questionDescription: qTitle,
            observationValue: finalObservationValue,
            totalObservations,
            closedObservations,
            completedObservations,
            reviewStatus: finalReviewValue,
            isChapter11,
            responseDateOfCompletion: photoRect?.responseDateOfCompletion ?? null,
            photographNOC: up.photograph_noc ?? null,
        });
    }

    // sort numerically by questionNo (e.g., 1.2.10)
    // sort numerically by questionNo (e.g., "1.2.10")
    out.sort((a, b) => {
        const pa = String(a.questionNo).split('.').map(n => parseInt(n, 10) || 0);
        const pb = String(b.questionNo).split('.').map(n => parseInt(n, 10) || 0);
        for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
            const da = pa[i] ?? 0;
            const db = pb[i] ?? 0;
            if (da !== db) return da - db;
        }
        return 0;
    });


    return out;
}
// export async function getInspectionDataBySelectedInspectionIdLocal(
//     inspectionId: number,
//     sqlite: SQLiteDatabase
// ) {
//     try {
//         const db = await drizzle(sqlite, { schema });
//         const viqs = await db
//             .select({ questionId: schema.VesselInspectionQuestions.questionId })
//             .from(schema.VesselInspectionQuestions)
//             .where(eq(schema.VesselInspectionQuestions.inspectionId, inspectionId));

//         const questionNos = viqs.map(v => v.questionId).filter((q): q is string => !!q);
//         if (questionNos.length === 0) {
//             return { success: true as const, data: { questions: [], lastQuestion: null } };
//         }

//         await db.select({ c: sql<number>`COUNT(*)`.as('c') }).from(schema.ChecklistQuestions);

//         const qs = await db
//             .select({
//                 id: schema.ChecklistQuestions.id,
//                 questionNo: schema.ChecklistQuestions.questionNo,
//                 chapter: schema.ChecklistQuestions.chapter,
//                 section: schema.ChecklistQuestions.section,
//                 question: schema.ChecklistQuestions.question,
//                 responseType: schema.ChecklistQuestions.responseType,
//                 sectionName: schema.ChecklistQuestions.sectionName,
//                 optionNames: schema.ChecklistQuestions.optionNames,
//                 Ranks: schema.ChecklistQuestions.Ranks,
//             })
//             .from(schema.ChecklistQuestions)
//             .where(inArray(schema.ChecklistQuestions.questionNo, questionNos))
//             .orderBy(
//                 asc(schema.ChecklistQuestions.chapter),
//                 asc(schema.ChecklistQuestions.section),
//                 asc(schema.ChecklistQuestions.id),
//             );

//         if (qs.length === 0) {
//             return { success: true as const, data: { questions: [], lastQuestion: null } };
//         }

//         const completed = await db
//             .select({ questionNo: schema.userProgress.questionNo })
//             .from(schema.userProgress)
//             .where(
//                 and(
//                     eq(schema.userProgress.inspectionId, inspectionId),
//                     inArray(schema.userProgress.questionNo, questionNos),
//                 ),
//             );

//         const completedSet = new Set(completed.map(c => c.questionNo).filter(Boolean));

//         const lastRow = await db
//             .select({ questionNo: schema.userProgress.questionNo })
//             .from(schema.userProgress)
//             .where(and(eq(schema.userProgress.inspectionId, inspectionId), eq(schema.userProgress.isLastQuestion, 1 as any)))
//             .limit(1);

//         const lastQuestionNo = lastRow[0]?.questionNo ?? null;

//         const flatQuestions = qs.map(q => ({
//             id: q.id!,
//             questionNo: q.questionNo!,
//             chapter: q.chapter ?? null,
//             section: q.section ?? null,
//             question: q.question ?? null,
//             responseType: q.responseType ?? null,
//             sectionName: q.sectionName ?? null,
//             optionNames: q.optionNames ?? null,
//             Ranks: q.Ranks ?? null,
//             status: completedSet.has(q.questionNo!) ? 'Completed' : 'Incomplete',
//         }));

//         const lastQuestion =
//             (lastQuestionNo && flatQuestions.find((f: any) => f.questionNo === lastQuestionNo)) ||
//             flatQuestions[0] ||
//             null;

//         return { success: true as const, data: { questions: flatQuestions, lastQuestion } };

//     } catch (error) {
//         console.error('[getInspectionDataBySelectedInspectionIdLocal] error:', error);
//         return { success: false as const, data: { questions: [], lastQuestion: null } };
//     }
// }
export type InspectionQuestion = {
    id: number;
    questionNo: string;
    chapter: string | null;
    section: string | null;
    question: string | null;
    responseType: string | null;
    sectionName: string | null;
    optionNames: string | null;
    Ranks: string | null;
    status: "Completed" | "Incomplete";
};

export type InspectionDataResult = {
    success: true;
    data: {
        questions: any[]// InspectionQuestion[];
        lastQuestion: any //InspectionQuestion | null;
    };
};

export type InspectionDataError = {
    success: false;
    data: {
        questions: InspectionQuestion[];
        lastQuestion: null;
    };
};

export async function getInspectionDataBySelectedInspectionIdLocal(
    inspectionId: number,
    sqlite: SQLiteDatabase
): Promise<InspectionDataResult | InspectionDataError> {
    try {
        const db = drizzle(sqlite, { schema });

        // 1️⃣ Fetch question IDs for this inspection
        const viqs = await db
            .select({ questionId: schema.VesselInspectionQuestions.questionId })
            .from(schema.VesselInspectionQuestions)
            .where(eq(schema.VesselInspectionQuestions.inspectionId, inspectionId));

        const questionNos = viqs
            .map((v) => v.questionId)
            .filter((q): q is string => !!q);

        if (questionNos.length === 0) {
            return { success: true, data: { questions: [], lastQuestion: null } };
        }

        // 2️⃣ Fetch checklist questions
        const qs = await db
            .select({
                id: schema.ChecklistQuestions.id,
                questionNo: schema.ChecklistQuestions.questionNo,
                chapter: schema.ChecklistQuestions.chapter,
                section: schema.ChecklistQuestions.section,
                question: schema.ChecklistQuestions.question,
                responseType: schema.ChecklistQuestions.responseType,
                sectionName: schema.ChecklistQuestions.sectionName,
                optionNames: schema.ChecklistQuestions.optionNames,
                Ranks: schema.ChecklistQuestions.Ranks,
            })
            .from(schema.ChecklistQuestions)
            .where(inArray(schema.ChecklistQuestions.questionNo, questionNos))
            .orderBy(
                asc(schema.ChecklistQuestions.chapter),
                asc(schema.ChecklistQuestions.section),
                asc(schema.ChecklistQuestions.id)
            );

        if (qs.length === 0) {
            return { success: true, data: { questions: [], lastQuestion: null } };
        }

        // 3️⃣ Fetch completed questions
        const completedRows = await db
            .select({ questionNo: schema.userProgress.questionNo })
            .from(schema.userProgress)
            .where(
                and(
                    eq(schema.userProgress.inspectionId, inspectionId),
                    inArray(schema.userProgress.questionNo, questionNos)
                )
            )

        const completedSet = new Set(
            completedRows.map((c) => c.questionNo ?? "")
        );

        // 4️⃣ Fetch last question (marked isLastQuestion)
        const lastRow = await db
            .select({ questionNo: schema.userProgress.questionNo })
            .from(schema.userProgress)
            .where(and(eq(schema.userProgress.inspectionId, inspectionId), eq(schema.userProgress.isLastQuestion, true)))
            .limit(1);

        const lastQuestionNo = lastRow[0]?.questionNo ?? null;

        // 5️⃣ Flatten questions with status
        const flatQuestions = qs.map((q) => ({
            id: q.id ?? 0,
            questionNo: q.questionNo ?? "",
            chapter: q.chapter ?? null,
            section: q.section ?? null,
            question: q.question ?? null,
            responseType: q.responseType ?? null,
            sectionName: q.sectionName ?? null,
            optionNames: q.optionNames ?? null,
            Ranks: q.Ranks ?? null,
            status: completedSet.has(q.questionNo ?? "") ? "Completed" : "Incomplete",
        }));

        const lastQuestion =
            (lastQuestionNo &&
                flatQuestions.find((f) => f.questionNo === lastQuestionNo)) ||
            flatQuestions[0] ||
            null;

        return { success: true, data: { questions: flatQuestions, lastQuestion } };
    } catch (error) {
        console.error(
            "[getInspectionDataBySelectedInspectionIdLocal] error:",
            error
        );
        return {
            success: false,
            data: { questions: [], lastQuestion: null },
        };
    }
}
type RectItem = Record<string, any>;
type ResultPayload = {
    hardwareObservationArray: RectItem[];
    processObservationArray: RectItem[];
    humanObservationArray: RectItem[];
    photographArray: RectItem[];
};
const parseJsonArray = <T = any>(s: any): T[] => {
    if (s == null || s === "") return [];
    try {
        return JSON.parse(String(s));
    } catch {
        return [];
    }
};

async function generateSignedUrl(url: string): Promise<string> {
    return url;
}

// export async function fetchRectificationDataByQuestionLocal(params: {
//     questionNo: string;
//     inspectionId: any;
// }): Promise<{ success: boolean; message: string; data: ResultPayload }> {
//     const { questionNo, inspectionId } = params;

//     const db = SQLite.openDatabaseSync("app.db");

//     // 1) find the user_progress row for this inspection + question
//     const upRow = await db.getFirstAsync<{
//         id: number;
//         remarks: string | null;
//         photographNOC: string | null;
//     }>(
//         `SELECT id, remarks, photograph_noc AS photographNOC
//      FROM user_progress
//      WHERE inspection_id = ? AND question_no = ?
//      LIMIT 1`,
//         [inspectionId, questionNo]
//     );

//     if (!upRow) {
//         return {
//             success: true,
//             message: "Successfully fetched Rectification Data",
//             data: {
//                 hardwareObservationArray: [],
//                 processObservationArray: [],
//                 humanObservationArray: [],
//                 photographArray: [],
//             },
//         };
//     }

//     const userProgressId = upRow.id;

//     async function getObsWithRectAndAttachments(tableName: "hardware_observation" | "process_observation" | "human_response") {
//         // We group by rectification to aggregate its attachments.
//         // We still include obs columns so you have them in the merged output.
//         const rows = await db.getAllAsync<any>(
//             ` SELECT
//         o.id                      AS obs_id,
//         o.selected_option         AS selectedOption,
//         o.comment                 AS comment,
//         r.id                      AS rect_id,
//         r.observation_value       AS observationValue,
//         r.review_status           AS reviewStatus,
//         r.selected_photograph_option AS selectedPhotographOption,
//         r.response_date_of_completion AS responseDateOfCompletion,
//         -- attachments aggregated as JSON array
//         COALESCE(
//           '[' || GROUP_CONCAT(
//             JSON_OBJECT(
//               'id', a.id,
//               'url', a.url,
//               'fileName', a.file_name,
//               'size', a.size,
//               'attachmentType', a.attachment_type,
//               'createdAt', a.created_at,
//               'updatedAt', a.updated_at
//             )
//           , ',') || ']', '[]'
//         ) AS attachmentsJson
//       FROM ${tableName} o
//       LEFT JOIN rectification r
//         ON r.id = o.rectification_id
//        AND r.user_progress_id = ?
//       LEFT JOIN attachments a
//         ON a.rectification_id = r.id
//       WHERE o.user_progress_id = ?
//       GROUP BY o.id, r.id
//       ORDER BY o.id ASC
//       `,
//             [userProgressId, userProgressId]
//         );

//         // Post-process: parse attachments JSON and (optionally) sign URLs
//         const out: RectItem[] = [];
//         for (const row of rows) {
//             const atts = parseJsonArray<any>(row.attachmentsJson);
//             for (const a of atts) {
//                 if (a.url) a.url = await generateSignedUrl(a.url);
//             }

//             out.push({
//                 // observation fields
//                 id: row.obs_id,
//                 selectedOption: row.selectedOption ?? null,
//                 comment: row.comment ?? null,
//                 // rectification fields
//                 observationValue: row.observationValue ?? null,
//                 reviewStatus: row.reviewStatus ?? null,
//                 selectedPhotographOption: row.selectedPhotographOption ?? null,
//                 responseDateOfCompletion: row.responseDateOfCompletion ?? null,
//                 rectificationId: row.rect_id ?? null,
//                 // attachments (under the rectification)
//                 rectificationAttachments: atts,
//             });
//         }
//         return out;
//     }

//     // 2) collect 3 observation types
//     const [hardwareObservationArray, processObservationArray, humanObservationArray] =
//         await Promise.all([
//             getObsWithRectAndAttachments("hardware_observation"),
//             getObsWithRectAndAttachments("process_observation"),
//             getObsWithRectAndAttachments("human_response"),
//         ]);

//     const rectRows = await db.getAllAsync<any>(
//         `
//     SELECT
//       r.id,
//       r.selected_photograph_option AS selectedPhotographOption,
//       r.observation_value         AS observationValue,
//       r.review_status             AS reviewStatus,
//       r.response_date_of_completion AS responseDateOfCompletion,
//       COALESCE(
//         '[' || GROUP_CONCAT(
//           JSON_OBJECT(
//             'id', a.id,
//             'url', a.url,
//             'fileName', a.file_name,
//             'size', a.size,
//             'attachmentType', a.attachment_type,
//             'createdAt', a.created_at,
//             'updatedAt', a.updated_at
//           )
//         , ',') || ']', '[]'
//       ) AS attachmentsJson
//     FROM rectification r
//     LEFT JOIN attachments a
//       ON a.rectification_id = r.id
//     WHERE r.user_progress_id = ?
//     GROUP BY r.id
//     ORDER BY r.id ASC
//     `,
//         [userProgressId]
//     );

//     const photographArray: RectItem[] = [];
//     for (const r of rectRows) {
//         if (r.selectedPhotographOption === "Photo not Representative") {
//             const atts = parseJsonArray<any>(r.attachmentsJson);
//             for (const a of atts) {
//                 if (a.url) a.url = await generateSignedUrl(a.url);
//             }
//             photographArray.push({
//                 observationValue: r.observationValue ?? null,
//                 reviewStatus: r.reviewStatus ?? null,
//                 responseDateOfCompletion: r.responseDateOfCompletion ?? null,
//                 rectificationAttachments: atts,
//                 rectificationId: r.id,
//             });
//         }
//     }

//     return {
//         success: true,
//         message: "Successfully fetched Rectification Data",
//         data: {
//             hardwareObservationArray,
//             processObservationArray,
//             humanObservationArray,
//             photographArray,
//         },
//     };
// }

export async function fetchRectificationDataByQuestionLocal(params: {
    questionNo: string;
    inspectionId: number | string;
    // <- pass from useSQLiteContext()
}): Promise<{ success: boolean; message: string; data: ResultPayload }> {
    const { questionNo, inspectionId } = params;

    // 1) user_progress for this inspection + question
    const upRow = await db.getFirstAsync<{
        id: number;
        remarks: string | null;
        photographNOC: string | null;
    }>(
        `
    SELECT 
      id, 
      remarks, 
      photograph_noc AS photographNOC
    FROM user_progress
    WHERE inspection_id = ? AND question_no = ?
    LIMIT 1
    `,
        [inspectionId, questionNo]
    );

    if (!upRow) {
        return {
            success: true,
            message: "Successfully fetched Rectification Data",
            data: {
                hardwareObservationArray: [],
                processObservationArray: [],
                humanObservationArray: [],
                photographArray: [],
            },
        };
    }

    const userProgressId = upRow.id;

    async function getObsWithRectAndAttachments(
        tableName: "hardware_observation" | "process_observation" | "human_response"
    ) {
        const rows = await db.getAllAsync<any>(
            `
      SELECT
        o.id                          AS obs_id,
        o.selected_option             AS selectedOption,
        o.comment                     AS comment,
        r.id                          AS rect_id,
        r.observation_value           AS observationValue,
        r.review_status               AS reviewStatus,
        r.selected_photograph_option  AS selectedPhotographOption,
        r.response_date_of_completion AS responseDateOfCompletion,
        COALESCE(
          '[' || GROUP_CONCAT(
            JSON_OBJECT(
              'id', a.id,
              'url', a.url,
              'fileName', a.file_name,
              'size', a.size,
              'attachmentType', a.attachment_type,
              'createdAt', a.created_at,
              'updatedAt', a.updated_at
            )
          , ',') || ']', '[]'
        ) AS attachmentsJson
      FROM ${tableName} o
      LEFT JOIN rectification r
        ON r.id = o.rectification_id
       AND r.user_progress_id = ?
      LEFT JOIN attachments a
        ON a.rectification_id = r.id
      WHERE o.user_progress_id = ?
      GROUP BY o.id, r.id
      ORDER BY o.id ASC
      `,
            [userProgressId, userProgressId]
        );

        const out: RectItem[] = [];
        for (const row of rows) {
            const atts = parseJsonArray<any>(row.attachmentsJson);
            for (const a of atts) {
                if (a.url) a.url = await generateSignedUrl(a.url);
            }
            out.push({
                id: row.obs_id,
                selectedOption: row.selectedOption ?? null,
                comment: row.comment ?? null,
                observationValue: row.observationValue ?? null,
                reviewStatus: row.reviewStatus ?? null,
                selectedPhotographOption: row.selectedPhotographOption ?? null,
                responseDateOfCompletion: row.responseDateOfCompletion ?? null,
                rectificationId: row.rect_id ?? null,
                rectificationAttachments: atts,
            });
        }
        return out;
    }

    // 2) three observation types (parallel)
    const [
        hardwareObservationArray,
        processObservationArray,
        humanObservationArray,
    ] = await Promise.all([
        getObsWithRectAndAttachments("hardware_observation"),
        getObsWithRectAndAttachments("process_observation"),
        getObsWithRectAndAttachments("human_response"),
    ]);

    // 3) photo-not-representative rectifications (standalone)
    const rectRows = await db.getAllAsync<any>(
        `
    SELECT
      r.id,
      r.selected_photograph_option   AS selectedPhotographOption,
      r.observation_value            AS observationValue,
      r.review_status                AS reviewStatus,
      r.response_date_of_completion  AS responseDateOfCompletion,
      COALESCE(
        '[' || GROUP_CONCAT(
          JSON_OBJECT(
            'id', a.id,
            'url', a.url,
            'fileName', a.file_name,
            'size', a.size,
            'attachmentType', a.attachment_type,
            'createdAt', a.created_at,
            'updatedAt', a.updated_at
          )
        , ',') || ']', '[]'
      ) AS attachmentsJson
    FROM rectification r
    LEFT JOIN attachments a
      ON a.rectification_id = r.id
    WHERE r.user_progress_id = ?
    GROUP BY r.id
    ORDER BY r.id ASC
    `,
        [userProgressId]
    );

    const photographArray: RectItem[] = [];
    for (const r of rectRows) {
        if (r.selectedPhotographOption === "Photo not Representative") {
            const atts = parseJsonArray<any>(r.attachmentsJson);
            for (const a of atts) {
                if (a.url) a.url = await generateSignedUrl(a.url);
            }
            photographArray.push({
                observationValue: r.observationValue ?? null,
                reviewStatus: r.reviewStatus ?? null,
                responseDateOfCompletion: r.responseDateOfCompletion ?? null,
                rectificationAttachments: atts,
                rectificationId: r.id,
            });
        }
    }

    return {
        success: true,
        message: "Successfully fetched Rectification Data",
        data: {
            hardwareObservationArray,
            processObservationArray,
            humanObservationArray,
            photographArray,
        },
    };
}


export async function fetchUserProgressLocally(currentQuestion: any, inspectionId: any, sqlite?: SQLiteDatabase) {
    try {
        // 1) normalize connection
        const conn: SQLiteDatabase = sqlite ?? SQLite.openDatabaseSync('app.db');
        if (!sqlite) {
            try { conn.execSync?.('PRAGMA foreign_keys = ON;'); } catch { }
        }

        // (optional) Drizzle if you need it later
        const db = drizzle(conn, {
            schema: { HardwareObservation: schema.HardwareObservation, ProcessObservation: schema.ProcessObservation, HumanResponse: schema.HumanResponse, Attachments: schema.Attachments },
        });

        // 2) user_progress row
        const upRows = await conn.getAllAsync<any>(
            `
      SELECT
        *
      FROM user_progress
      WHERE inspection_id = ?
        AND question_no = ?
      LIMIT 1
      `,
            [inspectionId, currentQuestion]
        );

        if (!upRows.length) {
            // mirror your API’s empty shape
            return {
                id: -1,
                inspectionId,
                questionNo: currentQuestion,
                remarks: null,
                response: null,
                photographNOC: null,
                hardwareComment: null,
                processComment: null,
                humanComment: null,
                hardwareNOC: null,
                processNOC: null,
                humanNOC: null,
                selectedHardWareOption: null,
                selectedHumanOption: null,
                selectedProcessOption: null,
                selectedPhotographOption: null,
                photographComment: null,
                isLastQuestion: null,
                Attachment: [],
                hardwareObservation: [],
                processObservation: [],
                HumanResponse: [],
            };
        }

        const up = upRows[0] as any//UserProgressRowOut;
        // helperto get obs + rectification attachments
        async function getObsWithRectAndAttachments(
            conn: SQLiteDatabase,
            upId: number,
            tableName: 'hardware_observation' | 'process_observation' | 'human_response'
        ): Promise<HWPROC[] | HUMAN[]> {
            // Build a SELECT tailored to the table
            const isHuman = tableName === 'human_response';
            const isHWProc = !isHuman;

            const selectCols = isHuman
                ? `
      o.id                      AS obs_id,
      o.selected_option         AS selectedOption,
      o.comment                 AS comment,
      o.pif_comment             AS PIFComment,
      o.pif_options             AS PIFOptions,
      o.selected_rank           AS selectedRank,
    `
                : `
      o.id                      AS obs_id,
      o.selected_option         AS selectedOption,
      o.selected_concern        AS selectedConcern,
      o.comment                 AS comment,
    `;

            const groupByCols = isHuman
                ? 'o.id, o.pif_comment, o.pif_options, o.selected_rank'
                : 'o.id, o.selected_concern';

            // NOTE: attachments are aggregated from the linked rectification (r.id)
            const sql = `
    SELECT
      ${selectCols}
      COALESCE(
        '[' || GROUP_CONCAT(
          JSON_OBJECT(
            'id', a.id,
            'url', a.url,
            'fileName', a.file_name,
            'size', a.size,
            'attachmentType', a.attachment_type,
            'createdAt', a.created_at,
            'updatedAt', a.updated_at
          )
        , ',') || ']', '[]'
      ) AS attachmentsJson
    FROM ${tableName} o
    LEFT JOIN rectification r
      ON r.id = o.rectification_id
     AND r.user_progress_id = ?
    LEFT JOIN attachments a
      ON a.rectification_id = r.id
    WHERE o.user_progress_id = ?
    GROUP BY ${groupByCols}
    ORDER BY o.id ASC
  `;

            const rows = await conn.getAllAsync<any>(sql, [upId, upId]);

            const out: any[] = [];
            for (const row of rows) {
                const atts: Attachment[] = parseJsonArray(row.attachmentsJson);
                for (const a of atts) {
                    if (a.url) a.url = await generateSignedUrl(a.url);
                }

                if (isHuman) {
                    const item: HUMAN = {
                        id: row.obs_id,
                        selectedOption: row.selectedOption ?? null,
                        comment: row.comment ?? null,
                        PIFComment: row.PIFComment ?? null,
                        PIFOptions: row.PIFOptions ?? null,
                        selectedRank: row.selectedRank ?? null,
                        Attachment: atts,
                    };
                    out.push(item);
                } else {
                    const item: HWPROC = {
                        id: row.obs_id,
                        selectedOption: row.selectedOption ?? null,
                        selectedConcern: row.selectedConcern ?? null,
                        comment: row.comment ?? null,
                        Attachment: atts,
                    };
                    out.push(item);
                }
            }

            return out as any;
        }

        // 3) direct attachments on user_progress (if you store those)
        const upAttRows = await conn.getAllAsync<Attachment>(
            `
      SELECT
        id,
        url,
        file_name         AS fileName,
        size,
        attachment_type   AS attachmentType,
        created_at        AS createdAt,
        updated_at        AS updatedAt
      FROM attachments
      WHERE user_progress_id = ?
      ORDER BY id ASC
      `,
            [up.id]
        );
        for (const a of upAttRows) {
            if (a.url) a.url = await generateSignedUrl(a.url);
        }

        // 4) observations
        const [hw, proc, hum] = await Promise.all([
            getObsWithRectAndAttachments(conn, up.id, 'hardware_observation'),
            getObsWithRectAndAttachments(conn, up.id, 'process_observation'),
            getObsWithRectAndAttachments(conn, up.id, 'human_response'),
        ] as const);

        // const hw = await getObsWithRectAndAttachments(conn, up.id, 'hardware_observation'); // HWPROC[]
        // const proc = await getObsWithRectAndAttachments(conn, up.id, 'process_observation'); // HWPROC[]
        // const hum = await getObsWithRectAndAttachments(conn, up.id, 'human_response');      // HUMAN[]

        // Final shape (matches your API)
        return {

            ...up,
            Attachment: upAttRows,
            hardwareObservation: hw,
            processObservation: proc,
            HumanResponse: hum,

        };
    } catch (error) {
        return {
            success: false as const,
            data: { error },
        };
    }
}

const toBool = (v: any) =>
    v === true || v === 1 || v === '1' || v === 'true';

export async function storeUserProgressLocally(data: any, sqlite?: SQLiteDatabase) {
    // Centralized result to return on any early failure
    const fail = (stage: string, err: unknown) => ({
        success: false as const,
        data: {
            stage,
            message: err instanceof Error ? err.message : String(err),
            // Optional: include stack in dev builds only
            stack: err instanceof Error ? err.stack : undefined,
        },
    });

    // Basic input validation (quick feedback if critical fields are missing)
    if (!data) return fail("validate:payload", new Error("No data payload provided"));

    // Pull out fields up-front so we can reference them in error logs
    const {
        inspectionId,
        userId,
        companyId,
        questionNo,
        selectedHardWareOption,
        isHardwareNA,
        hardwareComment,
        processComment,
        selectedProcessOption,
        isProcessNA,
        isHumanNa,
        hardwareNOC,
        processNOC,
        humanNOC,
        response,
        IMOResponse,
        responseDate,
        responseOption,
        remarks,
        photographNOC,
        selectedPhotographOption,
        photographComment,
        deletedAttachmentIds,
        hardwareObservationArray,
        processObservationArray,
        humanObservationArray,
        files = [],
    } = data;

    // Validate minimal keys
    if (inspectionId == null) return fail("validate:inspectionId", new Error("inspectionId is required"));
    if (!questionNo) return fail("validate:questionNo", new Error("questionNo is required"));

    let conn: SQLiteDatabase | undefined;
    try {
        conn = sqlite ?? SQLite.openDatabaseSync("app.db");
    } catch (e) {
        return fail("open-connection", e);
    }

    // Enable FK once (best-effort), ignore if unsupported
    try {
        conn.execSync?.("PRAGMA foreign_keys = ON;");
    } catch { /* ignore */ }

    // Build Drizzle instance from the SAME connection
    let db: ReturnType<typeof drizzle>;
    try {
        db = drizzle(conn, {
            schema: {
                HardwareObservation: schema.HardwareObservation,
                ProcessObservation: schema.ProcessObservation,
                HumanResponse: schema.HumanResponse,
                Attachments: schema.Attachments,
                userProgress: schema.userProgress,
                Rectification: schema.Rectification
            },
        });
    } catch (e) {
        return fail("drizzle-init", e);
    }

    // Parse JSON fields safely
    let hwArr: any, procArr: any, humArr: any;
    try {
        hwArr = hardwareObservationArray
            ? JSON.parse(hardwareObservationArray)
            : { notAnswerable: false, natureOfConcerns: null, selectedOption: null, comment: "", observations: [] };
    } catch (e) {
        return fail("parse:hardwareObservationArray", e);
    }
    try {
        procArr = processObservationArray
            ? JSON.parse(processObservationArray)
            : { notAnswerable: false, natureOfConcerns: null, selectedOption: null, comment: "", observations: [] };
    } catch (e) {
        return fail("parse:processObservationArray", e);
    }
    try {
        humArr = humanObservationArray
            ? JSON.parse(humanObservationArray)
            : { notAnswerable: false, natureOfConcerns: null, selectedOption: null, comment: "", responses: [] };
    } catch (e) {
        return fail("parse:humanObservationArray", e);
    }

    // Group attachments (these helpers should be pure/local; wrap in try just in case)
    let humanAttachments: FileLike[][] = [];
    let hardwareAttachments: FileLike[][] = [];
    let processAttachments: FileLike[][] = [];
    let questionAttachments: any[] = [];
    try {
        humanAttachments = groupAttachments(files, "humanObservation");
        hardwareAttachments = groupAttachments(files, "hardwareObservation");
        processAttachments = groupAttachments(files, "processObservation");
        questionAttachments = files.filter((f: { fieldname: string }) => f.fieldname?.startsWith("question_"));
    } catch (e) {
        return fail("attachments:grouping", e);
    }

    const uploadedS3Keys: string[] = [];

    // Prepare the main body wrapped in a transaction.
    // We prefer `withTransactionAsync` if available; otherwise fall back to manual BEGIN/COMMIT/ROLLBACK.
    const runBody = async () => {
        // 1) mark previous last=false
        try {
            await db
                .update(schema.userProgress)
                .set({ isLastQuestion: false })
                .where(
                    and(
                        eq(schema.userProgress.inspectionId, inspectionId),
                        userId == null ? isNull(schema.userProgress.userId) : eq(schema.userProgress.userId, userId),
                        eq(schema.userProgress.isLastQuestion, true)
                    )
                );
        } catch (e) {
            throw new Error("update:previous-lastQuestion → " + (e as Error).message);
        }

        // 2) upsert current progress
        const now = new Date();
        const upRow = {
            inspectionId,
            questionNo,
            userId: userId ?? null,
            remarks: remarks ?? null,
            status: "Completed",
            isLastQuestion: true,
            hardwareNOC: hardwareNOC ?? null,
            processNOC: processNOC ?? null,
            humanNOC: humanNOC ?? null,
            photographNOC: photographNOC ?? null,
            isHardwareNA: toBool(isHardwareNA),
            isProcessNa: toBool(isProcessNA),
            isHumanNa: toBool(isHumanNa),
            hardwareComment: hardwareComment ?? null,
            processComment: processComment ?? null,
            selectedProcessOption: selectedProcessOption ?? null,
            selectedHardWareOption: selectedHardWareOption ?? null,
            response: response ?? null,
            imoResponse: IMOResponse ?? null,
            responseDate: responseDate ?? null,
            responseOption: responseOption ?? null,
            selectedPhotographOption: selectedPhotographOption ?? null,
            photographComment: photographComment ?? null,
            updatedAt: now,
            createdAt: now,
        };

        let userProgressId: number;
        try {
            const existing = await db
                .select({ id: schema.userProgress.id })
                .from(schema.userProgress)
                .where(and(eq(schema.userProgress.inspectionId, inspectionId), eq(schema.userProgress.questionNo, questionNo)))
                .limit(1);

            if (existing.length) {
                userProgressId = existing[0].id!;
                await db.update(schema.userProgress).set(upRow).where(eq(schema.userProgress.id, userProgressId));
            } else {
                await db.insert(schema.userProgress).values(upRow);
                // Read the last rowid from the SAME connection
                const last =
                    conn.getFirstSync?.<{ id: number }>("SELECT last_insert_rowid() AS id;") ??
                    (conn as any).getFirstAsync?.("SELECT last_insert_rowid() AS id;");
                userProgressId = (await last)?.id!;
                if (!userProgressId) throw new Error("Could not determine last_insert_rowid()");
            }
        } catch (e) {
            throw new Error("upsert:userProgress → " + (e as Error).message);
        }

        // 3) observations (run sequentially for deterministic errors; easier to debug)
        try {
            await handleObservations(
                db,
                schema.HardwareObservation,
                Array.isArray(hwArr) ? hwArr : hwArr?.observations ?? [],
                hardwareAttachments,
                userProgressId,
                "hardware",
                inspectionId,
                questionNo,
                uploadedS3Keys
            );
        } catch (e) {
            throw new Error("handleObservations:hardware → " + (e as Error).message);
        }

        try {
            await handleObservations(
                db,
                schema.ProcessObservation,
                Array.isArray(procArr) ? procArr : procArr?.observations ?? [],
                processAttachments,
                userProgressId,
                "process",
                inspectionId,
                questionNo,
                uploadedS3Keys
            );
        } catch (e) {
            throw new Error("handleObservations:process → " + (e as Error).message);
        }

        try {
            await handleHumanObservations(
                db,
                Array.isArray(humArr) ? humArr : humArr?.responses ?? [],
                humanAttachments,
                userProgressId,
                inspectionId,
                questionNo,
                uploadedS3Keys
            );
        } catch (e) {
            throw new Error("handleHumanObservations → " + (e as Error).message);
        }

        // 4) deleted attachments (use the SAME connection)
        try {
            if (deletedAttachmentIds) {
                const ids = JSON.parse(deletedAttachmentIds);
                if (Array.isArray(ids) && ids.length) {
                    const placeholders = ids.map(() => "?").join(",");
                    if ((conn as any).runAsync) {
                        await (conn as any).runAsync(
                            `DELETE FROM attachments WHERE id IN (${placeholders}) AND user_progress_id = ?;`,
                            [...ids, userProgressId]
                        );
                    } else if (conn.execSync) {
                        // execSync with params isn’t standard; build safe SQL only if ids are numeric
                        if (ids.every((n: any) => Number.isInteger(Number(n)))) {
                            conn.execSync(
                                `DELETE FROM attachments WHERE id IN (${ids.join(",")}) AND user_progress_id = ${userProgressId};`
                            );
                        } else {
                            throw new Error("Non-numeric IDs provided for deletion");
                        }
                    }
                }
            }
        } catch (e) {
            throw new Error("delete:attachments → " + (e as Error).message);
        }
    };

    // Execute with transaction control
    try {
        if ((sqlite as any)?.withTransactionAsync) {
            // Use the caller-provided db transaction facility (ensures same connection)
            await (sqlite as any).withTransactionAsync(async () => {
                await runBody();
            });
        } else {
            // Manual BEGIN/COMMIT/ROLLBACK on our connection
            try {
                conn.execSync?.("BEGIN");
            } catch { /* ignore */ }

            try {
                await runBody();
                try {
                    conn.execSync?.("COMMIT");
                } catch (e) {
                    // Attempt rollback if commit fails
                    try { conn.execSync?.("ROLLBACK"); } catch { /* ignore */ }
                    throw new Error("commit-failed → " + (e as Error).message);
                }
            } catch (e) {
                try {
                    conn.execSync?.("ROLLBACK");
                } catch { /* ignore */ }
                throw e; // bubble to outer catch
            }
        }
    } catch (e) {
        return fail("transaction", e);
    }

    return { success: true as const, message: "Progress saved locally" };
}

type FileLike = {
    originalname: string;
    mimetype: string;
    size: number;
};

type HandleObservationsOpts = {
    sqlite?: { getFirstAsync: (q: string) => Promise<{ id: number } | undefined> };
    uploadFile?: (key: string, file: FileLike) => Promise<void>;
};

const handleObservations = async (
    tx: any, // drizzle transaction or db
    Model: any, // HardwareObservation | ProcessObservation | HumanResponse table
    observations: Array<{
        id?: number;
        comment?: string | null;
        selectedOption?: string | null;
        selectedConcern?: string | null;
    }>,
    attachmentsGroups: FileLike[][], // same indexing as observations
    userProgressId: number,
    type: "hardware" | "process" | "human",
    inspectionId: number,
    questionNo: string,
    uploadedS3Keys: string[],
    opts: HandleObservationsOpts = {}
) => {
    if (!observations?.length) return;
    try {
        // Map the attachment link column based on the observation type
        // Make sure these match your Drizzle schema column names:
        const attachLinkKey =
            type === "hardware"
                ? "hardwareObservationId"
                : type === "process"
                    ? "processObservationId"
                    : "humanResponseId";

        // 1) Load existing rows for this userProgress
        const existing = await tx
            .select()
            .from(Model)
            .where(eq(Model.userProgressId, userProgressId));

        const existingMap = new Map<number, any>(
            existing
                .filter((r: any) => r.id != null)
                .map((r: any) => [Number(r.id), r])
        );

        // helper to fetch last inserted row id if obs.id wasn’t provided
        const getLastInsertId = async (): Promise<number | null> => {
            if (!opts.sqlite) return null;

            try {
                const row = await opts.sqlite.getFirstAsync?.(
                    "SELECT last_insert_rowid() AS id"
                );
                return row?.id ? Number(row.id) : null;
            } catch (error) {
                console.error("Failed to get last insert id:", error);
                return null;
            }
        };


        // helper to build S3 key and upload (no-op if no upload function)
        const pushAttachment = async (file: FileLike) => {
            const key = `inspections/${inspectionId}/${questionNo}/${type}/${Date.now()}-${file.originalname}`;
            if (opts.uploadFile) {
                await opts.uploadFile(key, file);
            }
            uploadedS3Keys.push(key);
            return key;
        };

        // 2) Upsert each observation + its attachments
        const observedIds: number[] = [];

        for (let i = 0; i < observations.length; i++) {
            const obs = observations[i];
            const now = new Date();

            let obsId: number | undefined = obs.id;
            const exists = obsId != null && existingMap.has(Number(obsId));

            if (exists) {
                // UPDATE
                await tx
                    .update(Model)
                    .set({
                        comment: obs.comment ?? null,
                        selectedOption: obs.selectedOption ?? null,
                        selectedConcern: obs.selectedConcern ?? null,
                        updatedAt: now,
                    })
                    .where(eq(Model.id, Number(obsId)));
            } else {
                // INSERT (let id autoincrement if not provided)
                await tx.insert(Model).values({
                    // if you want to preserve client-provided id and your schema allows it, include id: obs.id
                    comment: obs.comment ?? null,
                    selectedOption: obs.selectedOption ?? null,
                    selectedConcern: obs.selectedConcern ?? null,
                    userProgressId,
                    createdAt: now,
                    updatedAt: now,
                });

                // Try to get the new id (only needed if obs.id was absent)
                if (!obsId) {
                    obsId = (await getLastInsertId()) ?? undefined;
                }
            }

            if (obsId) observedIds.push(Number(obsId));

            // 2b) Attachments for this observation
            const files = attachmentsGroups?.[i] ?? [];
            for (const file of files) {
                const key = await pushAttachment(file);

                // Build attachment row
                const attachmentRow: any = {
                    attachmentType: file.mimetype,
                    url: key,
                    fileName: file.originalname,
                    size: file.size,
                    userProgressId, // if you have this FK in your schema
                    createdAt: now,
                    updatedAt: now,
                };

                // Link to the specific observation (hardware/process/human)
                if (obsId) {
                    attachmentRow[attachLinkKey] = obsId;
                }

                await tx.insert(schema.Attachments).values(attachmentRow);
            }
        }

        // 3) Delete observations that are no longer present
        const incomingIds = observations.filter(o => o.id != null).map(o => Number(o.id));
        if (existing.length && incomingIds.length) {
            await tx
                .delete(Model)
                .where(
                    and(
                        eq(Model.userProgressId, userProgressId),
                        not(inArray(Model.id, incomingIds))
                    )
                );
        } else if (existing.length && incomingIds.length === 0) {
            // if zero incoming ids, delete all for this userProgress
            await tx
                .delete(Model)
                .where(eq(Model.userProgressId, userProgressId));
        }
    } catch (error) {

        return {
            success: false as const,
            data: { error },
        };
    }
}

type HandleHumanOpts = {
    uploadFile?: (key: string, file: FileLike) => Promise<void>;
    deleteRemote?: (key: string) => Promise<void>;
    buildKey?: (p: { inspectionId: number; questionNo: string; rank: string | null; file: FileLike }) => string;
    humanIdColumnName?: keyof typeof schema.Attachments["_"]["columns"];
};

const toJsonArray = (v: any) => {
    if (Array.isArray(v)) return JSON.stringify(v);
    if (v == null || v === "") return null;
    return JSON.stringify([v]);
};


async function handleHumanObservations(
    db: any,                                  // drizzle instance (or transaction-bound instance)
    responses: Array<{
        id?: number;
        selectedRank: string | null;
        selectedOption?: string | null;
        comment?: string | null;
        pifComment?: string | null;
        pifOption?: string | string[] | null;
    }>,
    attachmentsGroups: FileLike[][],          // same index as `responses`; can be [] if none
    userProgressId: number,
    inspectionId: number,
    questionNo: string,
    uploadedS3Keys: string[],
    opts: HandleHumanOpts = {}
) {
    if (!Array.isArray(responses) || responses.length === 0) return;
    try {
        const {
            uploadFile,
            deleteRemote,
            buildKey = ({ inspectionId, questionNo, rank, file }) => {
                const baseName =
                    (file as any).originalname ??
                    (file as any).name ??
                    "file";

                return `inspections/${inspectionId}/${questionNo}/human/${rank ?? "unknown"}/${Date.now()}-${baseName}`;
            },
            humanIdColumnName,
        } = opts;

        // If a dynamic FK column name is used for attachments, lock it down & get a typed column handle
        type HumanIdKey = "humanId" | "rectificationId"; // adjust to your schema
        const cols: any = getTableColumns(schema.Attachments);
        let idCol: (typeof cols)[HumanIdKey] | undefined;
        let idKey: HumanIdKey | undefined;

        if (humanIdColumnName) {
            const key = humanIdColumnName as string;
            if (key === "humanId" || key === "rectificationId") {
                idKey = key;
                idCol = cols[key];
            } else {
                throw new Error(`Invalid humanIdColumnName: ${key}`);
            }
        }
        const existing = await db
            .select()
            .from(schema.HumanResponse)
            .where(eq(schema.HumanResponse.userProgressId, userProgressId));
        const incomingRanks = responses.map(r => r.selectedRank ?? null);
        const stale = existing.filter((e: any) => !incomingRanks.includes(e.selectedRank ?? null));
        if (stale.length > 0) {
            if (idCol) {
                const staleIds = stale.map((s: any) => s.id).filter(Boolean) as number[];
                if (staleIds.length) {
                    // Fetch attachments to optionally delete remote files
                    const staleAttRows = await db
                        .select()
                        .from(schema.Attachments)
                        .where(inArray(idCol, staleIds));

                    // remote delete if needed
                    if (deleteRemote) {
                        for (const a of staleAttRows) {
                            if (a.url) {
                                try { await deleteRemote(a.url); } catch { /* ignore */ }
                            }
                        }
                    }

                    // DB delete attachments
                    await db
                        .delete(schema.Attachments)
                        .where(inArray(idCol, staleIds));
                }
            }

            // Delete stale human responses
            await db
                .delete(schema.HumanResponse)
                .where(and(
                    eq(schema.HumanResponse.userProgressId, userProgressId),
                    inArray(schema.HumanResponse.id, stale.map((s: any) => s.id).filter(Boolean) as number[])
                ));
        }

        // 4) Upsert each incoming response by (userProgressId, selectedRank)
        for (let i = 0; i < responses.length; i++) {
            const resp = responses[i];
            const now = new Date();

            // Look up existing for this (UP, Rank)
            const rankCond =
                resp.selectedRank == null
                    ? isNull(schema.HumanResponse.selectedRank)
                    : eq(schema.HumanResponse.selectedRank, resp.selectedRank);

            const existingOne = await db
                .select({ id: schema.HumanResponse.id })
                .from(schema.HumanResponse)
                .where(and(
                    eq(schema.HumanResponse.userProgressId, userProgressId),
                    rankCond
                ))
                .limit(1);

            const baseData = {
                selectedOption: resp.selectedOption ?? null,
                comment: resp.comment ?? "mmm", // keep your default
                PIFComment: resp.pifComment ?? null,
                PIFOptions: toJsonArray(resp.pifOption),
                updatedAt: now,
            };

            let humanId: number;

            if (existingOne.length) {
                // update
                const rankCond =
                    resp.selectedRank == null
                        ? isNull(schema.HumanResponse.selectedRank)
                        : eq(schema.HumanResponse.selectedRank, resp.selectedRank);

                // UPDATE
                await db
                    .update(schema.HumanResponse)
                    .set(baseData)
                    .where(and(
                        eq(schema.HumanResponse.userProgressId, userProgressId),
                        rankCond
                    ));

                // (Do the same anywhere else you match on selectedRank, e.g. SELECT/DELETE:)
                const existingOne = await db
                    .select({ id: schema.HumanResponse.id })
                    .from(schema.HumanResponse)
                    .where(and(
                        eq(schema.HumanResponse.userProgressId, userProgressId),
                        rankCond
                    ))
                    .limit(1);

                humanId = existingOne[0].id!;
            } else {
                // insert
                const inserted = await db
                    .insert(schema.HumanResponse)
                    .values({
                        userProgressId,
                        selectedRank: resp.selectedRank ?? null,
                        ...baseData,
                        createdAt: now,
                    })
                    .returning({ id: schema.HumanResponse.id });

                humanId = inserted[0]?.id as number;
            }

            // 5) Optional: handle attachments for THIS response index
            if (idKey && idCol && Array.isArray(attachmentsGroups?.[i]) && attachmentsGroups[i].length) {
                for (const file of attachmentsGroups[i]) {
                    if (!uploadFile) continue; // skip if no uploader provided

                    const key = buildKey({ inspectionId, questionNo, rank: resp.selectedRank ?? null, file });
                    await uploadFile(key, file);
                    uploadedS3Keys.push(key);

                    // Compose insert values with a computed FK column in a typed-friendly way
                    const baseAttValues = {
                        attachmentType: (file as any).mimetype ?? (file as any).type ?? null,
                        url: key,
                        fileName: (file as any).originalname ?? (file as any).name ?? null,
                        size: (file as any).size ?? null,
                        userProgressId,
                        createdAt: now,
                        updatedAt: now,
                    } satisfies Omit<typeof schema.Attachments.$inferInsert, HumanIdKey>;

                    await db.insert(schema.Attachments).values({
                        ...baseAttValues,
                        [idKey]: humanId,
                    } as typeof schema.Attachments.$inferInsert);
                }
            }
        }
    } catch (error) {
        console.log(error);
        return {
            success: false as const,
            data: { error },
        };
    }
}


const groupAttachments = (files: any, prefix: string) => {
    const attachmentsByObservation: any = {};
    if (!files) return attachmentsByObservation;
    for (const file of files.filter((f: { fieldname: string; }) => f.fieldname.startsWith(prefix))) {
        const match = file.fieldname.match(new RegExp(`${prefix}_(\\d+)_`));
        if (match) {
            const obsIndex = parseInt(match[1]);
            if (!attachmentsByObservation[obsIndex]) attachmentsByObservation[obsIndex] = [];
            attachmentsByObservation[obsIndex].push(file);
        }
    }
    return attachmentsByObservation;
}
type VesselTypeKey = 'isChemical' | 'isLNG' | 'isLPG' | 'isOil';
type VesselTypeFlags = Record<VesselTypeKey, boolean>;

export async function getQuestionsByVesselsDrizzle(
    sqliteDB: SQLiteDatabase,
    vessels: VesselTypeFlags,
    isPIQ?: boolean,
    checklistId?: number
) {
    // Convert flags object to string[] if needed
    const vesselKeys: string[] = Array.isArray(vessels)
        ? vessels
        : (Object.keys(vessels).filter((k) => vessels[k as VesselTypeKey]) as string[]);

    const Questions = new Map<number, any>();
    let companyQuestionsMap: Record<string, any> = {};
    let questions: any[] = [];

    try {
        const db = drizzle(sqliteDB, { schema });
        if (checklistId === undefined || vesselKeys === undefined || isPIQ === undefined) {
            throw new Error("checklistId and vessel types are required");
        }

        // 1️⃣ Fetch ChecklistTemplate
        const checklistTemplates = await db
            .select()
            .from(schema.ChecklistTemplate)
            .where(eq(schema.ChecklistTemplate.checklistId, checklistId));

        const checklistTemplate = checklistTemplates[0];
        if (!checklistTemplate) throw new Error("ChecklistTemplate not found");

        // 2️⃣ Fetch ChecklistQuestions
        const baseQuestions = await db
            .select()
            .from(schema.ChecklistQuestions)
            .where(eq(schema.ChecklistQuestions.checklistId, checklistId));

        // 3️⃣ Fetch CompanyQuestions if companyId exists
        if (checklistTemplate.companyId) {
            questions = await db
                .select()
                .from(schema.CompanyQuestions)
                .where(and(
                    eq(schema.CompanyQuestions.checklistId, checklistId),
                    isPIQ ? eq(schema.CompanyQuestions.isPIQ, true) : undefined
                ));
        } else {
            const companyQuestions = await db
                .select()
                .from(schema.CompanyQuestions)
                .where(eq(schema.CompanyQuestions.checklistId, checklistId));

            companyQuestionsMap = companyQuestions.reduce((acc, q) => {
                if (q.questionNo != null) acc[String(q.questionNo)] = q;
                return acc;
            }, {} as Record<string, any>);

            questions = baseQuestions.map((q) => companyQuestionsMap[q.questionNo!] || q);
        }

        // 4️⃣ Filter by vessels
        let filteredItems: any[] = [];
        if (vesselKeys.length > 0) {
            for (const vesselKey of vesselKeys) {
                const matched = questions.filter(
                    (item) => item[vesselKey] === true || item[vesselKey] == null
                );
                filteredItems.push(...matched);
            }
        } else {
            filteredItems = questions;
        }

        // 5️⃣ Map unique questions
        filteredItems.forEach((item) => {
            const questionNo = item.questionNo;
            if (!Questions.has(questionNo)) {
                Questions.set(questionNo, {
                    question: item.question,
                    sectionName: item.sectionName,
                    questionType: item.questionType,
                    rank: item.Ranks,
                });
            }
        });

        const uniqueQuestions = Array.from(
            Questions,
            ([questionNo, { question, sectionName, questionType, rank }]) => ({
                questionNo,
                Question: question,
                sectionName,
                questionType,
                rank,
            })
        );

        return { success: true, message: "", data: uniqueQuestions };
    } catch (error: any) {
        return {
            success: false,
            message: "Error fetching inspection questions",
            error: error.message,
        };
    }
}

export const CreateNewVesselInspectionLocally = async (data: any, sqlite: SQLiteDatabase) => {
    const { vesselId, questions, userId, } = data;
    const results: any[] = [];

    try {
        const db = drizzle(sqlite, { schema });
        const sireInspectionResult = await db.insert(schema.VesselInspection).values({
            vesselId,
            userId,
            isPIQ: data.isPIQ,
            dateOfInspection: data.dateOfInspection,
            placeOfInspection: data.placeOfInspection,
            inspectorNames: JSON.stringify(data.inspectorNames) || '',
            checklistRemark: data.checkListRemark,
            isReviewCompleted: false,
            progress: '0',
            status: '',
            inspectionName: data.inspectionName,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
        const inspectionId = sireInspectionResult.lastInsertRowId;
        for (const question of questions) {
            try {
                await db.insert(schema.VesselInspectionQuestions).values({
                    inspectionId,              // use lastInsertRowid
                    rank: question.rank,
                    questionId: question.questionNo,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                });
                results.push({ question, success: true });
            } catch (qError) {
                results.push({ question, success: false, error: (qError as Error).message });
            }
        }
        return { success: true, inspectionId, questionResults: results };
    } catch (error: any) {
        return {
            success: false,
            message: "Error creating vessel inspection locally",
            error: error.message,
        };
    }
};

export const deleteVesselInspectionLocally = async (
    inspectionId: number,
    sqlite: SQLiteDatabase
) => {
    try {
        const db = drizzle(sqlite, { schema });

        await db.delete(schema.VesselInspection)
            .where(eq(schema.VesselInspection.inspectionId, inspectionId));

        return { success: true, message: "Deleted successfully" };
    } catch (error: any) {
        return {
            success: false,
            message: "Error deleting vessel inspection locally",
            error: error.message,
        };
    }
};

