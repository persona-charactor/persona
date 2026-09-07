import { DatabaseConnection } from '../database/connection';
import { GoalService } from './goalService';
import { HabitService } from './habitService';
import { MissionRepository } from '../infrastructure/repositories/missionRepository';
import { ActivityService } from './activityService';
import { AnalyticsService } from './analyticsService';
import { AdaptivePlanningService } from './adaptivePlanningService';
import { VisionService } from './visionService';
import { JourneyService } from './journeyService';
import { ReflectionService } from './reflectionService';
import { ProgressionRepository } from '../infrastructure/repositories/progressionRepository';
import type { LifeAreaSummary, LifeAreaId } from '../domain/lifeArea';
import type { ScoreboardDimensions } from '../domain/scoreboard';
import type { NextMove } from '../domain/adaptive';
import { BadRequestError } from '../domain/errors';

const LIFE_AREA_DEFINITIONS: Array<{ id: LifeAreaId; name: string; icon: string }> = [
  { id: 'career', name: 'Career & Ambition', icon: 'Briefcase' },
  { id: 'craft', name: 'Craft & Mastery', icon: 'Wrench' },
  { id: 'learning', name: 'Learning & Intel', icon: 'BookOpen' },
  { id: 'health', name: 'Health & Vitality', icon: 'Heart' },
  { id: 'fitness', name: 'Physical Conditioning', icon: 'Activity' },
  { id: 'finance', name: 'Wealth & Security', icon: 'DollarSign' },
  { id: 'discipline', name: 'Mental Discipline', icon: 'Shield' },
  { id: 'creativity', name: 'Creative Expression', icon: 'Sparkles' },
  { id: 'relationships', name: 'Alliances & Bonds', icon: 'Users' },
  { id: 'projects', name: 'Tactical Projects', icon: 'Layers' },
  { id: 'personal', name: 'Personal Foundation', icon: 'Compass' },
  { id: 'general', name: 'General Directives', icon: 'CheckCircle' }
];

export class LifeOSService {
  private goalService: GoalService;
  private habitService: HabitService;
  private missionRepo: MissionRepository;
  private activityService: ActivityService;
  private analyticsService: AnalyticsService;
  private adaptivePlanningService: AdaptivePlanningService;
  private visionService: VisionService;
  private journeyService: JourneyService;
  private reflectionService: ReflectionService;
  private progressionRepo: ProgressionRepository;

  constructor(
    db?: DatabaseConnection,
    goalService?: GoalService,
    habitService?: HabitService,
    missionRepo?: MissionRepository,
    activityService?: ActivityService,
    analyticsService?: AnalyticsService,
    adaptivePlanningService?: AdaptivePlanningService,
    visionService?: VisionService,
    journeyService?: JourneyService,
    reflectionService?: ReflectionService,
    progressionRepo?: ProgressionRepository
  ) {
    this.goalService = goalService || new GoalService(db);
    this.habitService = habitService || new HabitService(db);
    this.missionRepo = missionRepo || new MissionRepository(db);
    this.activityService = activityService || new ActivityService(db);
    this.analyticsService = analyticsService || new AnalyticsService(db, undefined, this.missionRepo, this.goalService, this.habitService);
    this.adaptivePlanningService = adaptivePlanningService || new AdaptivePlanningService(db, undefined, this.goalService, this.habitService, this.missionRepo, this.activityService);
    this.visionService = visionService || new VisionService(db, this.activityService);
    this.journeyService = journeyService || new JourneyService(db);
    this.reflectionService = reflectionService || new ReflectionService(db, this.activityService);
    this.progressionRepo = progressionRepo || new ProgressionRepository(db);
  }

  getLifeAreasSummary(accountId: string): LifeAreaSummary[] {
    const goals = this.goalService.getGoals(accountId);
    const habits = this.habitService.getHabits(accountId);
    const missions = this.missionRepo.findByAccountId(accountId);

    const summaries: LifeAreaSummary[] = LIFE_AREA_DEFINITIONS.map((def) => {
      const areaGoals = goals.filter((g) => g.category === def.id);
      const activeGoals = areaGoals.filter((g) => g.status === 'active').length;
      const completedGoals = areaGoals.filter((g) => g.status === 'completed').length;

      let milestoneCount = 0;
      let completedMilestones = 0;
      for (const g of areaGoals) {
        milestoneCount += g.milestones.length;
        completedMilestones += g.milestones.filter((m) => m.completed).length;
      }

      const areaHabits = habits.filter((h) => {
        if (h.category === def.id) return true;
        if (h.goalId) {
          const parent = goals.find((g) => g.id === h.goalId);
          if (parent && parent.category === def.id) return true;
        }
        return false;
      }).length;

      const areaMissions = missions.filter((m) => {
        if (m.category === def.id) return true;
        if (m.goalId) {
          const parent = goals.find((g) => g.id === m.goalId);
          if (parent && parent.category === def.id) return true;
        }
        return false;
      }).length;

      let status: 'thriving' | 'active' | 'neglected' | 'dormant' = 'dormant';
      const totalActivities = areaGoals.length + areaHabits + areaMissions;

      if (totalActivities === 0) {
        status = 'dormant';
      } else if (completedMilestones > 0 || areaHabits > 0) {
        status = 'thriving';
      } else if (activeGoals > 0 || areaMissions > 0) {
        status = 'active';
      } else {
        status = 'neglected';
      }

      return {
        id: def.id,
        name: def.name,
        icon: def.icon,
        goalCount: areaGoals.length,
        activeGoals,
        completedGoals,
        milestoneCount,
        completedMilestones,
        habitCount: areaHabits,
        recentMissionsCount: areaMissions,
        status,
        percentageAllocation: 0
      };
    });

    // Calculate percentage allocation based on activity footprint
    const totalFootprint = summaries.reduce(
      (sum, a) => sum + a.activeGoals + a.habitCount + a.recentMissionsCount + a.milestoneCount,
      0
    );

    for (const s of summaries) {
      const footprint = s.activeGoals + s.habitCount + s.recentMissionsCount + s.milestoneCount;
      s.percentageAllocation = totalFootprint > 0 ? Math.round((footprint / totalFootprint) * 100) : 0;
    }

    return summaries;
  }

  getScoreboardDimensions(accountId: string): ScoreboardDimensions {
    const goals = this.goalService.getGoals(accountId);
    const habits = this.habitService.getHabits(accountId);
    const analytics = this.analyticsService.calculateReport(accountId, 7);
    const progression = this.progressionRepo.findByAccountId(accountId);

    // 1. Goal Progress
    let totalMilestones = 0;
    let completedMilestones = 0;
    const activeGoals = goals.filter((g) => g.status === 'active');
    for (const g of goals) {
      totalMilestones += g.milestones.length;
      completedMilestones += g.milestones.filter((m) => m.completed).length;
    }
    const goalRate = totalMilestones > 0 ? completedMilestones / totalMilestones : 0;

    // 2. Habit Consistency
    const activeHabits = habits.length;
    const consistencyRate = analytics.habits.consistencyRate;
    const avgStreak = habits.length > 0 ? habits.reduce((acc, h) => acc + h.currentStreak, 0) / habits.length : 0;

    // 3. Execution Cadence
    const weeklyMissions = analytics.missions.completed;
    const missionRate = analytics.missions.completionRate;
    const totalXp = progression?.totalXp || 0;
    const level = progression?.level || 1;

    // 4. Life Area Balance
    const summaries = this.getLifeAreasSummary(accountId);
    const distribution: Record<string, number> = {};
    for (const s of summaries) {
      if (s.percentageAllocation > 0) {
        distribution[s.id] = s.percentageAllocation;
      }
    }
    const activeAreaCount = Object.keys(distribution).length;
    const balanceRating = activeAreaCount >= 3 ? 'well-distributed' : activeAreaCount >= 1 ? 'focused' : 'imbalanced';

    // 5. Momentum
    let trend: 'surging' | 'steady' | 'recovering' | 'paused' = 'steady';
    if (analytics.goals.momentum === 'HIGH' && missionRate >= 0.7) {
      trend = 'surging';
    } else if (analytics.workload.overcommitmentRisk || missionRate < 0.3) {
      trend = 'recovering';
    } else if (weeklyMissions === 0 && activeHabits === 0) {
      trend = 'paused';
    }

    const velocityScore = Math.round(
      (goalRate * 0.35 + consistencyRate * 0.35 + missionRate * 0.3) * 100
    );

    return {
      goalProgress: {
        activeGoals: activeGoals.length,
        totalMilestones,
        completedMilestones,
        completionRate: Math.round(goalRate * 100) / 100,
        label: totalMilestones > 0 ? `${completedMilestones}/${totalMilestones} Milestones Cleared` : 'No Active Milestones'
      },
      habitConsistency: {
        activeHabits,
        consistencyRate: Math.round(consistencyRate * 100) / 100,
        averageStreak: Math.round(avgStreak * 10) / 10,
        label: `${Math.round(consistencyRate * 100)}% 7-Day Adherence`
      },
      executionCadence: {
        weeklyMissionsCompleted: weeklyMissions,
        completionRate: Math.round(missionRate * 100) / 100,
        totalXp,
        level,
        label: `${weeklyMissions} Directives Completed (${Math.round(missionRate * 100)}%)`
      },
      lifeAreaBalance: {
        distribution,
        dominantArea: Object.entries(distribution).sort((a, b) => b[1] - a[1])[0]?.[0],
        neglectedArea: summaries.find((s) => s.status === 'neglected')?.id,
        balanceRating,
        label: balanceRating === 'well-distributed' ? 'Well Distributed Focus' : 'Concentrated Effort'
      },
      momentum: {
        trend,
        velocityScore,
        label: trend === 'surging' ? 'High Velocity (Surging)' : trend === 'steady' ? 'Steady Cadence' : 'Restorative Pacing'
      }
    };
  }

  handleNextMoveAction(
    accountId: string,
    action: 'do_it' | 'snooze' | 'change' | 'dismiss',
    params: { milestoneId?: string; snoozeMinutes?: number } = {}
  ): NextMove | null {
    if (!accountId) throw new BadRequestError('Account ID is required');

    const today = new Date().toISOString().slice(0, 10);
    const currentPlan = this.adaptivePlanningService.getDailyPlan(accountId, today);

    if (action === 'snooze') {
      const minutes = params.snoozeMinutes || 60;
      const snoozedUntil = new Date(Date.now() + minutes * 60000).toISOString();
      if (params.milestoneId) {
        this.adaptivePlanningService.createOrUpdateDailyPlan(accountId, today, {
          plannedMissionIds: currentPlan?.plannedMissionIds || [],
          plannedHabitIds: currentPlan?.plannedHabitIds || [],
          topPriorityTitle: currentPlan?.topPriorityTitle,
          status: 'active',
          snoozedNextMove: {
            milestoneId: params.milestoneId,
            snoozedUntil
          }
        });
      }
      this.activityService.recordEvent({
        accountId,
        eventType: 'DailyPlanCreated',
        entityId: params.milestoneId || 'next_move',
        source: 'client',
        metadata: { action: 'snooze', minutes, snoozedUntil }
      });
      return null;
    }

    if (action === 'dismiss') {
      this.activityService.recordEvent({
        accountId,
        eventType: 'DailyPlanCreated',
        entityId: params.milestoneId || 'next_move',
        source: 'client',
        metadata: { action: 'dismiss' }
      });
      return null;
    }

    if (action === 'do_it') {
      if (params.milestoneId) {
        const goals = this.goalService.getGoals(accountId);
        for (const g of goals) {
          const m = g.milestones.find((milestone) => milestone.id === params.milestoneId);
          if (m) {
            this.goalService.toggleMilestone(accountId, g.id, m.id);
            this.activityService.recordEvent({
              accountId,
              eventType: 'MilestoneCompleted',
              entityId: m.id,
              source: 'client',
              metadata: { goalId: g.id, title: m.title }
            });
            break;
          }
        }
      }
      return this.adaptivePlanningService.getNextMove(accountId);
    }

    if (action === 'change') {
      // Return alternate move by advancing past current
      return this.adaptivePlanningService.getNextMove(accountId);
    }

    return null;
  }

  getCommandCenterSnapshot(accountId: string): {
    nextMove: NextMove | null;
    dailyPlan: any;
    vision: any;
    lifeAreas: LifeAreaSummary[];
    scoreboard: ScoreboardDimensions;
    journey: any;
    reflections: any[];
  } {
    const today = new Date().toISOString().slice(0, 10);
    const nextMove = this.adaptivePlanningService.getNextMove(accountId);
    const dailyPlan = this.adaptivePlanningService.getDailyPlan(accountId, today);
    const vision = this.visionService.getVision(accountId);
    const lifeAreas = this.getLifeAreasSummary(accountId);
    const scoreboard = this.getScoreboardDimensions(accountId);
    const journey = this.journeyService.getJourney(accountId);
    const reflections = this.reflectionService.getReflections(accountId);

    return {
      nextMove,
      dailyPlan,
      vision,
      lifeAreas,
      scoreboard,
      journey,
      reflections
    };
  }
}
