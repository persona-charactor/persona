import { DatabaseConnection, getDatabase } from '../../database/connection';
import type { VisionRow } from '../../database/schema';
import type { Vision } from '../../domain/vision';

export class VisionRepository {
  private db: DatabaseConnection;

  constructor(db?: DatabaseConnection) {
    this.db = db || getDatabase();
  }

  findByAccountId(accountId: string): Vision | null {
    const stmt = this.db.prepare('SELECT * FROM visions WHERE account_id = ?;');
    const row = stmt.get(accountId) as unknown as VisionRow | undefined;
    if (!row) return null;

    return {
      id: row.id,
      accountId: row.account_id,
      statement: row.statement,
      principles: JSON.parse(row.principles_json || '[]'),
      lifeAreas: JSON.parse(row.life_areas_json || '[]'),
      timeHorizons: JSON.parse(row.time_horizons_json || '{}'),
      createdAt: row.created_at,
      updatedAt: row.updated_at
    };
  }

  upsert(vision: Vision): void {
    const stmt = this.db.prepare(`
      INSERT INTO visions (
        id, account_id, statement, principles_json, life_areas_json, time_horizons_json, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(account_id) DO UPDATE SET
        statement = excluded.statement,
        principles_json = excluded.principles_json,
        life_areas_json = excluded.life_areas_json,
        time_horizons_json = excluded.time_horizons_json,
        updated_at = excluded.updated_at;
    `);

    stmt.run(
      vision.id,
      vision.accountId,
      vision.statement,
      JSON.stringify(vision.principles),
      JSON.stringify(vision.lifeAreas),
      JSON.stringify(vision.timeHorizons),
      vision.createdAt,
      vision.updatedAt
    );
  }

  deleteByAccountId(accountId: string): void {
    const stmt = this.db.prepare('DELETE FROM visions WHERE account_id = ?;');
    stmt.run(accountId);
  }
}
