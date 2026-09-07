import { randomUUID } from 'node:crypto';
import { DatabaseConnection, getDatabase } from '../../database/connection';
import type { PreferencesRow } from '../../database/schema';

export class PreferencesRepository {
  private db: DatabaseConnection;

  constructor(db?: DatabaseConnection) {
    this.db = db || getDatabase();
  }

  save(accountId: string, preferencesJson: string, updatedAt?: string): void {
    const timestamp = updatedAt || new Date().toISOString();
    const stmt = this.db.prepare(`
      INSERT INTO preferences (id, account_id, preferences_json, updated_at)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(account_id) DO UPDATE SET
        preferences_json = excluded.preferences_json,
        updated_at = excluded.updated_at;
    `);
    stmt.run(`pref_${randomUUID().replace(/-/g, '')}`, accountId, preferencesJson, timestamp);
  }

  findByAccountId(accountId: string): { preferencesJson: string; updatedAt: string } | null {
    const stmt = this.db.prepare(`
      SELECT preferences_json, updated_at
      FROM preferences
      WHERE account_id = ?;
    `);
    const row = stmt.get(accountId) as unknown as PreferencesRow | undefined;
    if (!row) return null;

    return {
      preferencesJson: row.preferences_json,
      updatedAt: row.updated_at
    };
  }
}
