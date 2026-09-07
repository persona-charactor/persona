import { DatabaseConnection, getDatabase } from '../../database/connection';
import type { ProfileRow } from '../../database/schema';
import type { CloudProfile } from '../../domain/cloudProfile';

export class ProfileRepository {
  private db: DatabaseConnection;

  constructor(db?: DatabaseConnection) {
    this.db = db || getDatabase();
  }

  create(profile: CloudProfile): void {
    const stmt = this.db.prepare(`
      INSERT INTO profiles (id, account_id, display_name, tier, active_persona_id, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?);
    `);
    stmt.run(
      profile.id,
      profile.accountId,
      profile.displayName,
      profile.tier,
      profile.activePersonaId,
      profile.createdAt,
      profile.updatedAt
    );
  }

  findByAccountId(accountId: string): CloudProfile | null {
    const stmt = this.db.prepare(`
      SELECT id, account_id, display_name, tier, active_persona_id, created_at, updated_at
      FROM profiles
      WHERE account_id = ?;
    `);
    const row = stmt.get(accountId) as unknown as ProfileRow | undefined;
    if (!row) return null;

    return {
      id: row.id,
      accountId: row.account_id,
      displayName: row.display_name,
      tier: row.tier as CloudProfile['tier'],
      activePersonaId: row.active_persona_id,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    };
  }

  update(profile: CloudProfile): void {
    const stmt = this.db.prepare(`
      UPDATE profiles
      SET display_name = ?, tier = ?, active_persona_id = ?, updated_at = ?
      WHERE account_id = ?;
    `);
    stmt.run(
      profile.displayName,
      profile.tier,
      profile.activePersonaId,
      profile.updatedAt,
      profile.accountId
    );
  }
}
