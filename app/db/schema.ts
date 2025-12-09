// src/db/schema.ts
import { relations } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

// Vessel inspections
export const VesselInspection = sqliteTable("vessel_inspection", {
    inspectionId: integer("inspection_id").primaryKey({ autoIncrement: true }),
    vesselId: integer("vessel_id"),
    userId: integer("user_id"),
    isPIQ: integer("is_piq", { mode: "boolean" }).notNull().default(false),
    dateOfInspection: integer("date_of_inspection"), // unix seconds
    placeOfInspection: text("place_of_inspection"),
    inspectorNames: text("inspector_names"),
    checklistRemark: text("checklist_remark"),
    isReviewCompleted: integer("is_review_completed", { mode: "boolean" }).default(false),
    progress: text("progress"),// looks numeric, not boolean
    status: text("status"),
    inspectionName: text("inspection_name"),
    createdAt: integer("created_at", { mode: 'timestamp' }).notNull(), // unix seconds
    updatedAt: integer("updated_at", { mode: 'timestamp' }).notNull(), // unix seconds
});

export const VesselInspectionQuestions = sqliteTable("vessel_inspection_questions", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    inspectionId: integer("inspection_id").references(() => VesselInspection.inspectionId, { onDelete: "cascade" }),
    rank: text("rank"),
    questionId: text("question_id"),
    createdAt: integer("created_at", { mode: 'timestamp' }).notNull(),
    updatedAt: integer("updated_at", { mode: 'timestamp' }).notNull(),
});

export const userProgress = sqliteTable('user_progress', {
    id: integer('id').primaryKey({ autoIncrement: true }),

    inspectionId: integer('inspection_id'),                // allowNull: true
    questionNo: text('question_no'),                       // "Question No" -> question_no
    userId: text('user_id'),                               // allowNull: true

    remarks: text('remarks'),
    response: text('response'),

    isHardwareNA: integer('is_hardware_na', { mode: 'boolean' }).notNull().default(false),
    isProcessNa: integer('is_process_na', { mode: 'boolean' }).notNull().default(false),
    isHumanNa: integer('is_human_na', { mode: 'boolean' }).notNull().default(false),

    hardwareComment: text('hardware_comment'),
    processComment: text('process_comment'),
    humanComment: text('human_comment'),

    hardwareNOC: text('hardware_noc'),
    processNOC: text('process_noc'),
    humanNOC: text('human_noc'),

    selectedHardWareOption: text('selected_hard_ware_option'),
    selectedHumanOption: text('selected_human_option'),
    selectedProcessOption: text('selected_process_option'),
    selectedPhotographOption: text('selected_photograph_option'),

    photographComment: text('photograph_comment'),
    photographNOC: text('photograph_noc'),

    isLastQuestion: integer('is_last_question', { mode: 'boolean' }),

    // timestamps & soft delete (to mirror timestamps:true, paranoid:true)
    createdAt: integer("created_at", { mode: 'timestamp' }).notNull(),
    updatedAt: integer("updated_at", { mode: 'timestamp' }).notNull(),
    deletedAt: text('deleted_at'), // null = not deleted
});

export const ProcessObservation = sqliteTable("process_observation", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    comment: text("comment"),
    selectedOption: text("selected_option"),
    selectedConcern: text("selected_concern"),
    userProgressId: integer('user_progress_id').notNull().references(() => userProgress.id, { onDelete: 'cascade' }),
    createdAt: integer("created_at", { mode: 'timestamp' }).notNull(),
    updatedAt: integer("updated_at", { mode: 'timestamp' }).notNull(),
});

export const HumanResponse = sqliteTable("human_response", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    comment: text("comment"),
    selectedOption: text("selected_option"),
    PIFComment: text("pif_comment"),
    PIFOptions: text("pif_options"),
    selectedRank: text("selected_rank"),
    userProgressId: integer('user_progress_id').notNull().references(() => userProgress.id, { onDelete: 'cascade' }),
    createdAt: integer("created_at", { mode: 'timestamp' }).notNull(),
    updatedAt: integer("updated_at", { mode: 'timestamp' }).notNull(),
});

export const HardwareObservation = sqliteTable("hardware_observation", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    comment: text("comment"),
    selectedOption: text("selected_option"),
    selectedConcern: text("selected_concern"),
    userProgressId: integer('user_progress_id').notNull().references(() => userProgress.id, { onDelete: 'cascade' }),
    createdAt: integer("created_at", { mode: 'timestamp' }).notNull(),
    updatedAt: integer("updated_at", { mode: 'timestamp' }).notNull(),
});

export const Rectification = sqliteTable("rectification", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    observationValue: text("observation_value"),
    selectedPhotographOption: text("selected_photograph_option"),
    responseFindings: text("response_findings"),
    responseActionTaken: text("response_action_taken"),
    responseCorrectiveAction: text("response_corrective_action"),
    responseRootCauses: text("response_root_causes"),
    responsePreventiveAction: text("response_preventive_action"),
    responseDateOfCompletion: text("response_date_of_completion"),
    reviewStatus: text("review_status"),
    userProgressId: integer('user_progress_id').references(() => userProgress.id, { onDelete: 'cascade' }),
    hardwareId: integer('hardware_id').references(() => HardwareObservation.id, { onDelete: 'cascade' }),
    processId: integer('process_id').references(() => ProcessObservation.id, { onDelete: 'cascade' }),
    humanId: integer('human_id').references(() => HumanResponse.id, { onDelete: 'cascade' }),
    createdAt: integer("created_at", { mode: 'timestamp' }).notNull(),
    updatedAt: integer("updated_at", { mode: 'timestamp' }).notNull(),
});
// Avoid spaces in column names
export const CompanySire = sqliteTable("company_sire", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    companyId: integer("company_id"),
    questionNo: text("question_no"),
    question: text("question"),
    inspectionGuidance: text("inspection_guidance"),
    suggestedInspectorActions: text("suggested_inspector_actions"),
    expectedEvidence: text("expected_evidence"),
    negativeObservationGrounds: text("negative_observation_grounds"),
});

export const CompanyQuestions = sqliteTable("company_questions", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    companyId: integer("company_id"),
    ogQuestionId: text("og_question_id"),
    chapter: integer("chapter"),
    section: integer("section"),
    questionNo: text("question_no"),
    question: text("question"),
    sectionName: text("section_name"),
    shortText: text("short_text"),
    questionType: text("question_type"),
    Chemical: integer("chemical", { mode: "boolean" }),
    LNG: integer("lng", { mode: "boolean" }),
    LPG: integer("lpg", { mode: "boolean" }),
    Oil: integer("oil", { mode: "boolean" }),
    Conditional: integer("conditional", { mode: "boolean" }),
    hardwareResponseType: text("hardware_response_type"),
    humanResponseType: text("human_response_type"),
    processResponseType: text("process_response_type"),
    roviqList: text("roviq_list"),
    inspectionGuidance: text("inspection_guidance"),
    negativeObservationGrounds: text("negative_observation_grounds"),
    inspectorActions: text("inspector_actions"),
    expectedEvidence: text("expected_evidence"),
    hardwareGuidance: text("hardware_guidance"),
    processGuidance: text("process_guidance"),
    humanGuidance: text("human_guidance"),
    tmsaGuidance: text("tmsa_guidance"),
    responseType: text("response_type"),
    optionNames: text("option_names"),
    isPIQ: integer("is_piq", { mode: "boolean" }),
    Ranks: text("ranks"),
    checklistId: integer("checklist_id"),
    createdAt: integer("created_at").notNull(),
    updatedAt: integer("updated_at").notNull(),
});

export const ChecklistTemplate = sqliteTable("checklist_template", {
    checklistId: integer("checklist_id").primaryKey({ autoIncrement: true }),
    name: text("name"),
    createdBy: text("created_by"),
    companyId: integer("company_id")

});

export const ChecklistQuestions = sqliteTable("checklist_questions", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    chapter: integer("chapter"),
    section: integer("section"),
    questionNo: text("question_no"),
    question: text("question"),
    sectionName: text("section_name"),
    shortText: text("short_text"),
    questionType: text("question_type"),
    Chemical: integer("chemical", { mode: "boolean" }),
    LNG: integer("lng", { mode: "boolean" }),
    LPG: integer("lpg", { mode: "boolean" }),
    Oil: integer("oil", { mode: "boolean" }),
    Conditional: integer("conditional", { mode: "boolean" }),
    hardwareResponseType: text("hardware_response_type"),
    humanResponseType: text("human_response_type"),
    processResponseType: text("process_response_type"),
    roviqList: text("roviq_list"),
    inspectionGuidance: text("inspection_guidance"),
    negativeObservationGrounds: text("negative_observation_grounds"),
    inspectorActions: text("inspector_actions"),
    expectedEvidence: text("expected_evidence"),
    hardwareGuidance: text("hardware_guidance"),
    processGuidance: text("process_guidance"),
    humanGuidance: text("human_guidance"),
    tmsaGuidance: text("tmsa_guidance"),
    responseType: text("response_type"),
    optionNames: text("option_names"),
    isPIQ: integer("is_piq", { mode: "boolean" }),
    Ranks: text("ranks"),
    checklistId: integer("checklist_id"),
    createdAt: integer("created_at", { mode: 'timestamp' }).notNull(),
    updatedAt: integer("updated_at", { mode: 'timestamp' }).notNull(),
});

export const Attachments = sqliteTable("attachments", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    attachmentType: text("attachment_type"),
    url: text("url"),
    fileName: text("file_name"),
    size: integer("size"),
    inspectionId: integer('inspection_id') // NEW
        .references(() => VesselInspection.inspectionId, { onDelete: 'cascade' }),
    userProgressId: integer('user_progress_id')
        .references(() => userProgress.id, { onDelete: 'cascade' }),
    rectificationId: integer('rectification_id')
        .references(() => Rectification.id, { onDelete: 'cascade' }),
    humanResponseId: integer('human_response_id').references(() => HumanResponse.id, { onDelete: 'cascade' }),
    hardwareObservationId: integer('hardware_observation_id').references(() => HardwareObservation.id, { onDelete: 'cascade' }),
    processObservationId: integer('process_observation_id').references(() => ProcessObservation.id, { onDelete: 'cascade' }),
    createdAt: integer("created_at", { mode: 'timestamp' }).notNull(),
    updatedAt: integer("updated_at", { mode: 'timestamp' }).notNull(),
});

export const Message = sqliteTable('Message', {
    messageId: integer("id").primaryKey({ autoIncrement: true }),
    questionNo: text('question_no'),
    message: text('message'),
    createdAt: integer("created_at", { mode: 'timestamp' }).notNull(),
    updatedAt: integer("updated_at", { mode: 'timestamp' }).notNull(),
    deletedAt: text('deleted_at'), // null = not deleted
})

export const QuestionRisk = sqliteTable('question_risk', {
    questionNo: text('question_no'),
    risk: text('risk'),
    createdAt: integer("created_at", { mode: 'timestamp' }).notNull(),
    updatedAt: integer("updated_at", { mode: 'timestamp' }).notNull(),
    deletedAt: text('deleted_at'),
})

export const Users = sqliteTable('users', {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userId: integer("user_id"),
    token: integer("token"),
})

// Drizzle expo Sqlite SChema Relations 
export const vesselInspectionRelations = relations(VesselInspection, ({ many }) => ({
    progresses: many(userProgress),
    questions: many(VesselInspectionQuestions),
    // NOTE: You cannot put "questions" here unless you add an inspectionId FK to VesselInspectionQuestions.
}));

/** user_progress → one VesselInspection (by inspection_id → inspectionId) */
export const userProgressRelations = relations(userProgress, ({ one, many }) => ({
    inspection: one(VesselInspection, {
        fields: [userProgress.inspectionId],
        references: [VesselInspection.inspectionId],
    }),
    hardwareObservation: many(HardwareObservation),
    humanResponse: many(HumanResponse),
    processObservation: many(ProcessObservation),
    rectification: many(Rectification),
    attachments: many(Attachments)
}));

/** VesselInspectionQuestions → one CompanyQuestions (by questionId → ogQuestionId) */
export const vesselInspectionQuestionRelations = relations(
    VesselInspectionQuestions,
    ({ one }) => ({
        companyQuestion: one(CompanyQuestions, {
            fields: [VesselInspectionQuestions.questionId],
            references: [CompanyQuestions.ogQuestionId],
        }),
        inspection: one(VesselInspection, {
            fields: [VesselInspectionQuestions.inspectionId],  // FK in VesselInspectionQuestions
            references: [VesselInspection.inspectionId],       // PK in VesselInspection
        }),
    }),
);

/** CompanyQuestions: can have many VesselInspectionQuestions, Messages, and QuestionRisk entries */
export const companyQuestionsRelations = relations(CompanyQuestions, ({ many }) => ({
    inspectionQuestions: many(VesselInspectionQuestions),
    messages: many(Message),
    risks: many(QuestionRisk),
}));

/** Rectification → many Attachments */
export const rectificationRelations = relations(Rectification, ({ many, one }) => ({
    attachments: many(Attachments),            // you already had this
    processObservations: one(ProcessObservation),
    hardwareObservations: one(HardwareObservation),
    humanResponses: one(HumanResponse),
    userProgress: one(HumanResponse),
}));

/** Attachments → one Rectification (by rectification_id → id) */
export const attachmentRelations = relations(Attachments, ({ one }) => ({
    rectification: one(Rectification, {
        fields: [Attachments.rectificationId],
        references: [Rectification.id],
    }),
    processObservation: one(ProcessObservation),
    hardwareObservation: one(HardwareObservation),
    humanResponse: one(HumanResponse),
    userProgress: one(userProgress)
}));

/** Message → one CompanyQuestions (by question_no → question_no) */
export const messageRelations = relations(Message, ({ one }) => ({
    question: one(CompanyQuestions, {
        fields: [Message.questionNo],
        references: [CompanyQuestions.questionNo],
    }),
}));

/** QuestionRisk → one CompanyQuestions (by question_no → question_no) */
export const questionRiskRelations = relations(QuestionRisk, ({ one }) => ({
    question: one(CompanyQuestions, {
        fields: [QuestionRisk.questionNo],
        references: [CompanyQuestions.questionNo],
    }),
}));

export const vesselAttachmentInspectionRelations = relations(VesselInspection, ({ many }) => ({
    progresses: many(userProgress),
    questions: many(VesselInspectionQuestions), // if you added FK
    attachments: many(Attachments),             // now valid
}));

export const attachmentVesselRelations = relations(Attachments, ({ one }) => ({
    inspection: one(VesselInspection, {
        fields: [Attachments.inspectionId],
        references: [VesselInspection.inspectionId],
    }),
    rectification: one(Rectification, {
        fields: [Attachments.rectificationId],
        references: [Rectification.id],
    }),
}));

// process Observation
export const processObservationRelations = relations(ProcessObservation, ({ many, one }) => ({
    attachments: many(Attachments),
    rectification: one(Rectification),
    progresses: many(userProgress),
}));

// // HardwareObservation → many Attachments
export const hardwareObservationRelations = relations(HardwareObservation, ({ many, one }) => ({
    attachments: many(Attachments),
    rectification: one(Rectification),
    progresses: one(userProgress),

}));

// HumanResponse → many Attachments
export const humanResponseRelations = relations(HumanResponse, ({ many, one }) => ({
    attachments: many(Attachments),
    rectification: one(Rectification),
    progresses: many(userProgress),
}));

// // ChecklistTemplate → many ChecklistQuestions
export const checklistTemplateRelations = relations(ChecklistTemplate, ({ many }) => ({
    questions: many(ChecklistQuestions),
}));

// ChecklistQuestions → one ChecklistTemplate
export const checklistQuestionRelations = relations(ChecklistQuestions, ({ one }) => ({
    template: one(ChecklistTemplate, {
        fields: [ChecklistQuestions.checklistId],   // FK in ChecklistQuestions
        references: [ChecklistTemplate.checklistId], // PK in ChecklistTemplate
    }),
}));
