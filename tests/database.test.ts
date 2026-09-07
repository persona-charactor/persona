import { describe, it, expect, beforeEach } from 'vitest';
import { DatabaseConnection, resetDatabaseForTesting } from '../backend/src/database/connection';
import { MigrationRunner } from '../backend/src/database/migrations/migrationRunner';

describe('DatabaseConnection & MigrationRunner', () => {
  let db: DatabaseConnection;

  beforeEach(() => {
    db = resetDatabaseForTesting();
  });

  it('should initialize schema_migrations and apply migration 1', () => {
    const runner = new MigrationRunner(db);
    const result = runner.runMigrations();

    expect(result.applied).toContain(1);
    expect(result.skipped).toHaveLength(0);

    const tables = db.prepare(`
      SELECT name FROM sqlite_master WHERE type='table' ORDER BY name;
    `).all() as { name: string }[];

    const tableNames = tables.map((t) => t.name);
    expect(tableNames).toContain('accounts');
    expect(tableNames).toContain('profiles');
    expect(tableNames).toContain('preferences');
    expect(tableNames).toContain('missions');
    expect(tableNames).toContain('progression');
    expect(tableNames).toContain('sync_log');
    expect(tableNames).toContain('schema_migrations');
  });

  it('should be strictly idempotent on subsequent runs', () => {
    const runner = new MigrationRunner(db);
    runner.runMigrations();

    const secondRun = runner.runMigrations();
    expect(secondRun.applied).toHaveLength(0);
    expect(secondRun.skipped).toContain(1);
  });

  it('should support atomic rollback on transaction errors', () => {
    const runner = new MigrationRunner(db);
    runner.runMigrations();

    expect(() => {
      db.transaction(() => {
        db.exec(`
          INSERT INTO accounts (id, email, password_hash, status, created_at, updated_at)
          VALUES ('acc_1', 'user@example.com', 'hash', 'active', '2026-09-06T00:00:00Z', '2026-09-06T00:00:00Z');
        `);
        throw new Error('Simulated failure');
      });
    }).toThrow('Simulated failure');

    const count = db.prepare('SELECT count(*) as total FROM accounts;').get() as { total: number };
    expect(count.total).toBe(0);
  });
});
