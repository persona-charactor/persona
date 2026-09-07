import { DatabaseConnection } from '../connection';
import type { SchemaMigrationRow } from '../schema';

export interface Migration {
  version: number;
  name: string;
  sql: string;
}

export const MIGRATIONS: Migration[] = [
  {
    version: 1,
    name: '001_initial_schema',
    sql: `
      CREATE TABLE IF NOT EXISTS accounts (
        id TEXT PRIMARY KEY,
        email TEXT NOT NULL UNIQUE COLLATE NOCASE,
        password_hash TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'active',
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        last_login_at TEXT
      );

      CREATE TABLE IF NOT EXISTS profiles (
        id TEXT PRIMARY KEY,
        account_id TEXT NOT NULL UNIQUE REFERENCES accounts(id) ON DELETE CASCADE,
        display_name TEXT NOT NULL,
        tier TEXT NOT NULL DEFAULT 'free',
        active_persona_id TEXT NOT NULL DEFAULT 'vigilante',
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS preferences (
        id TEXT PRIMARY KEY,
        account_id TEXT NOT NULL UNIQUE REFERENCES accounts(id) ON DELETE CASCADE,
        preferences_json TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS missions (
        id TEXT PRIMARY KEY,
        account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
        client_mission_id TEXT NOT NULL,
        title TEXT NOT NULL,
        description TEXT,
        category TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        completed_at TEXT,
        xp_reward INTEGER NOT NULL DEFAULT 50,
        persona_id TEXT NOT NULL,
        is_daily_preset INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        UNIQUE(account_id, client_mission_id)
      );

      CREATE INDEX IF NOT EXISTS idx_missions_account_id ON missions(account_id);

      CREATE TABLE IF NOT EXISTS progression (
        id TEXT PRIMARY KEY,
        account_id TEXT NOT NULL UNIQUE REFERENCES accounts(id) ON DELETE CASCADE,
        total_xp INTEGER NOT NULL DEFAULT 0,
        level INTEGER NOT NULL DEFAULT 1,
        current_streak INTEGER NOT NULL DEFAULT 0,
        longest_streak INTEGER NOT NULL DEFAULT 0,
        last_active_date TEXT NOT NULL,
        completed_missions_count INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS sync_log (
        id TEXT PRIMARY KEY,
        account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
        operation_id TEXT NOT NULL UNIQUE,
        entity_type TEXT NOT NULL,
        entity_id TEXT NOT NULL,
        operation TEXT NOT NULL,
        payload_json TEXT NOT NULL,
        status TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_sync_log_account_op ON sync_log(account_id, operation_id);
    `
  },
  {
    version: 2,
    name: '002_goals_habits_ai_memory',
    sql: `
      CREATE TABLE IF NOT EXISTS goals (
        id TEXT PRIMARY KEY,
        account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
        title TEXT NOT NULL,
        description TEXT,
        category TEXT NOT NULL DEFAULT 'general',
        status TEXT NOT NULL DEFAULT 'active',
        target_date TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_goals_account_id ON goals(account_id);

      CREATE TABLE IF NOT EXISTS milestones (
        id TEXT PRIMARY KEY,
        goal_id TEXT NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
        account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
        title TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        completed_at TEXT,
        due_date TEXT,
        sort_order INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_milestones_goal_id ON milestones(goal_id);
      CREATE INDEX IF NOT EXISTS idx_milestones_account_id ON milestones(account_id);

      CREATE TABLE IF NOT EXISTS habits (
        id TEXT PRIMARY KEY,
        account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
        title TEXT NOT NULL,
        frequency TEXT NOT NULL DEFAULT 'daily',
        current_streak INTEGER NOT NULL DEFAULT 0,
        best_streak INTEGER NOT NULL DEFAULT 0,
        completed_today INTEGER NOT NULL DEFAULT 0,
        last_completed_date TEXT,
        category TEXT NOT NULL DEFAULT 'discipline',
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_habits_account_id ON habits(account_id);

      CREATE TABLE IF NOT EXISTS habit_logs (
        id TEXT PRIMARY KEY,
        habit_id TEXT NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
        account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
        completed_date TEXT NOT NULL,
        created_at TEXT NOT NULL,
        UNIQUE(habit_id, completed_date)
      );

      CREATE INDEX IF NOT EXISTS idx_habit_logs_account ON habit_logs(account_id, completed_date);

      CREATE TABLE IF NOT EXISTS ai_memories (
        id TEXT PRIMARY KEY,
        account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
        type TEXT NOT NULL,
        key TEXT NOT NULL,
        content TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        UNIQUE(account_id, key)
      );

      CREATE INDEX IF NOT EXISTS idx_ai_memories_account_id ON ai_memories(account_id);
    `
  },
  {
    version: 3,
    name: '003_activity_insights_recommendations',
    sql: `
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
    `
  },
  {
    version: 4,
    name: '004_life_os_unified',
    sql: `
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
    `
  }
];

export class MigrationRunner {
  private db: DatabaseConnection;

  constructor(db: DatabaseConnection) {
    this.db = db;
  }

  initMigrationsTable(): void {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        applied_at TEXT NOT NULL
      );
    `);
  }

  getAppliedMigrations(): Set<number> {
    this.initMigrationsTable();
    const rows = this.db.prepare('SELECT version FROM schema_migrations ORDER BY version ASC;').all() as unknown as SchemaMigrationRow[];
    return new Set(rows.map((r) => r.version));
  }

  runMigrations(): { applied: number[]; skipped: number[] } {
    this.initMigrationsTable();
    const appliedSet = this.getAppliedMigrations();
    const newlyApplied: number[] = [];
    const skipped: number[] = [];

    for (const migration of MIGRATIONS) {
      if (appliedSet.has(migration.version)) {
        skipped.push(migration.version);
        continue;
      }

      this.db.transaction(() => {
        this.db.exec(migration.sql);

        if (migration.version === 4) {
          const addCol = (table: string, col: string, colType: string) => {
            const info = this.db.prepare(`PRAGMA table_info(${table})`).all() as any[];
            if (!info.some((c: any) => c.name === col)) {
              this.db.exec(`ALTER TABLE ${table} ADD COLUMN ${col} ${colType};`);
            }
          };
          addCol('missions', 'goal_id', 'TEXT');
          addCol('missions', 'milestone_id', 'TEXT');
          addCol('habits', 'goal_id', 'TEXT');
          addCol('daily_plans', 'snoozed_next_move_json', 'TEXT');
        }

        const stmt = this.db.prepare(`
          INSERT INTO schema_migrations (version, name, applied_at)
          VALUES (?, ?, ?);
        `);
        stmt.run(migration.version, migration.name, new Date().toISOString());
      });

      newlyApplied.push(migration.version);
    }

    return {
      applied: newlyApplied,
      skipped
    };
  }
}
