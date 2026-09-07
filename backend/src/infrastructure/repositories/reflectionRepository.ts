import { DatabaseConnection, getDatabase } from '../../database/connection';
import type { ReflectionRow } from '../../database/schema';
import type { Reflection, ReflectionPeriod } from '../../domain/reflection';

export class ReflectionRepository {
  private db: DatabaseConnection;

  constructor(db?: DatabaseConnection) {
    this.db = db || getDatabase();
  }

  findByAccountId(accountId: string, period?: ReflectionPeriod): Reflection[] {
    let sql = 'SELECT * FROM reflections WHERE account_id = ?';
    const params: any[] = [accountId];
    if (period) {
      sql += ' AND period = ?';
      params.push(period);
    }
    sql += ' ORDER BY created_at DESC;';

    const stmt = this.db.prepare(sql);
    const rows = stmt.all(...params) as unknown as ReflectionRow[];
    return rows.map((r) => this.mapRow(r));
  }

  findByPeriodKey(accountId: string, period: ReflectionPeriod, periodKey: string): Reflection | null {
    const stmt = this.db.prepare(`
      SELECT * FROM reflections
      WHERE account_id = ? AND period = ? AND period_key = ?;
    `);
    const row = stmt.get(accountId, period, periodKey) as unknown as ReflectionRow | undefined;
    if (!row) return null;
    return this.mapRow(row);
  }

  upsert(reflection: Reflection): void {
    const stmt = this.db.prepare(`
      INSERT INTO reflections (
        id, account_id, period, period_key, wins_json, challenges_json,
        learnings_json, next_focus_json, notes, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(account_id, period, period_key) DO UPDATE SET
        wins_json = excluded.wins_json,
        challenges_json = excluded.challenges_json,
        learnings_json = excluded.learnings_json,
        next_focus_json = excluded.next_focus_json,
        notes = excluded.notes,
        updated_at = excluded.updated_at;
    `);

    stmt.run(
      reflection.id,
      reflection.accountId,
      reflection.period,
      reflection.periodKey,
      JSON.stringify(reflection.wins),
      JSON.stringify(reflection.challenges),
      JSON.stringify(reflection.learnings),
      JSON.stringify(reflection.nextFocus),
      reflection.notes || null,
      reflection.createdAt,
      reflection.updatedAt
    );
  }

  deleteByAccountId(accountId: string): void {
    const stmt = this.db.prepare('DELETE FROM reflections WHERE account_id = ?;');
    stmt.run(accountId);
  }

  private mapRow(r: ReflectionRow): Reflection {
    return {
      id: r.id,
      accountId: r.account_id,
      period: r.period as ReflectionPeriod,
      periodKey: r.period_key,
      wins: JSON.parse(r.wins_json || '[]'),
      challenges: JSON.parse(r.challenges_json || '[]'),
      learnings: JSON.parse(r.learnings_json || '[]'),
      nextFocus: JSON.parse(r.next_focus_json || '[]'),
      notes: r.notes || undefined,
      createdAt: r.created_at,
      updatedAt: r.updated_at
    };
  }
}
