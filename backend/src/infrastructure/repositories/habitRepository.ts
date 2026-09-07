import { DatabaseConnection, getDatabase } from '../../database/connection';
import type { HabitRow, HabitLogRow } from '../../database/schema';
import type { Habit, HabitLog, HabitFrequency } from '../../domain/habit';

export class HabitRepository {
  private db: DatabaseConnection;

  constructor(db?: DatabaseConnection) {
    this.db = db || getDatabase();
  }

  findByAccountId(accountId: string): Habit[] {
    const stmt = this.db.prepare(`
      SELECT id, account_id, title, frequency, current_streak, best_streak,
             completed_today, last_completed_date, category, goal_id, created_at, updated_at
      FROM habits
      WHERE account_id = ?
      ORDER BY created_at DESC;
    `);
    const rows = stmt.all(accountId) as unknown as HabitRow[];

    return rows.map((r) => ({
      id: r.id,
      accountId: r.account_id,
      title: r.title,
      frequency: r.frequency as HabitFrequency,
      currentStreak: r.current_streak,
      bestStreak: r.best_streak,
      completedToday: r.completed_today === 1,
      lastCompletedDate: r.last_completed_date || undefined,
      category: r.category,
      goalId: r.goal_id || undefined,
      createdAt: r.created_at,
      updatedAt: r.updated_at
    }));
  }

  findById(accountId: string, habitId: string): Habit | null {
    const stmt = this.db.prepare(`
      SELECT id, account_id, title, frequency, current_streak, best_streak,
             completed_today, last_completed_date, category, goal_id, created_at, updated_at
      FROM habits
      WHERE account_id = ? AND id = ?;
    `);
    const r = stmt.get(accountId, habitId) as unknown as HabitRow | undefined;
    if (!r) return null;

    return {
      id: r.id,
      accountId: r.account_id,
      title: r.title,
      frequency: r.frequency as HabitFrequency,
      currentStreak: r.current_streak,
      bestStreak: r.best_streak,
      completedToday: r.completed_today === 1,
      lastCompletedDate: r.last_completed_date || undefined,
      category: r.category,
      goalId: r.goal_id || undefined,
      createdAt: r.created_at,
      updatedAt: r.updated_at
    };
  }

  create(habit: Habit): void {
    const stmt = this.db.prepare(`
      INSERT INTO habits (
        id, account_id, title, frequency, current_streak, best_streak,
        completed_today, last_completed_date, category, goal_id, created_at, updated_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
    `);
    stmt.run(
      habit.id,
      habit.accountId,
      habit.title,
      habit.frequency,
      habit.currentStreak,
      habit.bestStreak,
      habit.completedToday ? 1 : 0,
      habit.lastCompletedDate || null,
      habit.category,
      habit.goalId || null,
      habit.createdAt,
      habit.updatedAt
    );
  }

  update(habit: Habit): void {
    const stmt = this.db.prepare(`
      UPDATE habits
      SET title = ?, frequency = ?, current_streak = ?, best_streak = ?,
          completed_today = ?, last_completed_date = ?, category = ?, goal_id = ?, updated_at = ?
      WHERE account_id = ? AND id = ?;
    `);
    stmt.run(
      habit.title,
      habit.frequency,
      habit.currentStreak,
      habit.bestStreak,
      habit.completedToday ? 1 : 0,
      habit.lastCompletedDate || null,
      habit.category,
      habit.goalId || null,
      habit.updatedAt,
      habit.accountId,
      habit.id
    );
  }

  delete(accountId: string, habitId: string): void {
    const stmt = this.db.prepare('DELETE FROM habits WHERE account_id = ? AND id = ?;');
    stmt.run(accountId, habitId);
  }

  logCompletion(log: HabitLog): void {
    const stmt = this.db.prepare(`
      INSERT OR IGNORE INTO habit_logs (id, habit_id, account_id, completed_date, created_at)
      VALUES (?, ?, ?, ?, ?);
    `);
    stmt.run(log.id, log.habitId, log.accountId, log.completedDate, log.createdAt);
  }

  getRecentLogs(accountId: string, limitDays = 30): HabitLog[] {
    const stmt = this.db.prepare(`
      SELECT * FROM habit_logs
      WHERE account_id = ?
      ORDER BY completed_date DESC
      LIMIT ?;
    `);
    const rows = stmt.all(accountId, limitDays * 10) as unknown as HabitLogRow[];
    return rows.map((r) => ({
      id: r.id,
      habitId: r.habit_id,
      accountId: r.account_id,
      completedDate: r.completed_date,
      createdAt: r.created_at
    }));
  }

  getLogs(accountId: string, habitId?: string, limit = 60): HabitLog[] {
    let sql = 'SELECT * FROM habit_logs WHERE account_id = ?';
    const params: any[] = [accountId];
    if (habitId) {
      sql += ' AND habit_id = ?';
      params.push(habitId);
    }
    sql += ' ORDER BY completed_date DESC LIMIT ?;';
    params.push(limit);

    const stmt = this.db.prepare(sql);
    const rows = stmt.all(...params) as unknown as HabitLogRow[];
    return rows.map((r) => ({
      id: r.id,
      habitId: r.habit_id,
      accountId: r.account_id,
      completedDate: r.completed_date,
      createdAt: r.created_at
    }));
  }

  deleteAll(accountId: string): void {
    this.db.prepare('DELETE FROM habit_logs WHERE account_id = ?;').run(accountId);
    this.db.prepare('DELETE FROM habits WHERE account_id = ?;').run(accountId);
  }
}
