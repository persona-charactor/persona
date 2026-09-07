import { DatabaseConnection, getDatabase } from '../../database/connection';
import type { MissionRow } from '../../database/schema';
import type { CloudMission, MissionCategory } from '../../domain/missions';

export class MissionRepository {
  private db: DatabaseConnection;

  constructor(db?: DatabaseConnection) {
    this.db = db || getDatabase();
  }

  findByAccountId(accountId: string): CloudMission[] {
    const stmt = this.db.prepare(`
      SELECT id, account_id, client_mission_id, title, description, category,
             completed, completed_at, xp_reward, persona_id, is_daily_preset,
             goal_id, milestone_id, created_at, updated_at
      FROM missions
      WHERE account_id = ?
      ORDER BY created_at ASC;
    `);
    const rows = stmt.all(accountId) as unknown as MissionRow[];

    return rows.map((r) => ({
      id: r.id,
      accountId: r.account_id,
      clientMissionId: r.client_mission_id,
      title: r.title,
      description: r.description || undefined,
      category: r.category as MissionCategory,
      completed: r.completed === 1,
      completedAt: r.completed_at || undefined,
      xpReward: r.xp_reward,
      personaId: r.persona_id,
      isDailyPreset: r.is_daily_preset === 1,
      goalId: r.goal_id || undefined,
      milestoneId: r.milestone_id || undefined,
      createdAt: r.created_at,
      updatedAt: r.updated_at
    }));
  }

  upsert(mission: CloudMission): void {
    const stmt = this.db.prepare(`
      INSERT INTO missions (
        id, account_id, client_mission_id, title, description, category,
        completed, completed_at, xp_reward, persona_id, is_daily_preset,
        goal_id, milestone_id, created_at, updated_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(account_id, client_mission_id) DO UPDATE SET
        title = excluded.title,
        description = excluded.description,
        category = excluded.category,
        completed = excluded.completed,
        completed_at = excluded.completed_at,
        xp_reward = excluded.xp_reward,
        persona_id = excluded.persona_id,
        is_daily_preset = excluded.is_daily_preset,
        goal_id = excluded.goal_id,
        milestone_id = excluded.milestone_id,
        updated_at = excluded.updated_at;
    `);

    stmt.run(
      mission.id,
      mission.accountId,
      mission.clientMissionId,
      mission.title,
      mission.description || null,
      mission.category,
      mission.completed ? 1 : 0,
      mission.completedAt || null,
      mission.xpReward,
      mission.personaId || null,
      mission.isDailyPreset ? 1 : 0,
      mission.goalId || null,
      mission.milestoneId || null,
      mission.createdAt,
      mission.updatedAt
    );
  }

  delete(accountId: string, clientMissionId: string): void {
    const stmt = this.db.prepare(`
      DELETE FROM missions
      WHERE account_id = ? AND client_mission_id = ?;
    `);
    stmt.run(accountId, clientMissionId);
  }

  deleteAll(accountId: string): void {
    const stmt = this.db.prepare('DELETE FROM missions WHERE account_id = ?;');
    stmt.run(accountId);
  }
}
