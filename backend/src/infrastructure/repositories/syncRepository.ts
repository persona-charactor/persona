import { DatabaseConnection, getDatabase } from '../../database/connection';
import type { SyncLogRow } from '../../database/schema';

export class SyncRepository {
  private db: DatabaseConnection;

  constructor(db?: DatabaseConnection) {
    this.db = db || getDatabase();
  }

  hasProcessedOperation(operationId: string): boolean {
    const stmt = this.db.prepare('SELECT 1 FROM sync_log WHERE operation_id = ?;');
    const row = stmt.get(operationId);
    return !!row;
  }

  recordOperation(log: SyncLogRow): void {
    const stmt = this.db.prepare(`
      INSERT INTO sync_log (id, account_id, operation_id, entity_type, entity_id, operation, payload_json, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);
    `);
    stmt.run(
      log.id,
      log.account_id,
      log.operation_id,
      log.entity_type,
      log.entity_id,
      log.operation,
      log.payload_json,
      log.status,
      log.created_at
    );
  }
}
