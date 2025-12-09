// db/runQuery.ts
import {
    Attachments,
    ChecklistQuestions,
    ChecklistTemplate,
    CompanyQuestions,
    CompanySire,
    HardwareObservation,
    HumanResponse,
    Message,
    ProcessObservation,
    QuestionRisk,
    Rectification,
    VesselInspection,
    VesselInspectionQuestions,
    userProgress,
} from '@/app/db/schema';
import { drizzle } from "drizzle-orm/expo-sqlite";
import * as SQLite from "expo-sqlite";
import { type SQLiteDatabase } from "expo-sqlite";

const schema = {
    VesselInspection,
    VesselInspectionQuestions,
    userProgress,
    ProcessObservation,
    HumanResponse,
    HardwareObservation,
    Rectification,
    CompanySire,
    CompanyQuestions,
    ChecklistQuestions,
    ChecklistTemplate,
    Attachments,
    Message,
    QuestionRisk,
};

function isSyncHandle(db?: SQLiteDatabase) {
    return !!db && typeof (db as any).execSync === "function";
}

export async function runQuery<T>(
    job: (db: ReturnType<typeof drizzle>) => Promise<T>,
    sqlite?: SQLiteDatabase
): Promise<T> {
    let handle: SQLiteDatabase;

    try {
        if (isSyncHandle(sqlite)) {
            handle = sqlite!;
        } else {
            // Fallback → always safe
            handle = await SQLite.openDatabaseAsync("app.db");
        }

        // Enforce foreign key constraints
        try {
            handle.execSync?.("PRAGMA foreign_keys = ON;");
        } catch {
            /* ignore */
        }

        const db = drizzle(handle, { schema });

        return await job(db);
    } catch (err) {
        console.error("[runQuery] ❌ Failed:", err);
        throw err;
    }
}
