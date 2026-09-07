/**
 * Relational Database Schema Definitions (SQL representation)
 */

export interface AccountRow {
  id: string;
  email: string;
  password_hash: string;
  status: string;
  created_at: string;
  updated_at: string;
  last_login_at: string | null;
}

export interface ProfileRow {
  id: string;
  account_id: string;
  display_name: string;
  tier: string;
  active_persona_id: string;
  created_at: string;
  updated_at: string;
}

export interface PreferencesRow {
  id: string;
  account_id: string;
  preferences_json: string;
  updated_at: string;
}

export interface MissionRow {
  id: string;
  account_id: string;
  client_mission_id: string;
  title: string;
  description: string | null;
  category: string;
  completed: number; // 0 or 1 in SQLite
  completed_at: string | null;
  xp_reward: number;
  persona_id: string;
  is_daily_preset: number; // 0 or 1
  goal_id?: string | null;
  milestone_id?: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProgressionRow {
  id: string;
  account_id: string;
  total_xp: number;
  level: number;
  current_streak: number;
  longest_streak: number;
  last_active_date: string;
  completed_missions_count: number;
  updated_at: string;
}

export interface SyncLogRow {
  id: string;
  account_id: string;
  operation_id: string;
  entity_type: string;
  entity_id: string;
  operation: string;
  payload_json: string;
  status: string;
  created_at: string;
}

export interface SchemaMigrationRow {
  version: number;
  name: string;
  applied_at: string;
}

export interface GoalRow {
  id: string;
  account_id: string;
  title: string;
  description: string | null;
  category: string;
  status: string;
  target_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface MilestoneRow {
  id: string;
  goal_id: string;
  account_id: string;
  title: string;
  completed: number; // 0 or 1
  completed_at: string | null;
  due_date: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface HabitRow {
  id: string;
  account_id: string;
  title: string;
  frequency: string;
  current_streak: number;
  best_streak: number;
  completed_today: number; // 0 or 1
  last_completed_date: string | null;
  category: string;
  goal_id?: string | null;
  created_at: string;
  updated_at: string;
}

export interface HabitLogRow {
  id: string;
  habit_id: string;
  account_id: string;
  completed_date: string;
  created_at: string;
}

export interface AIMemoryRow {
  id: string;
  account_id: string;
  type: string;
  key: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface ActivityEventRow {
  id: string;
  account_id: string;
  event_type: string;
  entity_id: string;
  timestamp: string;
  source: string;
  schema_version: number;
  metadata_json: string | null;
  created_at: string;
}

export interface GrowthSignalRow {
  id: string;
  account_id: string;
  signal_type: string;
  confidence: string;
  time_window: string;
  supporting_metrics_json: string;
  supporting_events_json: string | null;
  expires_at: string | null;
  schema_version: number;
  created_at: string;
  updated_at: string;
}

export interface InsightRow {
  id: string;
  account_id: string;
  category: string;
  title: string;
  fact: string;
  inference: string;
  suggestion: string;
  explanation: string;
  supporting_evidence_json: string;
  signal_id: string | null;
  dismissed: number;
  created_at: string;
}

export interface RecommendationRow {
  id: string;
  account_id: string;
  type: string;
  title: string;
  reason: string;
  suggested_action_json: string;
  source: string;
  confidence: string;
  status: string;
  supporting_evidence_json: string;
  user_feedback: string | null;
  feedback_notes: string | null;
  expires_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface DailyPlanRow {
  id: string;
  account_id: string;
  plan_date: string;
  top_priority_title: string | null;
  planned_mission_ids_json: string | null;
  planned_habit_ids_json: string | null;
  status: string;
  reflection_notes: string | null;
  snoozed_next_move_json?: string | null;
  created_at: string;
  updated_at: string;
}

export interface VisionRow {
  id: string;
  account_id: string;
  statement: string;
  principles_json: string;
  life_areas_json: string;
  time_horizons_json: string;
  created_at: string;
  updated_at: string;
}

export interface ReflectionRow {
  id: string;
  account_id: string;
  period: string;
  period_key: string;
  wins_json: string;
  challenges_json: string;
  learnings_json: string;
  next_focus_json: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}
