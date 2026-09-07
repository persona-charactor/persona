import { DatabaseConnection, getDatabase } from '../../database/connection';
import type { AccountRow } from '../../database/schema';
import type { Account, AccountStatus } from '../../domain/account';

export class AccountRepository {
  private db: DatabaseConnection;

  constructor(db?: DatabaseConnection) {
    this.db = db || getDatabase();
  }

  create(account: Account): void {
    const stmt = this.db.prepare(`
      INSERT INTO accounts (id, email, password_hash, status, created_at, updated_at, last_login_at)
      VALUES (?, ?, ?, ?, ?, ?, ?);
    `);
    stmt.run(
      account.id,
      account.email.toLowerCase().trim(),
      account.passwordHash,
      account.status,
      account.createdAt,
      account.updatedAt,
      account.lastLoginAt || null
    );
  }

  findById(id: string): Account | null {
    const stmt = this.db.prepare(`
      SELECT id, email, password_hash, status, created_at, updated_at, last_login_at
      FROM accounts
      WHERE id = ?;
    `);
    const row = stmt.get(id) as unknown as AccountRow | undefined;
    if (!row) return null;

    return {
      id: row.id,
      email: row.email,
      passwordHash: row.password_hash,
      status: row.status as AccountStatus,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      lastLoginAt: row.last_login_at || undefined
    };
  }

  findByEmail(email: string): Account | null {
    const stmt = this.db.prepare(`
      SELECT id, email, password_hash, status, created_at, updated_at, last_login_at
      FROM accounts
      WHERE email = ? COLLATE NOCASE;
    `);
    const row = stmt.get(email.toLowerCase().trim()) as unknown as AccountRow | undefined;
    if (!row) return null;

    return {
      id: row.id,
      email: row.email,
      passwordHash: row.password_hash,
      status: row.status as AccountStatus,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      lastLoginAt: row.last_login_at || undefined
    };
  }

  updateLastLogin(id: string, timestamp: string): void {
    const stmt = this.db.prepare(`
      UPDATE accounts
      SET last_login_at = ?, updated_at = ?
      WHERE id = ?;
    `);
    stmt.run(timestamp, timestamp, id);
  }

  delete(id: string): void {
    const stmt = this.db.prepare('DELETE FROM accounts WHERE id = ?;');
    stmt.run(id);
  }
}
