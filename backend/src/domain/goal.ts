/**
 * Goal & Milestone Domain Entities
 */

export type GoalCategory =
  | 'career'
  | 'health'
  | 'fitness'
  | 'learning'
  | 'finance'
  | 'relationships'
  | 'creativity'
  | 'personal'
  | 'projects'
  | 'craft'
  | 'discipline'
  | 'general';
export type GoalStatus = 'active' | 'completed' | 'archived';

export interface Milestone {
  id: string;
  goalId: string;
  accountId: string;
  title: string;
  completed: boolean;
  completedAt?: string;
  dueDate?: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Goal {
  id: string;
  accountId: string;
  title: string;
  description?: string;
  category: GoalCategory;
  status: GoalStatus;
  targetDate?: string;
  milestones: Milestone[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateGoalInput {
  title: string;
  description?: string;
  category?: GoalCategory;
  targetDate?: string;
  milestones?: Array<{
    title: string;
    dueDate?: string;
  }>;
}

export interface UpdateGoalInput {
  title?: string;
  description?: string;
  category?: GoalCategory;
  status?: GoalStatus;
  targetDate?: string;
}
