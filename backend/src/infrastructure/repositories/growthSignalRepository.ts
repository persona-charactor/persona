import { DatabaseConnection, getDatabase } from '../../database/connection';
import type { GrowthSignalRow } from '../../database/schema';
import type { GrowthSignal, SignalType, SignalConfidence, TimeWindow } from '../../domain/adaptive';

export class GrowthSignalRepository {
  private db: DatabaseConnection;

  constructor(db?: DatabaseConnection) {
    this.db = db || getDatabase();
  }

  upsert(signal: GrowthSignal): void {
    const stmt = this.db.prepare(`
      INSERT INTO growth_signals (
        id, account_id, signal_type, confidence, time_window,
        supporting_metrics_json, supporting_events_json, expires_at,
        schema_version, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        confidence = excluded.confidence,
        time_window = excluded.time_window,
        supporting_metrics_json = excluded.supporting_metrics_json,
        supporting_events_json = excluded.supporting_events_json,
        expires_at = excluded.expires_at,
        updated_at = excluded.updated_at;
    `);

    stmt.run(
      signal.id,
      signal.accountId,
      signal.signalType,
      signal.confidence,
      signal.timeWindow,
      JSON.stringify(signal.supportingMetrics),
      signal.supportingEvents ? JSON.stringify(signal.supportingEvents) : null,
      signal.expiresAt || null,
      signal.schemaVersion || 1,
      signal.createdAt,
      signal.updatedAt
    );
  }

  findByAccountId(accountId: string): GrowthSignal[] {
    const stmt = this.db.prepare(`
      SELECT * FROM growth_signals
      WHERE account_id = ?
      ORDER BY updated_at DESC;
    `);
    const rows = stmt.all(accountId) as unknown as GrowthSignalRow[];

    return rows.map((r) => ({
      id: r.id,
      accountId: r.account_id,
      signalType: r.signal_type as SignalType,
      confidence: r.confidence as SignalConfidence,
      timeWindow: r.time_window as TimeWindow,
      supportingMetrics: JSON.parse(r.supporting_metrics_json),
      supportingEvents: r.supporting_events_json ? JSON.parse(r.supporting_events_json) : [],
      expiresAt: r.expires_at || undefined,
      schemaVersion: r.schema_version,
      createdAt: r.created_at,
      updatedAt: r.updated_at
    }));
  }

  deleteByAccountId(accountId: string): void {
    const stmt = this.db.prepare('DELETE FROM growth_signals WHERE account_id = ?;');
    stmt.run(accountId);
  }
}
