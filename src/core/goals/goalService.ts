import type { IStorageService } from '../types/storage';
import type { Goal, Milestone, CreateGoalInput, UpdateGoalInput } from '../types/goal';

export class ClientGoalService {
  private storage: IStorageService;

  constructor(storage: IStorageService) {
    this.storage = storage;
  }

  async getGoals(): Promise<Goal[]> {
    const goals = await this.storage.get('goals');
    return goals || [];
  }

  async getGoalById(id: string): Promise<Goal | undefined> {
    const goals = await this.getGoals();
    return goals.find((g) => g.id === id);
  }

  async createGoal(input: CreateGoalInput): Promise<Goal> {
    const goals = await this.getGoals();
    const now = new Date().toISOString();
    const goalId = `g_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

    const milestones: Milestone[] = (input.milestones || []).map((m, index) => ({
      id: `m_${Date.now()}_${index}`,
      goalId,
      title: m.title.trim(),
      completed: false,
      dueDate: m.dueDate,
      sortOrder: index,
      createdAt: now,
      updatedAt: now
    }));

    const newGoal: Goal = {
      id: goalId,
      title: input.title.trim(),
      description: input.description?.trim(),
      category: input.category || 'general',
      status: 'active',
      targetDate: input.targetDate,
      milestones,
      createdAt: now,
      updatedAt: now
    };

    await this.storage.set('goals', [newGoal, ...goals]);
    return newGoal;
  }

  async updateGoal(id: string, input: UpdateGoalInput): Promise<Goal | undefined> {
    const goals = await this.getGoals();
    const index = goals.findIndex((g) => g.id === id);
    if (index === -1) return undefined;

    const existing = goals[index];
    if (!existing) return undefined;

    const updated: Goal = {
      ...existing,
      title: input.title !== undefined ? input.title.trim() : existing.title,
      description: input.description !== undefined ? input.description.trim() : existing.description,
      category: input.category !== undefined ? input.category : existing.category,
      status: input.status !== undefined ? input.status : existing.status,
      targetDate: input.targetDate !== undefined ? input.targetDate : existing.targetDate,
      updatedAt: new Date().toISOString()
    };

    goals[index] = updated;
    await this.storage.set('goals', goals);
    return updated;
  }

  async deleteGoal(id: string): Promise<boolean> {
    const goals = await this.getGoals();
    const filtered = goals.filter((g) => g.id !== id);
    if (filtered.length === goals.length) return false;
    await this.storage.set('goals', filtered);
    return true;
  }

  async toggleMilestone(goalId: string, milestoneId: string): Promise<Milestone | undefined> {
    const goals = await this.getGoals();
    const goal = goals.find((g) => g.id === goalId);
    if (!goal) return undefined;

    const milestone = goal.milestones.find((m) => m.id === milestoneId);
    if (!milestone) return undefined;

    const now = new Date().toISOString();
    milestone.completed = !milestone.completed;
    milestone.completedAt = milestone.completed ? now : undefined;
    milestone.updatedAt = now;

    // If all milestones completed, auto-mark goal completed
    const allComplete = goal.milestones.every((m) => m.completed);
    if (allComplete && goal.status === 'active') {
      goal.status = 'completed';
    }

    goal.updatedAt = now;
    await this.storage.set('goals', [...goals]);
    return milestone;
  }
}
