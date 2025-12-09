// migrations.ts
export const MIGRATIONS = [
  {
    id: '0001_baseline',
    sql: `
PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS checklist_template (
  checklist_id INTEGER PRIMARY KEY,
  name TEXT,
  created_by TEXT,
  company_id INTEGER
);

CREATE TABLE IF NOT EXISTS checklist_questions (
  id INTEGER PRIMARY KEY,
  chapter INTEGER,
  section INTEGER,
  question_no TEXT,
  question TEXT,
  section_name TEXT,
  short_text TEXT,
  question_type TEXT,
  chemical INTEGER,
  lng INTEGER,
  lpg INTEGER,
  oil INTEGER,
  conditional INTEGER,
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
  is_piq INTEGER,
  ranks TEXT,
  checklist_id INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (checklist_id) REFERENCES checklist_template(checklist_id)
);
CREATE TABLE IF NOT EXISTS vessel_inspection (
  inspection_id INTEGER PRIMARY KEY,
  vessel_id INTEGER,
  user_id INTEGER,
  is_piq INTEGER NOT NULL DEFAULT 0,
  date_of_inspection INTEGER,
  place_of_inspection TEXT,
  inspector_names TEXT,
  checklist_remark TEXT,
  is_review_completed INTEGER DEFAULT 0,
  progress TEXT,
  status TEXT,
  inspection_name TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS vessel_inspection_questions (
  id INTEGER PRIMARY KEY,
  inspection_id INTEGER,
  rank TEXT,
  question_id TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (inspection_id) REFERENCES vessel_inspection(inspection_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS user_progress (
  id INTEGER PRIMARY KEY,
  inspection_id INTEGER,
  question_no TEXT,
  user_id INTEGER,              -- ✅ fixed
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
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted_at TEXT,
  FOREIGN KEY (inspection_id) REFERENCES vessel_inspection(inspection_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS process_observation (
  id INTEGER PRIMARY KEY,
  comment TEXT,
  selected_option TEXT,
  selected_concern TEXT,
  user_progress_id INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (user_progress_id) REFERENCES user_progress(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS human_response (
  id INTEGER PRIMARY KEY,
  comment TEXT,
  selected_option TEXT,
  pif_comment TEXT,
  pif_options TEXT,
  selected_rank TEXT,
  user_progress_id INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (user_progress_id) REFERENCES user_progress(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS hardware_observation (
  id INTEGER PRIMARY KEY,
  comment TEXT,
  selected_option TEXT,
  selected_concern TEXT,
  user_progress_id INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (user_progress_id) REFERENCES user_progress(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS rectification (
  id INTEGER PRIMARY KEY,
  observation_value TEXT,
  selected_photograph_option TEXT,
  response_findings TEXT,
  response_action_taken TEXT,
  response_corrective_action TEXT,
  response_root_causes TEXT,
  response_preventive_action TEXT,   -- ✅ fixed name
  response_date_of_completion TEXT,
  review_status TEXT,
  user_progress_id INTEGER,
  hardware_id INTEGER,
  process_id INTEGER,
  human_id INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (user_progress_id) REFERENCES user_progress(id) ON DELETE CASCADE,
  FOREIGN KEY (hardware_id) REFERENCES hardware_observation(id) ON DELETE CASCADE,
  FOREIGN KEY (process_id) REFERENCES process_observation(id) ON DELETE CASCADE,
  FOREIGN KEY (human_id) REFERENCES human_response(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS company_sire (
  id INTEGER PRIMARY KEY,
  company_id INTEGER,
  question_no TEXT,
  question TEXT,
  inspection_guidance TEXT,
  suggested_inspector_actions TEXT,
  expected_evidence TEXT,
  negative_observation_grounds TEXT
);

CREATE TABLE IF NOT EXISTS company_questions (
  id INTEGER PRIMARY KEY,
  company_id INTEGER,
  og_question_id TEXT,
  chapter INTEGER,
  section INTEGER,
  question_no TEXT,
  question TEXT,
  section_name TEXT,
  short_text TEXT,
  question_type TEXT,
  chemical INTEGER,
  lng INTEGER,
  lpg INTEGER,
  oil INTEGER,
  conditional INTEGER,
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
  is_piq INTEGER,
  ranks TEXT,
  checklist_id INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);



CREATE TABLE IF NOT EXISTS message (
  id INTEGER PRIMARY KEY,    
  question_no TEXT,
  message TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted_at TEXT
);

CREATE TABLE IF NOT EXISTS question_risk (
  question_no TEXT,
  risk TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted_at TEXT
);

CREATE TABLE IF NOT EXISTS attachments (
  id INTEGER PRIMARY KEY,
  attachment_type TEXT,
  url TEXT,
  file_name TEXT,
  size INTEGER,
  inspection_id INTEGER,
  user_progress_id INTEGER,
  rectification_id INTEGER,
  human_response_id INTEGER,
  hardware_observation_id INTEGER,   -- ✅ fixed name
  process_observation_id INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (inspection_id) REFERENCES vessel_inspection(inspection_id) ON DELETE CASCADE,
  FOREIGN KEY (user_progress_id) REFERENCES user_progress(id) ON DELETE CASCADE,
  FOREIGN KEY (rectification_id) REFERENCES rectification(id) ON DELETE CASCADE,
  FOREIGN KEY (human_response_id) REFERENCES human_response(id) ON DELETE CASCADE,
  FOREIGN KEY (hardware_observation_id) REFERENCES hardware_observation(id) ON DELETE CASCADE,
  FOREIGN KEY (process_observation_id) REFERENCES process_observation(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS Users (
      id INTEGER PRIMARY KEY NOT NULL,
      userId TEXT,
      token TEXT
    );
      `,
  },
];
