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
    userProgress,
    VesselInspection,
    VesselInspectionQuestions
} from "@/app/db/schema";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { SQLiteDatabase } from "expo-sqlite";
import { logToFile } from "../applog";

const schema = {
    Attachments,
    ChecklistQuestions,
    ChecklistTemplate,
    HardwareObservation,
    HumanResponse,
    ProcessObservation,
    Rectification,
    VesselInspection,
    VesselInspectionQuestions,
    userProgress,
    CompanySire,
    CompanyQuestions,
    Message,
    QuestionRisk
};

let drizzleDb: ReturnType<typeof drizzle> | null = null;

// Initialize drizzleDb only once
const initDrizzleDb = async (sqliteDB: SQLiteDatabase) => {
    if (!drizzleDb) {
        drizzleDb = await drizzle(sqliteDB, { schema });
    }
};

// Utility to convert to boolean
const toBool = (val: any): boolean => {
    if (val === 'true' || val === 1 || val === true) return true;
    if (val === 'false' || val === 0 || val === false) return false;
    return false;
};

// Utility to convert to date value
const toDateVal = (v: any) => (v ? new Date(v) : new Date());

// Ensures the value is always an array
const ensureArray = <T = any>(v: T | T[] | null | undefined): T[] =>
    v == null ? [] : Array.isArray(v) ? v : [v];

// Chunk an array into smaller arrays of a specific size
const chunk = <T,>(arr: T[], size: number): T[][] => {
    const out: T[][] = [];
    for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
    return out;
};

// Main sync function
export async function syncSingleVesselFromServer(
    vessel: any,
    sqliteDB: SQLiteDatabase
) {
    let isSyncSuccess = false;  // Success flag for the sync operation
    try {
        // Initialize drizzleDb with the given sqliteDB
        await initDrizzleDb(sqliteDB);

        // Start the transaction
        await sqliteDB.withTransactionAsync(async () => {
            const inspections = ensureArray(vessel?.vesselInspection);
            const checklistQs = ensureArray(vessel?.checklistQuestions);
            const templates = ensureArray(vessel?.checklistTemplate);


            // Insert templates into the database
            for (const temp of templates) {
                await drizzleDb!!.insert(ChecklistTemplate).values({
                    checklistId: temp.checklistId,
                    name: temp.name,
                    createdBy: temp.createdBy,
                }).onConflictDoUpdate({
                    target: ChecklistTemplate.checklistId,
                    set: {
                        name: temp.name,
                        createdBy: temp.createdBy,
                    },
                });
            }

            // --- Checklist Questions ---
            const toRow = (ques: any) => ({
                id: ques.id,
                chapter: ques.chapter ?? ques.Chapter ?? null,
                section: ques.section ?? ques.Section ?? null,
                questionNo: ques.questionNo ?? ques.question_no ?? ques.questionId ?? null,
                question: ques.question ?? ques.Question ?? null,
                sectionName: ques.sectionName ?? ques.section_name ?? null,
                shortText: ques.shortText ?? ques.short_text ?? null,
                questionType: ques.questionType ?? ques.question_type ?? null,
                Chemical: toBool(ques.Chemical ?? ques.chemical ?? 0),
                LNG: toBool(ques.LNG ?? ques.lng ?? 0),
                LPG: toBool(ques.LPG ?? ques.lpg ?? 0),
                Oil: toBool(ques.Oil ?? ques.oil ?? 0),
                Conditional: toBool(ques.Conditional ?? ques.conditional ?? 0),
                hardwareResponseType: ques.hardwareResponseType ?? ques.hardware_response_type ?? null,
                humanResponseType: ques.humanResponseType ?? ques.human_response_type ?? null,
                processResponseType: ques.processResponseType ?? ques.process_response_type ?? null,
                roviqList: ques.roviqList ?? ques.roviq_list ?? null,
                inspectionGuidance: ques.inspectionGuidance ?? ques.inspection_guidance ?? null,
                negativeObservationGrounds: ques.negativeObservationGrounds ?? ques.negative_observation_grounds ?? null,
                inspectorActions: ques.inspectorActions ?? ques.inspector_actions ?? null,
                expectedEvidence: ques.expectedEvidence ?? ques.expected_evidence ?? null,
                hardwareGuidance: ques.hardwareGuidance ?? ques.hardware_guidance ?? null,
                processGuidance: ques.processGuidance ?? ques.process_guidance ?? null,
                humanGuidance: ques.humanGuidance ?? ques.human_guidance ?? null,
                tmsaGuidance: ques.tmsaGuidance ?? ques.tmsa_guidance ?? null,
                responseType: ques.responseType ?? ques.response_type ?? null,
                optionNames: ques.optionNames ?? ques.option_names ?? null,
                isPIQ: toBool(ques.isPIQ ?? ques.is_piq ?? 0),
                Ranks: ques.Ranks ?? ques.ranks ?? null,
                checklistId: ques.checklistId ?? ques.checklist_id ?? vessel?.checklistId ?? null,
                createdAt: toDateVal(ques.createdAt ?? ques.created_at),
                updatedAt: toDateVal(ques.updatedAt ?? ques.updated_at),
            });

            // Insert checklist questions in chunks
            for (const c of chunk(checklistQs.map(toRow), 200)) {
                await drizzleDb!!.insert(ChecklistQuestions).values(c).onConflictDoUpdate({
                    target: ChecklistQuestions.id,
                    set: {
                        question: sql`excluded.question`,
                        updatedAt: sql`excluded.updated_at`,
                    },
                });
            }

            // --- Inspection-related rows ---
            const viRows: typeof VesselInspection.$inferInsert[] = [];
            const viqRows: typeof VesselInspectionQuestions.$inferInsert[] = [];
            const upRows: typeof userProgress.$inferInsert[] = [];
            const hwRows: typeof HardwareObservation.$inferInsert[] = [];
            const procRows: typeof ProcessObservation.$inferInsert[] = [];
            const humRows: typeof HumanResponse.$inferInsert[] = [];
            const rectRows: typeof Rectification.$inferInsert[] = [];
            const attRows: typeof Attachments.$inferInsert[] = [];

            // Process each inspection
            for (const insp of inspections) {
                viRows.push({
                    inspectionId: insp.inspectionId,
                    vesselId: insp.vesselId ?? vessel.vesselId,
                    userId: insp.userId ?? null,
                    isPIQ: !!insp.isPIQ,
                    dateOfInspection: insp.dateOfInspection,
                    placeOfInspection: insp.placeOfInspection ?? null,
                    inspectorNames: Array.isArray(insp.inspectornames) ? JSON.stringify(insp.inspectornames) : null,
                    checklistRemark: insp.checklistRemark ?? null,
                    isReviewCompleted: !!insp.isReviewCompleted,
                    progress: insp.progress ? JSON.stringify(insp.progress) : null,
                    status: insp.status ?? "InProgress",
                    inspectionName: insp.inspectionName ?? null,
                    createdAt: toDateVal(insp.createdAt),
                    updatedAt: toDateVal(insp.updatedAt),
                });

                // Process vessel inspection questions
                for (const viq of ensureArray(insp.vesselInspectionQuestion)) {
                    viqRows.push({
                        id: viq.id,
                        inspectionId: insp.inspectionId,
                        questionId: viq.questionId ?? null,
                        rank: viq.rank ?? null,
                        createdAt: toDateVal(viq.createdAt),
                        updatedAt: toDateVal(viq.updatedAt),
                    });
                }

                // Process user progress
                for (const up of ensureArray(insp.userProgress)) {
                    upRows.push({
                        id: up.id,
                        inspectionId: up.inspectionId ?? insp.inspectionId,
                        questionNo: up.questionNo ?? null,
                        userId: up.userId ?? null,
                        remarks: up.remarks ?? null,
                        response: up.response ?? null,
                        isHardwareNA: !!up.isHardwareNA,
                        isProcessNa: !!up.isProcessNa,
                        isHumanNa: !!up.isHumanNa,
                        hardwareComment: up.hardwareComment ?? null,
                        processComment: up.processComment ?? null,
                        humanComment: up.humanComment ?? null,
                        createdAt: toDateVal(up.createdAt),
                        updatedAt: toDateVal(up.updatedAt),
                    });

                    // Hardware, Process, and Human Observations
                    for (const hw of ensureArray(up.hardwareObservation)) {
                        hwRows.push({
                            id: hw.id,
                            comment: hw.comment ?? null,
                            selectedOption: hw.selectedOption ?? null,
                            selectedConcern: hw.selectedConcern ?? null,
                            userProgressId: up.id,
                            createdAt: toDateVal(hw.createdAt),
                            updatedAt: toDateVal(hw.updatedAt),
                        });

                        if (hw.rectification) {
                            rectRows.push({
                                id: hw.rectification.id,
                                observationValue: hw.rectification.observationValue ?? null,
                                reviewStatus: hw.rectification.reviewStatus ?? "synced",
                                userProgressId: up.id,
                                hardwareId: hw.id,
                                createdAt: toDateVal(hw.rectification.createdAt),
                                updatedAt: toDateVal(hw.rectification.updatedAt),
                            });
                        }

                        for (const a of ensureArray(hw.attachments)) {
                            attRows.push({
                                id: a.id ?? undefined,
                                attachmentType: a.attachmentType ?? null,
                                url: a.url ?? a.localUri ?? null,
                                fileName: a.fileName ?? null,
                                size: a.size ?? null,
                                userProgressId: up.id,
                                rectificationId: hw.rectification?.id ?? null,
                                createdAt: toDateVal(a.createdAt),
                                updatedAt: toDateVal(a.updatedAt),
                            });
                        }
                    }

                    // Process observations
                    for (const po of ensureArray(up.processObservation)) {
                        procRows.push({
                            id: po.id,
                            userProgressId: up.id,
                            comment: po.comment ?? null,
                            selectedOption: po.selectedOption ?? null,
                            selectedConcern: po.selectedConcern ?? null,
                            createdAt: toDateVal(po.createdAt),
                            updatedAt: toDateVal(po.updatedAt),
                        });
                    }

                    // Human response observations
                    for (const hr of ensureArray(up.HumanResponse)) {
                        humRows.push({
                            id: hr.id,
                            userProgressId: up.id,
                            comment: hr.comment ?? null,
                            selectedOption: hr.selectedOption ?? null,
                            selectedRank: hr.selectedRank ?? null,
                            createdAt: toDateVal(hr.createdAt),
                            updatedAt: toDateVal(hr.updatedAt),
                        });
                    }
                }
            }

            // Bulk insert the collected rows
            await bulkInsertData(viRows, viqRows, upRows, hwRows, procRows, humRows, rectRows, attRows);

            await getAllVesselInspections(sqliteDB)
            isSyncSuccess = true; // Mark the sync as successful
            console.log("✅ Sync finished");

        }); // End of transaction

    } catch (error) {
        console.log("Sync failed:", error);
        isSyncSuccess = false; // Mark the sync as failed if an error occurs
    }

    return isSyncSuccess; // Return success status
}

// Helper function for bulk inserts in chunks
const bulkInsertData = async (
    viRows: any[], viqRows: any[], upRows: any[], hwRows: any[], procRows: any[],
    humRows: any[], rectRows: any[], attRows: any[]
) => {
    const chunkSize = 200; // Set the chunk size

    // Insert each set of rows in chunks
    for (const c of chunk(viRows, chunkSize)) await drizzleDb!!.insert(VesselInspection).values(c).onConflictDoUpdate({
        target: VesselInspection.inspectionId,
        set: { updatedAt: sql`excluded.updated_at` },
    });

    for (const c of chunk(viqRows, chunkSize)) await drizzleDb!!.insert(VesselInspectionQuestions).values(c).onConflictDoUpdate({
        target: VesselInspectionQuestions.id,
        set: { updatedAt: sql`excluded.updated_at` },
    });

    for (const c of chunk(upRows, chunkSize)) await drizzleDb!!.insert(userProgress).values(c).onConflictDoUpdate({
        target: userProgress.id,
        set: { updatedAt: sql`excluded.updated_at` },
    });

    for (const c of chunk(hwRows, chunkSize)) await drizzleDb!!.insert(HardwareObservation).values(c).onConflictDoUpdate({
        target: HardwareObservation.id,
        set: { updatedAt: sql`excluded.updated_at` },
    });

    for (const c of chunk(procRows, chunkSize)) await drizzleDb!!.insert(ProcessObservation).values(c).onConflictDoUpdate({
        target: ProcessObservation.id,
        set: { updatedAt: sql`excluded.updated_at` },
    });

    for (const c of chunk(humRows, chunkSize)) await drizzleDb!!.insert(HumanResponse).values(c).onConflictDoUpdate({
        target: HumanResponse.id,
        set: { updatedAt: sql`excluded.updated_at` },
    });

    for (const c of chunk(rectRows, chunkSize)) await drizzleDb!!.insert(Rectification).values(c).onConflictDoUpdate({
        target: Rectification.id,
        set: { updatedAt: sql`excluded.updated_at` },
    });

    for (const c of chunk(attRows, chunkSize)) await drizzleDb!!.insert(Attachments).values(c).onConflictDoUpdate({
        target: Attachments.id,
        set: { updatedAt: sql`excluded.updated_at` },
    });
};

export async function ensureTables(reset: boolean, sqlite: SQLiteDatabase) {

    await sqlite.execAsync("PRAGMA foreign_keys = ON;");

    // console.log("⚠️ Resetting local DB: dropping old tables...");
    await sqlite.execAsync(`
     DROP TABLE IF EXISTS attachments;
      DROP TABLE IF EXISTS human_response;
      DROP TABLE IF EXISTS process_observation;
      DROP TABLE IF EXISTS hardware_observation;
      DROP TABLE IF EXISTS rectification;
      DROP TABLE IF EXISTS user_progress;
      DROP TABLE IF EXISTS vessel_inspection_questions;
      DROP TABLE IF EXISTS vessel_inspection;
      DROP TABLE IF EXISTS checklist_questions;
      DROP TABLE IF EXISTS checklist_template;
      DROP TABLE IF EXISTS Message;
      DROP TABLE IF EXISTS question_risk;
      DROP TABLE IF EXISTS company_sire;
      DROP TABLE IF EXISTS company_questions;
    `);


    // ✅ Recreate if missing
    await sqlite.execAsync(`
    CREATE TABLE IF NOT EXISTS checklist_template (
      checklist_id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      created_by TEXT,
       company_id INTEGER
    );

    CREATE TABLE IF NOT EXISTS checklist_questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      chapter INTEGER,
      section INTEGER,
      question_no TEXT,
      question TEXT,
      section_name TEXT,
      short_text TEXT,
      question_type TEXT,
      chemical INTEGER DEFAULT 0,
      lng INTEGER DEFAULT 0,
      lpg INTEGER DEFAULT 0,
      oil INTEGER DEFAULT 0,
      conditional INTEGER DEFAULT 0,
      hardware_response_type TEXT,
      human_response_type TEXT,
      process_response_type TEXT,
      roviq_list TEXT,
      inspection_guidance TEXT,
      negative_observation_grounds TEXT,
      inspector_actions TEXT,
      expected_evidence TEXT,
      hardware_guidance TEXT,
      process_guidance TEXT,
      human_guidance TEXT,
      tmsa_guidance TEXT,
      response_type TEXT,
      option_names TEXT,
      is_piq INTEGER DEFAULT 0,
      ranks TEXT,
      checklist_id INTEGER REFERENCES checklist_template(checklist_id) ON DELETE CASCADE,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS vessel_inspection (
      inspection_id INTEGER PRIMARY KEY,
      vessel_id INTEGER,
      user_id INTEGER,
      is_piq INTEGER NOT NULL DEFAULT 0,
      date_of_inspection TEXT,
      place_of_inspection TEXT,
      inspector_names TEXT,
      checklist_remark TEXT,
      is_review_completed INTEGER NOT NULL DEFAULT 0,
      progress TEXT,
      last_visited_question INTEGER,
      status TEXT,
      inspection_name TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS vessel_inspection_questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      inspection_id INTEGER REFERENCES vessel_inspection(inspection_id) ON DELETE CASCADE,
      question_id TEXT,
      rank TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS user_progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      inspection_id INTEGER,
      question_no TEXT,
      user_id TEXT,
      remarks TEXT,
      response TEXT,
      is_hardware_na INTEGER NOT NULL DEFAULT 0,
      is_process_na INTEGER NOT NULL DEFAULT 0,
      is_human_na INTEGER NOT NULL DEFAULT 0,
      hardware_comment TEXT,
      process_comment TEXT,
      human_comment TEXT,
      hardware_noc TEXT,
      process_noc TEXT,
      human_noc TEXT,
      selected_hard_ware_option TEXT,
      selected_human_option TEXT,
      selected_process_option TEXT,
      selected_photograph_option TEXT,
      photograph_comment TEXT,
      photograph_noc TEXT,
      is_last_question INTEGER,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      deleted_at TEXT
    );

    CREATE TABLE IF NOT EXISTS rectification (
      id INTEGER PRIMARY KEY,
      observation_value TEXT,
      selected_photograph_option TEXT,
      response_findings TEXT,
      response_action_taken TEXT,
      response_corrective_action TEXT,
      response_root_causes TEXT,
      response_preventive_action TEXT,
      response_date_of_completion TEXT,
      review_status TEXT,
      inspection_id INTEGER REFERENCES vessel_inspection(inspection_id) ON DELETE CASCADE,
      user_progress_id INTEGER REFERENCES user_progress(id) ON DELETE CASCADE,
      hardware_id INTEGER,
      process_id INTEGER,
      human_id INTEGER,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS hardware_observation (
      id INTEGER PRIMARY KEY,
      rectification_id INTEGER,
      comment TEXT,
      selected_option TEXT,
      selected_concern TEXT,
      user_progress_id INTEGER REFERENCES user_progress(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS process_observation (
      id INTEGER PRIMARY KEY,
      rectification_id INTEGER,
      comment TEXT,
      selected_option TEXT,
      selected_concern TEXT,
      user_progress_id INTEGER REFERENCES user_progress(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS human_response (
      id INTEGER PRIMARY KEY,
      rectification_id INTEGER,
      comment TEXT,
      selected_option TEXT,
      pif_comment TEXT,
      pif_options TEXT,
      selected_rank TEXT,
      user_progress_id INTEGER REFERENCES user_progress(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS attachments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      attachment_type TEXT,
      url TEXT,
      file_name TEXT,
      size INTEGER,
      user_progress_id INTEGER REFERENCES user_progress(id) ON DELETE CASCADE,
      rectification_id INTEGER REFERENCES rectification(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
      CREATE TABLE IF NOT EXISTS Message (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question_no TEXT,
      message TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      deleted_at TEXT
    );

    CREATE TABLE IF NOT EXISTS question_risk (
      question_no TEXT,
      risk TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      deleted_at TEXT
    );

    CREATE TABLE IF NOT EXISTS company_sire (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      company_id INTEGER,
      question_no TEXT,
      question TEXT,
      inspection_guidance TEXT,
      suggested_inspector_actions TEXT,
      expected_evidence TEXT,
      negative_observation_grounds TEXT
    );

    CREATE TABLE IF NOT EXISTS company_questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      company_id INTEGER,
      og_question_id TEXT,
      chapter INTEGER,
      section INTEGER,
      question_no TEXT,
      question TEXT,
      section_name TEXT,
      short_text TEXT,
      question_type TEXT,
      chemical INTEGER DEFAULT 0,
      lng INTEGER DEFAULT 0,
      lpg INTEGER DEFAULT 0,
      oil INTEGER DEFAULT 0,
      conditional INTEGER DEFAULT 0,
      hardware_response_type TEXT,
      human_response_type TEXT,
      process_response_type TEXT,
      roviq_list TEXT,
      inspection_guidance TEXT,
      negative_observation_grounds TEXT,
      inspector_actions TEXT,
      expected_evidence TEXT,
      hardware_guidance TEXT,
      process_guidance TEXT,
      human_guidance TEXT,
      tmsa_guidance TEXT,
      response_type TEXT,
      option_names TEXT,
      is_piq INTEGER DEFAULT 0,
      ranks TEXT,
      checklist_id INTEGER,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    `);

    console.log(reset ? "✅ Tables reset & ensured" : "✅ Tables ensured");
}

export async function getAllVesselInspections(sqlite: SQLiteDatabase) {
    try {
        const db = await drizzle(sqlite, { schema });
        // Retrieve all vessel inspections
        const result = await db.select().from(VesselInspection);
        logToFile(JSON.stringify(result))
        console.log('All Vessel Inspections:', result);
        return { success: true, data: result };

    } catch (error: any) {
        console.error("[getAllVesselInspections] failed:", error);
        return { success: false as const, error };
    }
}