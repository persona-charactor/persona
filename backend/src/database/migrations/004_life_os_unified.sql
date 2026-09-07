-- Migration 004: Life Operating System & Unified Command Center

CREATE TABLE IF NOT EXISTS visions (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL UNIQUE REFERENCES accounts(id) ON DELETE CASCADE,
  statement TEXT NOT NULL,
  principles_json TEXT NOT NULL DEFAULT '[]',
  life_areas_json TEXT NOT NULL DEFAULT '[]',
  time_horizons_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_visions_account ON visions(account_id);

CREATE TABLE IF NOT EXISTS reflections (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  period TEXT NOT NULL,
  period_key TEXT NOT NULL,
  wins_json TEXT NOT NULL DEFAULT '[]',
  challenges_json TEXT NOT NULL DEFAULT '[]',
  learnings_json TEXT NOT NULL DEFAULT '[]',
  next_focus_json TEXT NOT NULL DEFAULT '[]',
  notes TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE(account_id, period, period_key)
);

CREATE INDEX IF NOT EXISTS idx_reflections_account_period ON reflections(account_id, period, period_key);

ALTER TABLE missions ADD COLUMN goal_id TEXT;
ALTER TABLE missions ADD COLUMN milestone_id TEXT;
ALTER TABLE habits ADD COLUMN goal_id TEXT;
ALTER TABLE daily_plans ADD COLUMN snoozed_next_move_json TEXT;
