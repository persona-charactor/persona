import { DatabaseConnection, getDatabase } from '../../database/connection';
import type { AIMemoryRow } from '../../database/schema';
import type { AIMemoryItem, AIMemoryType } from '../../domain/ai';

export class AIMemoryRepository {
  private db: DatabaseConnection;

  constructor(db?: DatabaseConnection) {
    this.db = db || getDatabase();
  }

  findByAccountId(accountId: string): AIMemoryItem[] {
    const stmt = this.db.prepare(`
      SELECT id, account_id, type, key, content, created_at, updated_at
      FROM ai_memories
      WHERE account_id = ?
      ORDER BY updated_at DESC;
    `);
    const rows = stmt.all(accountId) as unknown as AIMemoryRow[];

    return rows.map((r) => ({
      id: r.id,
      accountId: r.account_id,
      type: r.type as AIMemoryType,
      key: r.key,
      content: r.content,
      createdAt: r.created_at,
      updatedAt: r.updated_at
    }));
  }

  findByKey(accountId: string, key: string): AIMemoryItem | null {
    const stmt = this.db.prepare(`
      SELECT id, account_id, type, key, content, created_at, updated_at
      FROM ai_memories
      WHERE account_id = ? AND key = ?;
    `);
    const r = stmt.get(accountId, key) as unknown as AIMemoryRow | undefined;
    if (!r) return null;

    return {
      id: r.id,
      accountId: r.account_id,
      type: r.type as AIMemoryType,
      key: r.key,
      content: r.content,
      createdAt: r.created_at,
      updatedAt: r.updated_at
    };
  }

  upsert(memory: AIMemoryItem): void {
    const stmt = this.db.prepare(`
      INSERT INTO ai_memories (id, account_id, type, key, content, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(account_id, key) DO UPDATE SET
        type = excluded.type,
        content = excluded.content,
        updated_at = excluded.updated_at;
    `);
    stmt.run(
      memory.id,
      memory.accountId,
      memory.type,
      memory.key,
      memory.content,
      memory.createdAt,
      memory.updatedAt
    );
  }

  delete(accountId: string, id: string): void {
    const stmt = this.db.prepare('DELETE FROM ai_memories WHERE account_id = ? AND id = ?;');
    stmt.run(accountId, id);
  }

  deleteAll(accountId: string): void {
    const stmt = this.db.prepare('DELETE FROM ai_memories WHERE account_id = ?;');
    stmt.run(accountId);
  }
}
