import { describe, it, expect, beforeEach } from 'vitest';
import { DatabaseConnection, resetDatabaseForTesting } from '../backend/src/database/connection';
import { MigrationRunner } from '../backend/src/database/migrations/migrationRunner';
import { GoalService } from '../backend/src/application/goalService';
import { HabitService } from '../backend/src/application/habitService';
import { AuthService } from '../backend/src/application/authService';
import { BadRequestError, NotFoundError } from '../backend/src/domain/errors';

describe('Goals and Habits Subsystem (Phase 10 Foundation)', () => {
  let db: DatabaseConnection;
  let authService: AuthService;
  let goalService: GoalService;
  let habitService: HabitService;
  let userA: string;
  let userB: string;

  beforeEach(async () => {
    db = resetDatabaseForTesting();
    const runner = new MigrationRunner(db);
    runner.runMigrations();

    authService = new AuthService(db);
    goalService = new GoalService(db);
    habitService = new HabitService(db);

    const a = await authService.signup('user_a@example.com', 'Pass12345!', 'Operative Alpha');
    const b = await authService.signup('user_b@example.com', 'Pass12345!', 'Operative Bravo');
    userA = a.account.id;
    userB = b.account.id;
  });

  describe('Goal Management', () => {
    it('should create a goal with structured milestones', () => {
      const goal = goalService.createGoal(userA, {
        title: 'Master Rust Systems Programming',
        description: 'Deep dive into memory safety and async runtime',
        category: 'craft',
        targetDate: '2026-12-31',
        milestones: [
          { title: 'Read Rust Book chapters 1-10' },
          { title: 'Build CLI parser with clap' },
          { title: 'Implement concurrent worker pool' }
        ]
      });

      expect(goal.id).toBeDefined();
      expect(goal.accountId).toBe(userA);
      expect(goal.title).toBe('Master Rust Systems Programming');
      expect(goal.milestones.length).toBe(3);
      expect(goal.milestones[0]?.completed).toBe(false);
      expect(goal.status).toBe('active');
    });

    it('should reject goals with empty titles', () => {
      expect(() => {
        goalService.createGoal(userA, { title: '   ' });
      }).toThrow(BadRequestError);
    });

    it('should fetch goal by id and list goals for specific account', () => {
      const g1 = goalService.createGoal(userA, { title: 'Goal 1' });
      goalService.createGoal(userA, { title: 'Goal 2' });
      goalService.createGoal(userB, { title: 'User B Secret Goal' });

      const fetched = goalService.getGoalById(userA, g1.id);
      expect(fetched.title).toBe('Goal 1');

      const userAGoals = goalService.getGoals(userA);
      expect(userAGoals.length).toBe(2);

      const userBGoals = goalService.getGoals(userB);
      expect(userBGoals.length).toBe(1);
      expect(userBGoals[0]?.title).toBe('User B Secret Goal');
    });

    it('should enforce account isolation when accessing goals', () => {
      const g1 = goalService.createGoal(userA, { title: 'User A Goal' });
      expect(() => {
        goalService.getGoalById(userB, g1.id);
      }).toThrow(NotFoundError);
    });

    it('should toggle milestone completion and track progress', () => {
      const goal = goalService.createGoal(userA, {
        title: 'Launch SaaS',
        milestones: [{ title: 'MVP Wireframes' }, { title: 'Auth Setup' }]
      });

      const mId = goal.milestones[0]?.id as string;
      const toggled = goalService.toggleMilestone(userA, goal.id, mId);
      expect(toggled.completed).toBe(true);

      // Toggle back
      const reverted = goalService.toggleMilestone(userA, goal.id, mId);
      expect(reverted.completed).toBe(false);
    });

    it('should add a new milestone to an existing goal', () => {
      const goal = goalService.createGoal(userA, { title: 'Marathon Training' });
      expect(goal.milestones.length).toBe(0);

      const added = goalService.addMilestone(userA, goal.id, 'Run 10km without stopping');
      expect(added.title).toBe('Run 10km without stopping');

      const refreshed = goalService.getGoalById(userA, goal.id);
      expect(refreshed.milestones.length).toBe(1);
      expect(refreshed.milestones[0]?.title).toBe('Run 10km without stopping');
    });

    it('should delete goal with all child milestones', () => {
      const goal = goalService.createGoal(userA, {
        title: 'Temporary Goal',
        milestones: [{ title: 'M1' }, { title: 'M2' }]
      });

      expect(goalService.getGoals(userA).length).toBe(1);
      goalService.deleteGoal(userA, goal.id);
      expect(goalService.getGoals(userA).length).toBe(0);
    });
  });

  describe('Habit Management & Streaks', () => {
    it('should create daily habits and default streaks to 0', () => {
      const habit = habitService.createHabit(userA, {
        title: 'Morning Meditation 15m',
        frequency: 'daily',
        category: 'mind'
      });

      expect(habit.id).toBeDefined();
      expect(habit.title).toBe('Morning Meditation 15m');
      expect(habit.currentStreak).toBe(0);
      expect(habit.bestStreak).toBe(0);
      expect(habit.completedToday).toBe(false);
    });

    it('should reject habits without titles', () => {
      expect(() => {
        habitService.createHabit(userA, { title: '' });
      }).toThrow(BadRequestError);
    });

    it('should complete habit and increment streak', () => {
      const habit = habitService.createHabit(userA, {
        title: 'Read 20 pages'
      });

      const completed = habitService.completeHabit(userA, habit.id);
      expect(completed.currentStreak).toBe(1);
      expect(completed.bestStreak).toBe(1);
      expect(completed.completedToday).toBe(true);

      // Verify completion log entry was persisted
      const history = habitService.getHabitHistory(userA);
      expect(history.length).toBe(1);
      expect(history[0]?.habitId).toBe(habit.id);

      // Completing again today is idempotent
      const reCompleted = habitService.completeHabit(userA, habit.id);
      expect(reCompleted.currentStreak).toBe(1);
    });

    it('should update and delete habits with account scoping', () => {
      const h1 = habitService.createHabit(userA, { title: 'Habit to update' });
      const updated = habitService.updateHabit(userA, h1.id, { title: 'Updated Title' });
      expect(updated.title).toBe('Updated Title');

      // User B cannot update or delete User A habit
      expect(() => {
        habitService.updateHabit(userB, h1.id, { title: 'Hack' });
      }).toThrow(NotFoundError);

      expect(() => {
        habitService.deleteHabit(userB, h1.id);
      }).toThrow(NotFoundError);

      habitService.deleteHabit(userA, h1.id);
      expect(habitService.getHabits(userA).length).toBe(0);
    });
  });
});
