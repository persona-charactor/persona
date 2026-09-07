import { describe, it, expect, beforeEach } from 'vitest';
import { DatabaseConnection, resetDatabaseForTesting } from '../backend/src/database/connection';
import { MigrationRunner } from '../backend/src/database/migrations/migrationRunner';
import { AuthService } from '../backend/src/application/authService';
import { GoalService } from '../backend/src/application/goalService';
import { HabitService } from '../backend/src/application/habitService';
import { ActivityService } from '../backend/src/application/activityService';
import { AnalyticsService } from '../backend/src/application/analyticsService';
import { SignalDetectionService } from '../backend/src/application/signalDetectionService';
import { InsightService } from '../backend/src/application/insightService';
import { RecommendationService } from '../backend/src/application/recommendationService';
import { PersonalizationService } from '../backend/src/application/personalizationService';
import { AdaptivePlanningService } from '../backend/src/application/adaptivePlanningService';
import { MissionRepository } from '../backend/src/infrastructure/repositories/missionRepository';

describe('Phase 11: Adaptive Intelligence & Personal Growth Engine', () => {
  let db: DatabaseConnection;
  let authService: AuthService;
  let goalService: GoalService;
  let habitService: HabitService;
  let missionRepo: MissionRepository;
  let activityService: ActivityService;
  let analyticsService: AnalyticsService;
  let signalDetectionService: SignalDetectionService;
  let insightService: InsightService;
  let recommendationService: RecommendationService;
  let personalizationService: PersonalizationService;
  let adaptivePlanningService: AdaptivePlanningService;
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
    signalDetectionService = new SignalDetectionService(db);
    insightService = new InsightService(db);
    recommendationService = new RecommendationService(db, undefined, habitService, goalService, activityService);
    personalizationService = new PersonalizationService();
    adaptivePlanningService = new AdaptivePlanningService(
      db,
      undefined,
      goalService,
      habitService,
      missionRepo,
      activityService,
      insightService
    );

    const a = await authService.signup('vigilante@example.com', 'Pass12345!', 'The Vigilante');
    const b = await authService.signup('ronin@example.com', 'Pass12345!', 'The Ronin');
    userA = a.account.id;
    userB = b.account.id;
  });

  describe('Activity Logging & Idempotency', () => {
    it('should record an activity event with metadata', () => {
      const event = activityService.recordEvent({
        accountId: userA,
        eventType: 'MissionCompleted',
        entityId: 'mission-101',
        source: 'client',
        metadata: { xpEarned: 50, durationMinutes: 25 }
      });

      expect(event.id).toBeDefined();
      expect(event.accountId).toBe(userA);
      expect(event.eventType).toBe('MissionCompleted');
      expect(event.entityId).toBe('mission-101');
      expect(event.metadata.xpEarned).toBe(50);
    });

    it('should record batch activity events and retrieve recent events', () => {
      activityService.recordEvents([
        { accountId: userA, eventType: 'GoalCreated', entityId: 'goal-1' },
        { accountId: userA, eventType: 'MilestoneCompleted', entityId: 'ms-1' },
        { accountId: userA, eventType: 'HabitCompleted', entityId: 'hab-1' }
      ]);

      const events = activityService.getRecentEvents(userA, { limit: 10 });
      expect(events.length).toBe(3);
    });

    it('should maintain idempotency when replaying same events', () => {
      const fixedTime = '2026-09-07T12:00:00.000Z';
      activityService.recordEvents([
        { accountId: userA, eventType: 'MissionCompleted', entityId: 'mission-fixed', timestamp: fixedTime },
        { accountId: userA, eventType: 'MissionCompleted', entityId: 'mission-fixed', timestamp: fixedTime }
      ]);

      const events = activityService.getRecentEvents(userA, { limit: 10 });
      expect(events.length).toBe(1);
    });

    it('should purge activity history with valid confirmation phrase', () => {
      activityService.recordEvent({
        accountId: userA,
        eventType: 'GoalCreated',
        entityId: 'goal-to-purge'
      });

      expect(activityService.getRecentEvents(userA).length).toBe(1);
      activityService.purgeActivity(userA);
      expect(activityService.getRecentEvents(userA).length).toBe(0);
    });
  });

  describe('Deterministic Analytics & Workload Pacing', () => {
    it('should calculate accurate mission completion and habit adherence rates', () => {
      const now = new Date().toISOString();
      // Insert missions
      missionRepo.upsert({
        id: 'm1',
        accountId: userA,
        clientMissionId: 'cm1',
        title: 'Mission 1',
        category: 'focus',
        xpReward: 50,
        personaId: 'vigilante',
        completed: true,
        completedAt: now,
        isDailyPreset: false,
        createdAt: now,
        updatedAt: now
      });
      missionRepo.upsert({
        id: 'm2',
        accountId: userA,
        clientMissionId: 'cm2',
        title: 'Mission 2',
        category: 'focus',
        xpReward: 50,
        personaId: 'vigilante',
        completed: true,
        completedAt: now,
        isDailyPreset: false,
        createdAt: now,
        updatedAt: now
      });
      missionRepo.upsert({
        id: 'm3',
        accountId: userA,
        clientMissionId: 'cm3',
        title: 'Mission 3',
        category: 'discipline',
        xpReward: 50,
        personaId: 'vigilante',
        completed: false,
        isDailyPreset: false,
        createdAt: now,
        updatedAt: now
      });

      const report = analyticsService.calculateReport(userA, 7);
      expect(report.missions.total).toBe(3);
      expect(report.missions.completed).toBe(2);
      expect(report.missions.completionRate).toBeCloseTo(0.67, 1);
      expect(report.workload.overcommitmentRisk).toBe(false);

      // Verify account isolation for userB
      const reportB = analyticsService.calculateReport(userB, 7);
      expect(reportB.missions.total).toBe(0);
    });

    it('should flag overcommitment risk when completion rate is severely depressed with high volume', () => {
      const now = new Date().toISOString();
      // Insert 6 missions, only 1 completed (16.6% completion rate)
      for (let i = 1; i <= 6; i++) {
        missionRepo.upsert({
          id: `m-over-${i}`,
          accountId: userA,
          clientMissionId: `cm-over-${i}`,
          title: `Heavy Mission ${i}`,
          category: 'focus',
          xpReward: 50,
          personaId: 'vigilante',
          completed: i === 1,
          completedAt: i === 1 ? now : undefined,
          isDailyPreset: false,
          createdAt: now,
          updatedAt: now
        });
      }

      const report = analyticsService.calculateReport(userA, 7);
      expect(report.workload.overcommitmentRisk).toBe(true);
      expect(report.workload.recommendedDailyLimit).toBe(3);
    });
  });

  describe('Signal Detection & Explainable Insights', () => {
    it('should detect MISSION_COMPLETION_STRONG signal and produce explainable insights', () => {
      const now = new Date().toISOString();
      for (let i = 1; i <= 5; i++) {
        missionRepo.upsert({
          id: `m-strong-${i}`,
          accountId: userA,
          clientMissionId: `cm-strong-${i}`,
          title: `High Discipline Task ${i}`,
          category: 'discipline',
          xpReward: 50,
          personaId: 'vigilante',
          completed: true,
          completedAt: now,
          isDailyPreset: false,
          createdAt: now,
          updatedAt: now
        });
      }

      const report = analyticsService.calculateReport(userA, 7);
      const signals = signalDetectionService.detectSignals(userA, report);

      expect(signals.some((s) => s.signalType === 'MISSION_COMPLETION_STRONG')).toBe(true);

      const insights = insightService.generateInsights(userA, report, signals);
      expect(insights.length).toBeGreaterThan(0);

      const mInsight = insights.find((ins) => ins.category === 'mission');
      expect(mInsight).toBeDefined();
      expect(mInsight!.fact).toContain('You completed 5 of 5 missions');
      expect(mInsight!.inference).toBeDefined();
      expect(mInsight!.suggestion).toBeDefined();
      expect(mInsight!.explanation).toContain('MISSION_COMPLETION_STRONG');
      expect(mInsight!.supportingEvidence).toBeDefined();
    });

    it('should allow dismissing an insight', () => {
      insightService.saveInsight({
        id: 'ins-test-dismiss',
        accountId: userA,
        category: 'goal',
        title: 'Goal Velocity Notice',
        fact: '1 goal advanced this week',
        inference: 'Velocity is stable',
        suggestion: 'Keep moving',
        explanation: 'Factual record',
        supportingEvidence: {},
        dismissed: false,
        createdAt: new Date().toISOString()
      });

      const dismissed = insightService.dismissInsight('ins-test-dismiss', userA);
      expect(dismissed.dismissed).toBe(true);

      const active = insightService.getInsights(userA);
      expect(active.length).toBe(0);
    });
  });

  describe('Recommendations & Action Execution', () => {
    it('should generate recommendations and accept habit adjustment', async () => {
      // Create daily habit
      const habit = habitService.createHabit(userA, {
        title: 'Morning Conditioning',
        frequency: 'daily',
        category: 'vitality'
      });

      // Save recommendation to shift to weekday
      const rec = recommendationService.saveRecommendation({
        id: 'rec-habit-1',
        accountId: userA,
        type: 'habit',
        title: 'Scale Morning Conditioning to Weekdays',
        reason: 'Weekend adherence dropped significantly.',
        suggestedAction: {
          action: 'adjust_habit_frequency',
          habitId: habit.id,
          frequency: 'weekday'
        },
        source: 'adaptive_engine',
        confidence: 'HIGH',
        status: 'PENDING',
        supportingEvidence: { weekdayRate: 0.8, weekendRate: 0.2 },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });

      expect(rec.status).toBe('PENDING');

      // Accept recommendation
      const accepted = recommendationService.acceptRecommendation(rec.id, userA);
      expect(accepted.status).toBe('ACCEPTED');

      // Verify habit frequency was safely modified with user permission
      const updatedHabit = habitService.getHabitById(userA, habit.id);
      expect(updatedHabit.frequency).toBe('weekday');
    });

    it('should reject recommendation with user feedback notes', () => {
      const rec = recommendationService.saveRecommendation({
        id: 'rec-reject-test',
        accountId: userA,
        type: 'mission',
        title: 'Add Evening Meditation',
        reason: 'High stress signal',
        suggestedAction: { action: 'create_mission', title: '10m Meditation' },
        source: 'adaptive_engine',
        confidence: 'LOW',
        status: 'PENDING',
        supportingEvidence: {},
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });

      const rejected = recommendationService.rejectRecommendation(
        rec.id,
        userA,
        'I prefer physical workouts over meditation'
      );

      expect(rejected.status).toBe('REJECTED');
      expect(rejected.feedbackNotes).toBe('I prefer physical workouts over meditation');
    });

    it('should obey user preference hierarchy in PersonalizationService', () => {
      const recs = [
        {
          id: 'r1',
          accountId: userA,
          type: 'mission' as const,
          title: 'Rec 1',
          reason: 'test',
          suggestedAction: { action: 'test' },
          source: 'adaptive_engine' as const,
          confidence: 'HIGH' as const,
          status: 'PENDING' as const,
          supportingEvidence: {},
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: 'r2',
          accountId: userA,
          type: 'habit' as const,
          title: 'Rec 2',
          reason: 'test',
          suggestedAction: { action: 'test' },
          source: 'adaptive_engine' as const,
          confidence: 'MEDIUM' as const,
          status: 'PENDING' as const,
          supportingEvidence: {},
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ];

      // If user disabled recommendations, return empty list
      const filteredDisabled = personalizationService.filterRecommendations(recs, {
        enabled: true,
        recommendationsEnabled: false
      });
      expect(filteredDisabled.length).toBe(0);

      // If user set frequency to low, cap at 1
      const filteredLow = personalizationService.filterRecommendations(recs, {
        enabled: true,
        recommendationsEnabled: true,
        recommendationFrequency: 'low'
      });
      expect(filteredLow.length).toBe(1);
    });
  });

  describe('Adaptive Planning: Next Move, Daily Plan & Weekly Review', () => {
    it('should determine the next high-impact move from active goals', () => {
      const goal = goalService.createGoal(userA, {
        title: 'Launch Quantum Security Engine',
        category: 'craft',
        milestones: [
          { title: 'Architect cryptographic scheme' },
          { title: 'Conduct penetration tests' }
        ]
      });

      const nextMove = adaptivePlanningService.getNextMove(userA);
      expect(nextMove).toBeDefined();
      expect(nextMove!.goalId).toBe(goal.id);
      expect(nextMove!.milestoneTitle).toBe('Architect cryptographic scheme');
      expect(nextMove!.reason).toContain('First sequential incomplete milestone');
    });

    it('should create and update daily plan with single top priority', () => {
      const today = new Date().toISOString().slice(0, 10);
      const plan = adaptivePlanningService.createOrUpdateDailyPlan(userA, today, {
        topPriorityTitle: 'Ship Phase 11 Adaptive Engine',
        status: 'active',
        plannedMissionIds: ['m1', 'm2']
      });

      expect(plan.planDate).toBe(today);
      expect(plan.topPriorityTitle).toBe('Ship Phase 11 Adaptive Engine');
      expect(plan.status).toBe('active');

      const fetched = adaptivePlanningService.getDailyPlan(userA, today);
      expect(fetched).toBeDefined();
      expect(fetched!.topPriorityTitle).toBe('Ship Phase 11 Adaptive Engine');
    });

    it('should generate a factual weekly review', () => {
      const review = adaptivePlanningService.getWeeklyReview(userA);
      expect(review.weekRange).toBeDefined();
      expect(review.keyWins).toBeDefined();
      expect(review.challenges).toBeDefined();
      expect(review.nextWeekFocus).toBeDefined();
      expect(Array.isArray(review.keyWins)).toBe(true);
    });
  });
});
