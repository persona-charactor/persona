import { DatabaseConnection, getDatabase } from '../../database/connection';
import type { ActivityEventRow } from '../../database/schema';
import type { ActivityEvent, ActivityEventType, EventSource } from '../../domain/adaptive';

export class ActivityRepository {
  private db: DatabaseConnection;

  constructor(db?: DatabaseConnection) {
    this.db = db || getDatabase();
  }

  recordEvent(event: ActivityEvent): void {
    const stmt = this.db.prepare(`
      INSERT OR IGNORE INTO activity_events (
        id, account_id, event_type, entity_id, timestamp,
        source, schema_version, metadata_json, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);
    `);

    stmt.run(
      event.id,
      event.accountId,
      event.eventType,
      event.entityId,
      event.timestamp,
      event.source,
      event.schemaVersion || 1,
      event.metadata ? JSON.stringify(event.metadata) : null,
      event.createdAt || new Date().toISOString()
    );
  }

  recordEvents(events: ActivityEvent[]): void {
    if (!events.length) return;
    this.db.transaction(() => {
      for (const e of events) {
        this.recordEvent(e);
      }
    });
  }

  findByAccountId(
    accountId: string,
    options: {
      limit?: number;
      offset?: number;
      eventType?: ActivityEventType;
      startDate?: string;
      endDate?: string;
    } = {}
  ): ActivityEvent[] {
    let sql = 'SELECT * FROM activity_events WHERE account_id = ?';
    const params: any[] = [accountId];

    if (options.eventType) {
      sql += ' AND event_type = ?';
      params.push(options.eventType);
    }
    if (options.startDate) {
      sql += ' AND timestamp >= ?';
      params.push(options.startDate);
    }
    if (options.endDate) {
      sql += ' AND timestamp <= ?';
      params.push(options.endDate);
    }

    sql += ' ORDER BY timestamp DESC';

    if (options.limit) {
      sql += ' LIMIT ?';
      params.push(options.limit);
      if (options.offset) {
        sql += ' OFFSET ?';
        params.push(options.offset);
      }
    }

    const stmt = this.db.prepare(sql);
    const rows = stmt.all(...params) as unknown as ActivityEventRow[];

    return rows.map((r) => ({
      id: r.id,
      accountId: r.account_id,
      eventType: r.event_type as ActivityEventType,
      entityId: r.entity_id,
      timestamp: r.timestamp,
      source: r.source as EventSource,
      schemaVersion: r.schema_version,
      metadata: r.metadata_json ? JSON.parse(r.metadata_json) : {},
      createdAt: r.created_at
    }));
  }

  countByAccountId(
    accountId: string,
    options: {
      eventType?: ActivityEventType;
      startDate?: string;
      endDate?: string;
    } = {}
  ): number {
    let sql = 'SELECT COUNT(*) as cnt FROM activity_events WHERE account_id = ?';
    const params: any[] = [accountId];

    if (options.eventType) {
      sql += ' AND event_type = ?';
      params.push(options.eventType);
    }
    if (options.startDate) {
      sql += ' AND timestamp >= ?';
      params.push(options.startDate);
    }
    if (options.endDate) {
      sql += ' AND timestamp <= ?';
      params.push(options.endDate);
    }

    const stmt = this.db.prepare(sql);
    const row = stmt.get(...params) as { cnt: number } | undefined;
    return row?.cnt ?? 0;
  }

  deleteByAccountId(accountId: string): void {
    const stmt = this.db.prepare('DELETE FROM activity_events WHERE account_id = ?;');
    stmt.run(accountId);
  }
}
