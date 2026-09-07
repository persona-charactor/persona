import { describe, it, expect, beforeEach } from 'vitest';
import { DatabaseConnection, resetDatabaseForTesting } from '../backend/src/database/connection';
import { MigrationRunner } from '../backend/src/database/migrations/migrationRunner';
import { AuthService } from '../backend/src/application/authService';
import { GoalService } from '../backend/src/application/goalService';
import { HabitService } from '../backend/src/application/habitService';
import { MissionRepository } from '../backend/src/infrastructure/repositories/missionRepository';
import { ActivityService } from '../backend/src/application/activityService';
import { AnalyticsService } from '../backend/src/application/analyticsService';
import { AdaptivePlanningService } from '../backend/src/application/adaptivePlanningService';
import { VisionService } from '../backend/src/application/visionService';
import { ReflectionService } from '../backend/src/application/reflectionService';
import { JourneyService } from '../backend/src/application/journeyService';
import { LifeOSService } from '../backend/src/application/lifeOSService';

describe('Phase 12: Personal Operating System & Life Command Center', () => {
  let db: DatabaseConnection;
  let authService: AuthService;
  let goalService: GoalService;
  let habitService: HabitService;
  let missionRepo: MissionRepository;
  let activityService: ActivityService;
  let analyticsService: AnalyticsService;
  let adaptivePlanningService: AdaptivePlanningService;
  let visionService: VisionService;
  let reflectionService: ReflectionService;
  let journeyService: JourneyService;
  let lifeOSService: LifeOSService;

  let userA: string;
  let userB: string;

  beforeEach(async () => {
    db = resetDatabaseForTesting();
    const runner = new MigrationRunner(db);
    runner.runMigrations();

    authService = new AuthService(db);
    goalService = new GoalService(db);
    habitService = new HabitService(db);
    missionRepo = new MissionRepository(db);
    activityService = new ActivityService(db);
    analyticsService = new AnalyticsService(db, undefined, missionRepo, goalService, habitService);
    adaptivePlanningService = new AdaptivePlanningService(
      db,
      undefined,
      goalService,
      habitService,
      missionRepo,
      activityService
    );
    visionService = new VisionService(db, activityService);
    reflectionService = new ReflectionService(db, activityService);
    journeyService = new JourneyService(db);
    lifeOSService = new LifeOSService(
      db,
      goalService,
      habitService,
      missionRepo,
      activityService,
      analyticsService,
      adaptivePlanningService,
      visionService,
      journeyService,
      reflectionService
    );

    const a = await authService.signup('vigilante@example.com', 'Pass12345!', 'The Vigilante');
    const b = await authService.signup('ronin@example.com', 'Pass12345!', 'The Ronin');
    userA = a.account.id;
    userB = b.account.id;
  });

  describe('Personal Vision & Principles Layer', () => {
    it('should save and retrieve personal vision with core principles and life areas', () => {
      const vision = visionService.saveVision(userA, {
        statement: 'Build resilient distributed systems and maintain tactical physical readiness.',
        principles: [
          'Deep work over shallow distraction',
          'Consistency beats intensity',
          'Discipline equals freedom'
        ],
        lifeAreas: ['career', 'learning', 'fitness'],
        timeHorizons: {
          nearTerm: 'Master cryptographic engine fundamentals',
          longTerm: 'Architect high-scale private infrastructure'
        }
      });

      expect(vision.id).toBeDefined();
      expect(vision.accountId).toBe(userA);
      expect(vision.principles.length).toBe(3);
      expect(vision.lifeAreas).toContain('career');

      const retrieved = visionService.getVision(userA);
      expect(retrieved).toBeDefined();
      expect(retrieved!.statement).toBe(vision.statement);
      expect(retrieved!.principles).toEqual(vision.principles);
    });

    it('should maintain user privacy and account isolation for vision', () => {
      visionService.saveVision(userA, {
        statement: 'Secret tactical vision',
        principles: ['Stealth']
      });

      const visionB = visionService.getVision(userB);
      expect(visionB).toBeNull();
    });
  });

  describe('Cross-Domain Relationship: Vision -> Goals -> Milestones -> Habits -> Missions', () => {
    it('should connect goals, milestones, habits, and missions coherently', () => {
      const now = new Date().toISOString();

      // 1. Create Goal under Career life area
      const goal = goalService.createGoal(userA, {
        title: 'Architect Distributed AI Mesh',
        category: 'career',
        milestones: [
          { title: 'Protocol Buffers Spec' },
          { title: 'Peer Gossip Network' }
        ]
      });

      expect(goal.category).toBe('career');
      expect(goal.milestones.length).toBe(2);

      // 2. Create Habit linked to Goal
      const habit = habitService.createHabit(userA, {
        title: '1 Hour Network Protocol Study',
        category: 'career',
        frequency: 'daily',
        goalId: goal.id
      });
      expect(habit.goalId).toBe(goal.id);

      // 3. Create Mission linked to Milestone
      missionRepo.upsert({
        id: 'm-mesh-1',
        accountId: userA,
        clientMissionId: 'cm-mesh-1',
        title: 'Draft Protocol Buffer Message Formats',
        category: 'focus',
        xpReward: 75,
        personaId: 'vigilante',
        completed: false,
        isDailyPreset: false,
        goalId: goal.id,
        milestoneId: goal.milestones[0]!.id,
        createdAt: now,
        updatedAt: now
      });

      const missions = missionRepo.findByAccountId(userA);
      expect(missions.length).toBe(1);
      expect(missions[0]!.goalId).toBe(goal.id);
      expect(missions[0]!.milestoneId).toBe(goal.milestones[0]!.id);
    });
  });

  describe('Central Next Move Lifecycle: Do It, Snooze, Change, Dismiss', () => {
    it('should resolve next move and support snoozing', () => {
      const goal = goalService.createGoal(userA, {
        title: 'Physical Conditioning Protocol',
        category: 'fitness',
        milestones: [
          { title: '10km Interval Sprint' },
          { title: 'Weighted Pull-Up Benchmark' }
        ]
      });

      const nextMove = adaptivePlanningService.getNextMove(userA);
      expect(nextMove).toBeDefined();
      expect(nextMove!.milestoneTitle).toBe('10km Interval Sprint');
      expect(nextMove!.category).toBe('fitness');

      // Snooze this milestone
      lifeOSService.handleNextMoveAction(userA, 'snooze', {
        milestoneId: goal.milestones[0]!.id,
        snoozeMinutes: 120
      });

      // Next move should now advance to the next unsnoozed milestone!
      const afterSnooze = adaptivePlanningService.getNextMove(userA);
      expect(afterSnooze).toBeDefined();
      expect(afterSnooze!.milestoneTitle).toBe('Weighted Pull-Up Benchmark');
    });

    it('should execute "do_it" action and toggle milestone completion', () => {
      const goal = goalService.createGoal(userA, {
        title: 'Security Auditing',
        category: 'craft',
        milestones: [
          { title: 'Patch OpenSSL Vulnerabilities' },
          { title: 'Deploy Hardware Key Enforcement' }
        ]
      });

      const nextMove = adaptivePlanningService.getNextMove(userA);
      expect(nextMove!.milestoneTitle).toBe('Patch OpenSSL Vulnerabilities');

      // Execute "do_it"
      const updatedMove = lifeOSService.handleNextMoveAction(userA, 'do_it', {
        milestoneId: goal.milestones[0]!.id
      });

      // Milestone 0 should be completed, and next move should be Milestone 1!
      expect(updatedMove).toBeDefined();
      expect(updatedMove!.milestoneTitle).toBe('Deploy Hardware Key Enforcement');

      const refreshedGoal = goalService.getGoalById(userA, goal.id);
      expect(refreshedGoal.milestones[0]!.completed).toBe(true);
    });
  });

  describe('Life Areas Summary & Multi-Dimensional Scoreboard', () => {
    it('should compute life area allocations and non-judgmental scoreboard dimensions', () => {
      const now = new Date().toISOString();

      // Setup goals across Career and Fitness
      const careerGoal = goalService.createGoal(userA, {
        title: 'System Design Mastery',
        category: 'career',
        milestones: [{ title: 'Cache Strategy' }, { title: 'Sharding' }]
      });

      goalService.createGoal(userA, {
        title: 'Strength Training',
        category: 'fitness',
        milestones: [{ title: 'Bench 100kg' }]
      });

      // Insert completed mission
      missionRepo.upsert({
        id: 'm-career-1',
        accountId: userA,
        clientMissionId: 'cm-c1',
        title: 'Study LSM Trees',
        category: 'craft',
        xpReward: 50,
        personaId: 'vigilante',
        completed: true,
        completedAt: now,
        isDailyPreset: false,
        goalId: careerGoal.id,
        createdAt: now,
        updatedAt: now
      });

      const lifeAreas = lifeOSService.getLifeAreasSummary(userA);
      expect(lifeAreas.length).toBe(12);

      const careerArea = lifeAreas.find((a) => a.id === 'career');
      expect(careerArea).toBeDefined();
      expect(careerArea!.goalCount).toBe(1);
      expect(careerArea!.recentMissionsCount).toBe(1);
      expect(careerArea!.percentageAllocation).toBeGreaterThan(0);

      const scoreboard = lifeOSService.getScoreboardDimensions(userA);
      expect(scoreboard.goalProgress).toBeDefined();
      expect(scoreboard.habitConsistency).toBeDefined();
      expect(scoreboard.executionCadence).toBeDefined();
      expect(scoreboard.lifeAreaBalance).toBeDefined();
      expect(scoreboard.momentum).toBeDefined();

      // Confirm there is NO single judgmental "Life Score = XX"
      expect((scoreboard as any).lifeScore).toBeUndefined();
      expect(typeof scoreboard.goalProgress.completionRate).toBe('number');
      expect(scoreboard.executionCadence.weeklyMissionsCompleted).toBe(1);
    });
  });

  describe('Journey Timeline & Reflections', () => {
    it('should generate meaningful journey highlights across timeframes', () => {
      const goal = goalService.createGoal(userA, {
        title: 'Launch Space Probe',
        category: 'projects',
        milestones: [{ title: 'Telemetry Check' }]
      });

      goalService.toggleMilestone(userA, goal.id, goal.milestones[0]!.id);

      const journey = journeyService.getJourney(userA);
      expect(journey.totalHighlights).toBeGreaterThanOrEqual(2);
      expect(journey.timeframes.length).toBeGreaterThanOrEqual(1);
      expect(journey.timeframes[0]!.items.some((i) => i.type === 'milestone_completed')).toBe(true);
    });

    it('should record and retrieve periodic reflections', () => {
      const reflection = reflectionService.saveReflection(userA, {
        period: 'weekly',
        periodKey: '2026-W36',
        wins: ['Completed distributed systems core', 'Hit all 5 daily workouts'],
        challenges: ['Struggled with late night focus'],
        learnings: ['Block calendar earlier in the afternoon'],
        nextFocus: ['Launch public beta test']
      });

      expect(reflection.id).toBeDefined();
      expect(reflection.periodKey).toBe('2026-W36');

      const list = reflectionService.getReflections(userA);
      expect(list.length).toBe(1);
      expect(list[0]!.wins).toContain('Completed distributed systems core');
    });

    it('should produce an aggregated Command Center snapshot in a single call', () => {
      const snapshot = lifeOSService.getCommandCenterSnapshot(userA);
      expect(snapshot).toHaveProperty('nextMove');
      expect(snapshot).toHaveProperty('dailyPlan');
      expect(snapshot).toHaveProperty('vision');
      expect(snapshot).toHaveProperty('lifeAreas');
      expect(snapshot).toHaveProperty('scoreboard');
      expect(snapshot).toHaveProperty('journey');
      expect(snapshot).toHaveProperty('reflections');
      expect(Array.isArray(snapshot.lifeAreas)).toBe(true);
    });
  });
});
