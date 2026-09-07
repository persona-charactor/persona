/**
 * Habit Domain Entities
 */

export type HabitFrequency = 'daily' | 'weekly';

export interface HabitLog {
  id: string;
  habitId: string;
  accountId: string;
  completedDate: string; // YYYY-MM-DD
  createdAt: string;
}

export interface Habit {
  id: string;
  accountId: string;
  title: string;
  frequency: HabitFrequency;
  currentStreak: number;
  bestStreak: number;
  completedToday: boolean;
  lastCompletedDate?: string;
  category: string;
  goalId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateHabitInput {
  title: string;
  frequency?: HabitFrequency;
  category?: string;
  goalId?: string;
}

export interface UpdateHabitInput {
  title?: string;
  frequency?: HabitFrequency;
  category?: string;
  goalId?: string;
}
