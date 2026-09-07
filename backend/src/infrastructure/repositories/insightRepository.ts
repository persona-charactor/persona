import { DatabaseConnection, getDatabase } from '../../database/connection';
import type { InsightRow } from '../../database/schema';
import type { Insight } from '../../domain/adaptive';

export class InsightRepository {
  private db: DatabaseConnection;

  constructor(db?: DatabaseConnection) {
    this.db = db || getDatabase();
  }

  create(insight: Insight): void {
    const stmt = this.db.prepare(`
      INSERT OR REPLACE INTO insights (
        id, account_id, category, title, fact, inference,
        suggestion, explanation, supporting_evidence_json,
        signal_id, dismissed, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
    `);

    stmt.run(
      insight.id,
      insight.accountId,
      insight.category,
      insight.title,
      insight.fact,
      insight.inference,
      insight.suggestion,
      insight.explanation,
      JSON.stringify(insight.supportingEvidence),
      insight.signalId || null,
      insight.dismissed ? 1 : 0,
      insight.createdAt
    );
  }

  findByAccountId(accountId: string, includeDismissed = false): Insight[] {
    let sql = 'SELECT * FROM insights WHERE account_id = ?';
    if (!includeDismissed) {
      sql += ' AND dismissed = 0';
    }
    sql += ' ORDER BY created_at DESC LIMIT 30;';

    const stmt = this.db.prepare(sql);
    const rows = stmt.all(accountId) as unknown as InsightRow[];

    return rows.map((r) => ({
      id: r.id,
      accountId: r.account_id,
      category: r.category as any,
      title: r.title,
      fact: r.fact,
      inference: r.inference,
      suggestion: r.suggestion,
      explanation: r.explanation,
      supportingEvidence: JSON.parse(r.supporting_evidence_json),
      signalId: r.signal_id || undefined,
      dismissed: r.dismissed === 1,
      createdAt: r.created_at
    }));
  }

  dismiss(id: string, accountId: string): void {
    const stmt = this.db.prepare('UPDATE insights SET dismissed = 1 WHERE id = ? AND account_id = ?;');
    stmt.run(id, accountId);
  }

  deleteByAccountId(accountId: string): void {
    const stmt = this.db.prepare('DELETE FROM insights WHERE account_id = ?;');
    stmt.run(accountId);
  }
}
