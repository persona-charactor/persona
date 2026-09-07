import { randomUUID } from 'node:crypto';
import { DatabaseConnection } from '../database/connection';
import { HabitRepository } from '../infrastructure/repositories/habitRepository';
import { BadRequestError, NotFoundError } from '../domain/errors';
import type { Habit, HabitLog, CreateHabitInput, UpdateHabitInput } from '../domain/habit';

export class HabitService {
  private habitRepo: HabitRepository;

  constructor(db?: DatabaseConnection) {
    this.habitRepo = new HabitRepository(db);
  }

  private getTodayString(): string {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private getYesterdayString(): string {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  getHabits(accountId: string): Habit[] {
    if (!accountId) throw new BadRequestError('Account ID is required');
    const habits = this.habitRepo.findByAccountId(accountId);
    const today = this.getTodayString();

    // Dynamically evaluate completedToday based on lastCompletedDate
    return habits.map((h) => ({
      ...h,
      completedToday: h.lastCompletedDate === today
    }));
  }

  getHabitById(accountId: string, habitId: string): Habit {
    const habit = this.habitRepo.findById(accountId, habitId);
    if (!habit) throw new NotFoundError(`Habit with id ${habitId} not found`);
    const today = this.getTodayString();
    return {
      ...habit,
      completedToday: habit.lastCompletedDate === today
    };
  }

  createHabit(accountId: string, input: CreateHabitInput): Habit {
    if (!accountId) throw new BadRequestError('Account ID is required');
    if (!input.title || input.title.trim().length === 0) {
      throw new BadRequestError('Habit title cannot be empty');
    }

    const now = new Date().toISOString();
    const habit: Habit = {
      id: randomUUID(),
      accountId,
      title: input.title.trim(),
      frequency: input.frequency || 'daily',
      currentStreak: 0,
      bestStreak: 0,
      completedToday: false,
      category: input.category || 'discipline',
      goalId: input.goalId,
      createdAt: now,
      updatedAt: now
    };

    this.habitRepo.create(habit);
    return habit;
  }

  updateHabit(accountId: string, habitId: string, input: UpdateHabitInput): Habit {
    const existing = this.getHabitById(accountId, habitId);

    const updated: Habit = {
      ...existing,
      title: input.title !== undefined ? input.title.trim() : existing.title,
      frequency: input.frequency !== undefined ? input.frequency : existing.frequency,
      category: input.category !== undefined ? input.category : existing.category,
      goalId: input.goalId !== undefined ? input.goalId : existing.goalId,
      updatedAt: new Date().toISOString()
    };

    this.habitRepo.update(updated);
    return updated;
  }

  deleteHabit(accountId: string, habitId: string): void {
    this.getHabitById(accountId, habitId);
    this.habitRepo.delete(accountId, habitId);
  }

  completeHabit(accountId: string, habitId: string): Habit {
    const habit = this.getHabitById(accountId, habitId);
    const today = this.getTodayString();
    const yesterday = this.getYesterdayString();

    if (habit.lastCompletedDate === today) {
      // Already completed today
      return habit;
    }

    let nextStreak = 1;
    if (habit.lastCompletedDate === yesterday) {
      nextStreak = habit.currentStreak + 1;
    }

    const bestStreak = Math.max(habit.bestStreak, nextStreak);
    const now = new Date().toISOString();

    const updated: Habit = {
      ...habit,
      currentStreak: nextStreak,
      bestStreak,
      completedToday: true,
      lastCompletedDate: today,
      updatedAt: now
    };

    this.habitRepo.update(updated);

    const log: HabitLog = {
      id: randomUUID(),
      habitId,
      accountId,
      completedDate: today,
      createdAt: now
    };
    this.habitRepo.logCompletion(log);

    return updated;
  }

  getHabitHistory(accountId: string, limitDays = 30): HabitLog[] {
    if (!accountId) throw new BadRequestError('Account ID is required');
    return this.habitRepo.getRecentLogs(accountId, limitDays);
  }
}
