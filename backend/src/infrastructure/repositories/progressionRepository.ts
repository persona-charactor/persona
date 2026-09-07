import { DatabaseConnection, getDatabase } from '../../database/connection';
import type { ProgressionRow } from '../../database/schema';
import type { CloudProgression } from '../../domain/progression';

export class ProgressionRepository {
  private db: DatabaseConnection;

  constructor(db?: DatabaseConnection) {
    this.db = db || getDatabase();
  }

  findByAccountId(accountId: string): CloudProgression | null {
    const stmt = this.db.prepare(`
      SELECT id, account_id, total_xp, level, current_streak, longest_streak,
             last_active_date, completed_missions_count, updated_at
      FROM progression
      WHERE account_id = ?;
    `);
    const row = stmt.get(accountId) as unknown as ProgressionRow | undefined;
    if (!row) return null;

    return {
      id: row.id,
      accountId: row.account_id,
      totalXp: row.total_xp,
      level: row.level,
      currentStreak: row.current_streak,
      longestStreak: row.longest_streak,
      lastActiveDate: row.last_active_date,
      completedMissionsCount: row.completed_missions_count,
      updatedAt: row.updated_at
    };
  }

  upsert(progression: CloudProgression): void {
    const stmt = this.db.prepare(`
      INSERT INTO progression (
        id, account_id, total_xp, level, current_streak, longest_streak,
        last_active_date, completed_missions_count, updated_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(account_id) DO UPDATE SET
        total_xp = excluded.total_xp,
        level = excluded.level,
        current_streak = excluded.current_streak,
        longest_streak = excluded.longest_streak,
        last_active_date = excluded.last_active_date,
        completed_missions_count = excluded.completed_missions_count,
        updated_at = excluded.updated_at;
    `);

    stmt.run(
      progression.id,
      progression.accountId,
      progression.totalXp,
      progression.level,
      progression.currentStreak,
      progression.longestStreak,
      progression.lastActiveDate,
      progression.completedMissionsCount,
      progression.updatedAt
    );
  }
}
