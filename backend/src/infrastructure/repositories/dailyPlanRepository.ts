import { DatabaseConnection, getDatabase } from '../../database/connection';
import type { DailyPlanRow } from '../../database/schema';
import type { DailyPlan } from '../../domain/adaptive';

export class DailyPlanRepository {
  private db: DatabaseConnection;

  constructor(db?: DatabaseConnection) {
    this.db = db || getDatabase();
  }

  upsert(plan: DailyPlan): void {
    const stmt = this.db.prepare(`
      INSERT INTO daily_plans (
        id, account_id, plan_date, top_priority_title,
        planned_mission_ids_json, planned_habit_ids_json,
        status, reflection_notes, snoozed_next_move_json, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(account_id, plan_date) DO UPDATE SET
        top_priority_title = excluded.top_priority_title,
        planned_mission_ids_json = excluded.planned_mission_ids_json,
        planned_habit_ids_json = excluded.planned_habit_ids_json,
        status = excluded.status,
        reflection_notes = excluded.reflection_notes,
        snoozed_next_move_json = excluded.snoozed_next_move_json,
        updated_at = excluded.updated_at;
    `);

    stmt.run(
      plan.id,
      plan.accountId,
      plan.planDate,
      plan.topPriorityTitle || null,
      JSON.stringify(plan.plannedMissionIds),
      JSON.stringify(plan.plannedHabitIds),
      plan.status,
      plan.reflectionNotes || null,
      plan.snoozedNextMove ? JSON.stringify(plan.snoozedNextMove) : null,
      plan.createdAt,
      plan.updatedAt
    );
  }

  findByDate(accountId: string, planDate: string): DailyPlan | null {
    const stmt = this.db.prepare('SELECT * FROM daily_plans WHERE account_id = ? AND plan_date = ?;');
    const row = stmt.get(accountId, planDate) as unknown as DailyPlanRow | undefined;
    if (!row) return null;
    return this.mapRow(row);
  }

  findRecent(accountId: string, limit = 14): DailyPlan[] {
    const stmt = this.db.prepare('SELECT * FROM daily_plans WHERE account_id = ? ORDER BY plan_date DESC LIMIT ?;');
    const rows = stmt.all(accountId, limit) as unknown as DailyPlanRow[];
    return rows.map((r) => this.mapRow(r));
  }

  deleteByAccountId(accountId: string): void {
    const stmt = this.db.prepare('DELETE FROM daily_plans WHERE account_id = ?;');
    stmt.run(accountId);
  }

  private mapRow(r: DailyPlanRow): DailyPlan {
    return {
      id: r.id,
      accountId: r.account_id,
      planDate: r.plan_date,
      topPriorityTitle: r.top_priority_title || undefined,
      plannedMissionIds: r.planned_mission_ids_json ? JSON.parse(r.planned_mission_ids_json) : [],
      plannedHabitIds: r.planned_habit_ids_json ? JSON.parse(r.planned_habit_ids_json) : [],
      status: r.status as any,
      reflectionNotes: r.reflection_notes || undefined,
      snoozedNextMove: r.snoozed_next_move_json ? JSON.parse(r.snoozed_next_move_json) : null,
      createdAt: r.created_at,
      updatedAt: r.updated_at
    };
  }
}
