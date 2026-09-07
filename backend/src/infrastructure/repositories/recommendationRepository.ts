import { DatabaseConnection, getDatabase } from '../../database/connection';
import type { RecommendationRow } from '../../database/schema';
import type { Recommendation, RecommendationStatus, SignalConfidence } from '../../domain/adaptive';

export class RecommendationRepository {
  private db: DatabaseConnection;

  constructor(db?: DatabaseConnection) {
    this.db = db || getDatabase();
  }

  upsert(rec: Recommendation): void {
    const stmt = this.db.prepare(`
      INSERT INTO recommendations (
        id, account_id, type, title, reason, suggested_action_json,
        source, confidence, status, supporting_evidence_json,
        user_feedback, feedback_notes, expires_at, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        status = excluded.status,
        user_feedback = excluded.user_feedback,
        feedback_notes = excluded.feedback_notes,
        updated_at = excluded.updated_at;
    `);

    stmt.run(
      rec.id,
      rec.accountId,
      rec.type,
      rec.title,
      rec.reason,
      JSON.stringify(rec.suggestedAction),
      rec.source,
      rec.confidence,
      rec.status,
      JSON.stringify(rec.supportingEvidence),
      rec.userFeedback || null,
      rec.feedbackNotes || null,
      rec.expiresAt || null,
      rec.createdAt,
      rec.updatedAt
    );
  }

  findById(id: string, accountId: string): Recommendation | null {
    const stmt = this.db.prepare('SELECT * FROM recommendations WHERE id = ? AND account_id = ?;');
    const row = stmt.get(id, accountId) as unknown as RecommendationRow | undefined;
    if (!row) return null;
    return this.mapRow(row);
  }

  findByAccountId(accountId: string, status?: RecommendationStatus): Recommendation[] {
    let sql = 'SELECT * FROM recommendations WHERE account_id = ?';
    const params: any[] = [accountId];
    if (status) {
      sql += ' AND status = ?';
      params.push(status);
    }
    sql += ' ORDER BY created_at DESC LIMIT 50;';

    const stmt = this.db.prepare(sql);
    const rows = stmt.all(...params) as unknown as RecommendationRow[];
    return rows.map((r) => this.mapRow(r));
  }

  updateStatus(id: string, accountId: string, status: RecommendationStatus, feedback?: 'helpful' | 'unhelpful', notes?: string): void {
    const stmt = this.db.prepare(`
      UPDATE recommendations
      SET status = ?, user_feedback = COALESCE(?, user_feedback), feedback_notes = COALESCE(?, feedback_notes), updated_at = ?
      WHERE id = ? AND account_id = ?;
    `);
    stmt.run(status, feedback || null, notes || null, new Date().toISOString(), id, accountId);
  }

  deleteByAccountId(accountId: string): void {
    const stmt = this.db.prepare('DELETE FROM recommendations WHERE account_id = ?;');
    stmt.run(accountId);
  }

  private mapRow(r: RecommendationRow): Recommendation {
    return {
      id: r.id,
      accountId: r.account_id,
      type: r.type as any,
      title: r.title,
      reason: r.reason,
      suggestedAction: JSON.parse(r.suggested_action_json),
      source: r.source as any,
      confidence: r.confidence as SignalConfidence,
      status: r.status as RecommendationStatus,
      supportingEvidence: JSON.parse(r.supporting_evidence_json),
      userFeedback: (r.user_feedback as any) || undefined,
      feedbackNotes: r.feedback_notes || undefined,
      expiresAt: r.expires_at || undefined,
      createdAt: r.created_at,
      updatedAt: r.updated_at
    };
  }
}
