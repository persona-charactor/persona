import { randomUUID } from 'node:crypto';
import { DatabaseConnection } from '../database/connection';
import { GoalRepository } from '../infrastructure/repositories/goalRepository';
import { BadRequestError, NotFoundError } from '../domain/errors';
import type { Goal, Milestone, CreateGoalInput, UpdateGoalInput } from '../domain/goal';

export class GoalService {
  private goalRepo: GoalRepository;

  constructor(db?: DatabaseConnection) {
    this.goalRepo = new GoalRepository(db);
  }

  getGoals(accountId: string): Goal[] {
    if (!accountId) throw new BadRequestError('Account ID is required');
    return this.goalRepo.findByAccountId(accountId);
  }

  getGoalById(accountId: string, goalId: string): Goal {
    if (!accountId) throw new BadRequestError('Account ID is required');
    const goal = this.goalRepo.findById(accountId, goalId);
    if (!goal) throw new NotFoundError(`Goal with id ${goalId} not found`);
    return goal;
  }

  createGoal(accountId: string, input: CreateGoalInput): Goal {
    if (!accountId) throw new BadRequestError('Account ID is required');
    if (!input.title || input.title.trim().length === 0) {
      throw new BadRequestError('Goal title cannot be empty');
    }

    const now = new Date().toISOString();
    const goalId = randomUUID();

    const milestones: Milestone[] = (input.milestones || []).map((m, index) => ({
      id: randomUUID(),
      goalId,
      accountId,
      title: m.title.trim(),
      completed: false,
      dueDate: m.dueDate,
      sortOrder: index,
      createdAt: now,
      updatedAt: now
    }));

    const goal: Goal = {
      id: goalId,
      accountId,
      title: input.title.trim(),
      description: input.description?.trim(),
      category: input.category || 'general',
      status: 'active',
      targetDate: input.targetDate,
      milestones,
      createdAt: now,
      updatedAt: now
    };

    this.goalRepo.create(goal);
    return goal;
  }

  updateGoal(accountId: string, goalId: string, input: UpdateGoalInput): Goal {
    const existing = this.getGoalById(accountId, goalId);

    const updated: Goal = {
      ...existing,
      title: input.title !== undefined ? input.title.trim() : existing.title,
      description: input.description !== undefined ? input.description.trim() : existing.description,
      category: input.category !== undefined ? input.category : existing.category,
      status: input.status !== undefined ? input.status : existing.status,
      targetDate: input.targetDate !== undefined ? input.targetDate : existing.targetDate,
      updatedAt: new Date().toISOString()
    };

    this.goalRepo.update(updated);
    return updated;
  }

  deleteGoal(accountId: string, goalId: string): void {
    this.getGoalById(accountId, goalId); // Ensure ownership
    this.goalRepo.delete(accountId, goalId);
  }

  addMilestone(accountId: string, goalId: string, title: string, dueDate?: string): Milestone {
    const goal = this.getGoalById(accountId, goalId);
    if (!title || title.trim().length === 0) {
      throw new BadRequestError('Milestone title cannot be empty');
    }

    const now = new Date().toISOString();
    const milestone: Milestone = {
      id: randomUUID(),
      goalId: goal.id,
      accountId,
      title: title.trim(),
      completed: false,
      dueDate,
      sortOrder: goal.milestones.length,
      createdAt: now,
      updatedAt: now
    };

    this.goalRepo.addMilestone(milestone);
    return milestone;
  }

  toggleMilestone(accountId: string, goalId: string, milestoneId: string): Milestone {
    const goal = this.getGoalById(accountId, goalId);
    const milestone = goal.milestones.find((m) => m.id === milestoneId);
    if (!milestone) throw new NotFoundError(`Milestone ${milestoneId} not found`);

    const now = new Date().toISOString();
    const updated: Milestone = {
      ...milestone,
      completed: !milestone.completed,
      completedAt: !milestone.completed ? now : undefined,
      updatedAt: now
    };

    this.goalRepo.updateMilestone(updated);

    // Auto-update goal status if all milestones complete
    const remaining = goal.milestones.filter((m) => m.id !== milestoneId && !m.completed);
    if (updated.completed && remaining.length === 0 && goal.status === 'active') {
      this.updateGoal(accountId, goalId, { status: 'completed' });
    }

    return updated;
  }
}
