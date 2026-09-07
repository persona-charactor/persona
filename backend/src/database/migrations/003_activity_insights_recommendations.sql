-- Migration 003: Activity Events, Growth Signals, Insights, Recommendations, and Daily Plans

CREATE TABLE IF NOT EXISTS activity_events (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  timestamp TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'client',
  schema_version INTEGER NOT NULL DEFAULT 1,
  metadata_json TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_activity_events_account_ts ON activity_events(account_id, timestamp);
CREATE INDEX IF NOT EXISTS idx_activity_events_account_type ON activity_events(account_id, event_type);
CREATE UNIQUE INDEX IF NOT EXISTS idx_activity_events_idempotent ON activity_events(account_id, event_type, entity_id, timestamp);

CREATE TABLE IF NOT EXISTS growth_signals (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  signal_type TEXT NOT NULL,
  confidence TEXT NOT NULL DEFAULT 'MEDIUM',
  time_window TEXT NOT NULL DEFAULT 'rolling_7d',
  supporting_metrics_json TEXT NOT NULL,
  supporting_events_json TEXT,
  expires_at TEXT,
  schema_version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_growth_signals_account ON growth_signals(account_id);

CREATE TABLE IF NOT EXISTS insights (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  fact TEXT NOT NULL,
  inference TEXT NOT NULL,
  suggestion TEXT NOT NULL,
  explanation TEXT NOT NULL,
  supporting_evidence_json TEXT NOT NULL,
  signal_id TEXT REFERENCES growth_signals(id) ON DELETE SET NULL,
  dismissed INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_insights_account ON insights(account_id);

CREATE TABLE IF NOT EXISTS recommendations (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  reason TEXT NOT NULL,
  suggested_action_json TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'adaptive_engine',
  confidence TEXT NOT NULL DEFAULT 'MEDIUM',
  status TEXT NOT NULL DEFAULT 'PENDING',
  supporting_evidence_json TEXT NOT NULL,
  user_feedback TEXT,
  feedback_notes TEXT,
  expires_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_recommendations_account_status ON recommendations(account_id, status);

CREATE TABLE IF NOT EXISTS daily_plans (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  plan_date TEXT NOT NULL,
  top_priority_title TEXT,
  planned_mission_ids_json TEXT,
  planned_habit_ids_json TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  reflection_notes TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE(account_id, plan_date)
);

CREATE INDEX IF NOT EXISTS idx_daily_plans_account_date ON daily_plans(account_id, plan_date);
