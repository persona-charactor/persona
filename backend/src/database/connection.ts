import { DatabaseSync } from 'node:sqlite';
import { getEnv } from '../config/env';

/**
 * Database client wrapper around Node 22 native DatabaseSync
 */
export class DatabaseConnection {
  private db: DatabaseSync;

  constructor(databasePath?: string) {
    const path = databasePath || getEnv().DATABASE_PATH;
    this.db = new DatabaseSync(path);

    // Enforce relational integrity and high-performance concurrency
    this.db.exec('PRAGMA foreign_keys = ON;');
    if (path !== ':memory:') {
      this.db.exec('PRAGMA journal_mode = WAL;');
    }
  }

  get raw(): DatabaseSync {
    return this.db;
  }

  exec(sql: string): void {
    this.db.exec(sql);
  }

  prepare(sql: string) {
    return this.db.prepare(sql);
  }

  /**
   * Executes callback within an atomic transaction.
   * Rolls back automatically if callback throws.
   */
  transaction<T>(callback: () => T): T {
    this.db.exec('BEGIN TRANSACTION;');
    try {
      const result = callback();
      this.db.exec('COMMIT;');
      return result;
    } catch (error) {
      this.db.exec('ROLLBACK;');
      throw error;
    }
  }

  close(): void {
    this.db.close();
  }
}

let singletonDb: DatabaseConnection | null = null;

export function getDatabase(customPath?: string): DatabaseConnection {
  if (!singletonDb || customPath) {
    const db = new DatabaseConnection(customPath);
    if (!customPath) {
      singletonDb = db;
    }
    return db;
  }
  return singletonDb;
}

export function resetDatabaseForTesting(): DatabaseConnection {
  if (singletonDb) {
    try {
      singletonDb.close();
    } catch {
      // Ignore already closed
    }
  }
  singletonDb = new DatabaseConnection(':memory:');
  return singletonDb;
}
