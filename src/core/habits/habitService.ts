import type { IStorageService } from '../types/storage';
import type { Habit, CreateHabitInput, UpdateHabitInput } from '../types/habit';

export class ClientHabitService {
  private storage: IStorageService;

  constructor(storage: IStorageService) {
    this.storage = storage;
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

  async getHabits(): Promise<Habit[]> {
    const habits = (await this.storage.get('habits')) || [];
    const today = this.getTodayString();

    return habits.map((h) => ({
      ...h,
      completedToday: h.lastCompletedDate === today
    }));
  }

  async createHabit(input: CreateHabitInput): Promise<Habit> {
    const habits = await this.getHabits();
    const now = new Date().toISOString();
    const habitId = `h_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

    const newHabit: Habit = {
      id: habitId,
      title: input.title.trim(),
      frequency: input.frequency || 'daily',
      currentStreak: 0,
      bestStreak: 0,
      completedToday: false,
      category: input.category || 'discipline',
      createdAt: now,
      updatedAt: now
    };

    await this.storage.set('habits', [newHabit, ...habits]);
    return newHabit;
  }

  async updateHabit(id: string, input: UpdateHabitInput): Promise<Habit | undefined> {
    const habits = await this.getHabits();
    const index = habits.findIndex((h) => h.id === id);
    if (index === -1) return undefined;

    const existing = habits[index];
    if (!existing) return undefined;

    const updated: Habit = {
      ...existing,
      title: input.title !== undefined ? input.title.trim() : existing.title,
      frequency: input.frequency !== undefined ? input.frequency : existing.frequency,
      category: input.category !== undefined ? input.category : existing.category,
      updatedAt: new Date().toISOString()
    };

    habits[index] = updated;
    await this.storage.set('habits', habits);
    return updated;
  }

  async deleteHabit(id: string): Promise<boolean> {
    const habits = await this.getHabits();
    const filtered = habits.filter((h) => h.id !== id);
    if (filtered.length === habits.length) return false;
    await this.storage.set('habits', filtered);
    return true;
  }

  async completeHabit(id: string): Promise<Habit | undefined> {
    const habits = await this.getHabits();
    const habit = habits.find((h) => h.id === id);
    if (!habit) return undefined;

    const today = this.getTodayString();
    const yesterday = this.getYesterdayString();

    if (habit.lastCompletedDate === today) {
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

    const index = habits.findIndex((h) => h.id === id);
    habits[index] = updated;
    await this.storage.set('habits', [...habits]);
    return updated;
  }
}
