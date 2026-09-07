import { DatabaseConnection, getDatabase } from '../database/connection';
import { DailyPlanRepository } from '../infrastructure/repositories/dailyPlanRepository';
import { GoalService } from './goalService';
import { HabitService } from './habitService';
import { MissionRepository } from '../infrastructure/repositories/missionRepository';
import { ActivityService } from './activityService';
import { InsightService } from './insightService';
import type { DailyPlan, NextMove, WeeklyReview } from '../domain/adaptive';

export class AdaptivePlanningService {
  private dailyPlanRepo: DailyPlanRepository;
  private goalService: GoalService;
  private habitService: HabitService;
  private missionRepo: MissionRepository;
  private activityService: ActivityService;
  private insightService: InsightService;

  constructor(
    db?: DatabaseConnection,
    dailyPlanRepo?: DailyPlanRepository,
    goalService?: GoalService,
    habitService?: HabitService,
    missionRepo?: MissionRepository,
    activityService?: ActivityService,
    insightService?: InsightService
  ) {
    const connection = db || getDatabase();
    this.dailyPlanRepo = dailyPlanRepo || new DailyPlanRepository(connection);
    this.goalService = goalService || new GoalService(connection);
    this.habitService = habitService || new HabitService(connection);
    this.missionRepo = missionRepo || new MissionRepository(connection);
    this.activityService = activityService || new ActivityService(connection);
    this.insightService = insightService || new InsightService(connection);
  }

  getNextMove(accountId: string): NextMove | null {
    const today = new Date().toISOString().slice(0, 10);
    const dailyPlan = this.dailyPlanRepo.findByDate(accountId, today);
    const snoozedMilestoneId =
      dailyPlan?.snoozedNextMove && new Date(dailyPlan.snoozedNextMove.snoozedUntil) > new Date()
        ? dailyPlan.snoozedNextMove.milestoneId
        : null;

    const goals = this.goalService.getGoals(accountId);
    const activeGoals = goals.filter((g) => g.status === 'active');
    const missions = this.missionRepo.findByAccountId(accountId);

    if (activeGoals.length > 0) {
      // Pick first active goal with incomplete milestones that are not currently snoozed
      for (const goal of activeGoals) {
        const pendingMilestone = goal.milestones
          .filter((m) => !m.completed && m.id !== snoozedMilestoneId)
          .sort((a, b) => a.sortOrder - b.sortOrder)[0];

        if (pendingMilestone) {
          const linkedMission = missions.find(
            (m) => m.milestoneId === pendingMilestone.id && !m.completed
          );

          return {
            goalId: goal.id,
            goalTitle: goal.title,
            milestoneId: pendingMilestone.id,
            milestoneTitle: pendingMilestone.title,
            reason: `First sequential incomplete milestone for goal "${goal.title}".`,
            estimatedEffort: '25-45m',
            category: goal.category,
            status: 'active',
            missionId: linkedMission?.id,
            missionTitle: linkedMission?.title
          };
        }
      }
    }

    // Fallback: If no goal milestones, pick highest XP incomplete mission
    const incompleteMissions = missions.filter((m) => !m.completed);
    if (incompleteMissions.length > 0) {
      const topMission = incompleteMissions.sort((a, b) => b.xpReward - a.xpReward)[0];
      if (topMission) {
        return {
          goalId: topMission.goalId || 'ad-hoc',
          goalTitle: 'Daily Directives',
          milestoneId: topMission.id,
          milestoneTitle: topMission.title,
          reason: 'High-yield tactical directive ready for immediate execution.',
          estimatedEffort: '15-30m',
          category: topMission.category,
          status: 'active',
          missionId: topMission.id,
          missionTitle: topMission.title
        };
      }
    }

    return null;
  }

  getDailyPlan(accountId: string, planDate: string): DailyPlan | null {
    return this.dailyPlanRepo.findByDate(accountId, planDate);
  }

  createOrUpdateDailyPlan(
    accountId: string,
    planDate: string,
    input: {
      topPriorityTitle?: string;
      plannedMissionIds?: string[];
      plannedHabitIds?: string[];
      status?: 'active' | 'completed' | 'abandoned';
      reflectionNotes?: string;
      snoozedNextMove?: { milestoneId: string; snoozedUntil: string } | null;
    }
  ): DailyPlan {
    const existing = this.dailyPlanRepo.findByDate(accountId, planDate);
    const now = new Date().toISOString();

    const plan: DailyPlan = {
      id: existing?.id || `plan-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      accountId,
      planDate,
      topPriorityTitle: input.topPriorityTitle ?? existing?.topPriorityTitle,
      plannedMissionIds: input.plannedMissionIds ?? existing?.plannedMissionIds ?? [],
      plannedHabitIds: input.plannedHabitIds ?? existing?.plannedHabitIds ?? [],
      status: input.status ?? existing?.status ?? 'active',
      reflectionNotes: input.reflectionNotes ?? existing?.reflectionNotes,
      snoozedNextMove: input.snoozedNextMove !== undefined ? input.snoozedNextMove : existing?.snoozedNextMove,
      createdAt: existing?.createdAt || now,
      updatedAt: now
    };

    this.dailyPlanRepo.upsert(plan);

    this.activityService.recordEvent({
      accountId,
      eventType: existing ? 'DailyPlanCreated' : 'DailyPlanCreated',
      entityId: plan.id,
      metadata: { planDate, topPriority: plan.topPriorityTitle }
    });

    return plan;
  }

  getWeeklyReview(accountId: string): WeeklyReview {
    const now = new Date();
    const startWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const startIso = startWeek.toISOString();
    const endIso = now.toISOString();

    const missions = this.missionRepo.findByAccountId(accountId);
    const completedMissions = missions.filter(
      (m) => m.completed && m.completedAt && m.completedAt >= startIso
    ).length;
    const missedMissions = missions.filter(
      (m) => !m.completed && m.createdAt >= startIso
    ).length;

    const habitLogs = this.habitService.getHabitHistory(accountId, 7);
    const habitsCompleted = habitLogs.length;
    const habits = this.habitService.getHabits(accountId);
    const expectedHabitChecks = habits.length * 7;
    const habitsMissed = Math.max(0, expectedHabitChecks - habitsCompleted);

    const goals = this.goalService.getGoals(accountId);
    const goalsAdvanced: Array<{ id: string; title: string; milestonesCompleted: number }> = [];

    for (const g of goals) {
      const msCount = g.milestones.filter(
        (m) => m.completed && m.completedAt && m.completedAt >= startIso
      ).length;
      if (msCount > 0) {
        goalsAdvanced.push({
          id: g.id,
          title: g.title,
          milestonesCompleted: msCount
        });
      }
    }

    const insights = this.insightService.getInsights(accountId);

    const keyWins: string[] = [];
    if (completedMissions >= 5) keyWins.push(`Executed ${completedMissions} focus directives.`);
    if (goalsAdvanced.length > 0) {
      keyWins.push(`Advanced ${goalsAdvanced.length} major goals with concrete milestones.`);
    }
    if (habitsCompleted >= 10) {
      keyWins.push(`Maintained habit streaks across ${habitsCompleted} logged sessions.`);
    }

    const challenges: string[] = [];
    if (missedMissions > 3) {
      challenges.push(`${missedMissions} scheduled missions were left uncompleted.`);
    }
    if (habitsMissed > 5) {
      challenges.push('Weekend habit adherence dropped significantly.');
    }

    const nextWeekFocus: string[] = [];
    const nextMove = this.getNextMove(accountId);
    if (nextMove) {
      nextWeekFocus.push(`Prime focus: "${nextMove.milestoneTitle}" for goal "${nextMove.goalTitle}".`);
    }
    nextWeekFocus.push('Cap daily directives to preserve high execution momentum.');

    return {
      weekRange: { start: startIso, end: endIso },
      missionsCompleted: completedMissions,
      missionsMissed: missedMissions,
      habitsCompleted,
      habitsMissed,
      goalsAdvanced,
      keyWins: keyWins.length > 0 ? keyWins : ['Consistent engagement and activity recorded.'],
      challenges: challenges.length > 0 ? challenges : ['Balanced workload without critical bottlenecks.'],
      insights: insights.slice(0, 3),
      nextWeekFocus
    };
  }
}
