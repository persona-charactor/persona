import { DatabaseConnection, getDatabase } from '../../database/connection';
import type { GoalRow, MilestoneRow } from '../../database/schema';
import type { Goal, Milestone, GoalCategory, GoalStatus } from '../../domain/goal';

export class GoalRepository {
  private db: DatabaseConnection;

  constructor(db?: DatabaseConnection) {
    this.db = db || getDatabase();
  }

  findByAccountId(accountId: string): Goal[] {
    const goalStmt = this.db.prepare(`
      SELECT id, account_id, title, description, category, status, target_date, created_at, updated_at
      FROM goals
      WHERE account_id = ?
      ORDER BY created_at DESC;
    `);
    const goalRows = goalStmt.all(accountId) as unknown as GoalRow[];

    const milestoneStmt = this.db.prepare(`
      SELECT id, goal_id, account_id, title, completed, completed_at, due_date, sort_order, created_at, updated_at
      FROM milestones
      WHERE account_id = ?
      ORDER BY sort_order ASC, created_at ASC;
    `);
    const milestoneRows = milestoneStmt.all(accountId) as unknown as MilestoneRow[];

    const milestonesByGoal = new Map<string, Milestone[]>();
    for (const r of milestoneRows) {
      const list = milestonesByGoal.get(r.goal_id) || [];
      list.push({
        id: r.id,
        goalId: r.goal_id,
        accountId: r.account_id,
        title: r.title,
        completed: r.completed === 1,
        completedAt: r.completed_at || undefined,
        dueDate: r.due_date || undefined,
        sortOrder: r.sort_order,
        createdAt: r.created_at,
        updatedAt: r.updated_at
      });
      milestonesByGoal.set(r.goal_id, list);
    }

    return goalRows.map((r) => ({
      id: r.id,
      accountId: r.account_id,
      title: r.title,
      description: r.description || undefined,
      category: r.category as GoalCategory,
      status: r.status as GoalStatus,
      targetDate: r.target_date || undefined,
      milestones: milestonesByGoal.get(r.id) || [],
      createdAt: r.created_at,
      updatedAt: r.updated_at
    }));
  }

  findById(accountId: string, goalId: string): Goal | null {
    const stmt = this.db.prepare(`
      SELECT id, account_id, title, description, category, status, target_date, created_at, updated_at
      FROM goals
      WHERE account_id = ? AND id = ?;
    `);
    const row = stmt.get(accountId, goalId) as unknown as GoalRow | undefined;
    if (!row) return null;

    const milestoneStmt = this.db.prepare(`
      SELECT id, goal_id, account_id, title, completed, completed_at, due_date, sort_order, created_at, updated_at
      FROM milestones
      WHERE account_id = ? AND goal_id = ?
      ORDER BY sort_order ASC, created_at ASC;
    `);
    const milestoneRows = milestoneStmt.all(accountId, goalId) as unknown as MilestoneRow[];

    return {
      id: row.id,
      accountId: row.account_id,
      title: row.title,
      description: row.description || undefined,
      category: row.category as GoalCategory,
      status: row.status as GoalStatus,
      targetDate: row.target_date || undefined,
      milestones: milestoneRows.map((r) => ({
        id: r.id,
        goalId: r.goal_id,
        accountId: r.account_id,
        title: r.title,
        completed: r.completed === 1,
        completedAt: r.completed_at || undefined,
        dueDate: r.due_date || undefined,
        sortOrder: r.sort_order,
        createdAt: r.created_at,
        updatedAt: r.updated_at
      })),
      createdAt: row.created_at,
      updatedAt: row.updated_at
    };
  }

  create(goal: Goal): void {
    this.db.transaction(() => {
      const stmt = this.db.prepare(`
        INSERT INTO goals (id, account_id, title, description, category, status, target_date, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);
      `);
      stmt.run(
        goal.id,
        goal.accountId,
        goal.title,
        goal.description || null,
        goal.category,
        goal.status,
        goal.targetDate || null,
        goal.createdAt,
        goal.updatedAt
      );

      if (goal.milestones && goal.milestones.length > 0) {
        const mStmt = this.db.prepare(`
          INSERT INTO milestones (id, goal_id, account_id, title, completed, completed_at, due_date, sort_order, created_at, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
        `);
        for (const m of goal.milestones) {
          mStmt.run(
            m.id,
            goal.id,
            goal.accountId,
            m.title,
            m.completed ? 1 : 0,
            m.completedAt || null,
            m.dueDate || null,
            m.sortOrder,
            m.createdAt,
            m.updatedAt
          );
        }
      }
    });
  }

  update(goal: Goal): void {
    const stmt = this.db.prepare(`
      UPDATE goals
      SET title = ?, description = ?, category = ?, status = ?, target_date = ?, updated_at = ?
      WHERE account_id = ? AND id = ?;
    `);
    stmt.run(
      goal.title,
      goal.description || null,
      goal.category,
      goal.status,
      goal.targetDate || null,
      goal.updatedAt,
      goal.accountId,
      goal.id
    );
  }

  delete(accountId: string, goalId: string): void {
    const stmt = this.db.prepare(`
      DELETE FROM goals WHERE account_id = ? AND id = ?;
    `);
    stmt.run(accountId, goalId);
  }

  addMilestone(milestone: Milestone): void {
    const stmt = this.db.prepare(`
      INSERT INTO milestones (id, goal_id, account_id, title, completed, completed_at, due_date, sort_order, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
    `);
    stmt.run(
      milestone.id,
      milestone.goalId,
      milestone.accountId,
      milestone.title,
      milestone.completed ? 1 : 0,
      milestone.completedAt || null,
      milestone.dueDate || null,
      milestone.sortOrder,
      milestone.createdAt,
      milestone.updatedAt
    );
  }

  updateMilestone(milestone: Milestone): void {
    const stmt = this.db.prepare(`
      UPDATE milestones
      SET title = ?, completed = ?, completed_at = ?, due_date = ?, sort_order = ?, updated_at = ?
      WHERE account_id = ? AND id = ?;
    `);
    stmt.run(
      milestone.title,
      milestone.completed ? 1 : 0,
      milestone.completedAt || null,
      milestone.dueDate || null,
      milestone.sortOrder,
      milestone.updatedAt,
      milestone.accountId,
      milestone.id
    );
  }

  deleteMilestone(accountId: string, milestoneId: string): void {
    const stmt = this.db.prepare(`
      DELETE FROM milestones WHERE account_id = ? AND id = ?;
    `);
    stmt.run(accountId, milestoneId);
  }
}
