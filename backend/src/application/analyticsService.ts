import { DatabaseConnection, getDatabase } from '../database/connection';
import { ActivityRepository } from '../infrastructure/repositories/activityRepository';
import { MissionRepository } from '../infrastructure/repositories/missionRepository';
import { GoalService } from './goalService';
import { HabitService } from './habitService';
import type { AnalyticsReport } from '../domain/adaptive';

export class AnalyticsService {
  private activityRepo: ActivityRepository;
  private missionRepo: MissionRepository;
  private goalService: GoalService;
  private habitService: HabitService;

  constructor(
    db?: DatabaseConnection,
    activityRepo?: ActivityRepository,
    missionRepo?: MissionRepository,
    goalService?: GoalService,
    habitService?: HabitService
  ) {
    const connection = db || getDatabase();
    this.activityRepo = activityRepo || new ActivityRepository(connection);
    this.missionRepo = missionRepo || new MissionRepository(connection);
    this.goalService = goalService || new GoalService(connection);
    this.habitService = habitService || new HabitService(connection);
  }

  calculateReport(accountId: string, windowDays = 7): AnalyticsReport {
    const now = new Date();
    const startDate = new Date(now.getTime() - windowDays * 24 * 60 * 60 * 1000).toISOString();
    const endDate = now.toISOString();

    // 1. Mission Analytics
    const allMissions = this.missionRepo.findByAccountId(accountId);
    const windowMissions = allMissions.filter(
      (m) => m.createdAt >= startDate || (m.completedAt && m.completedAt >= startDate)
    );

    const totalMissions = windowMissions.length;
    const completedMissions = windowMissions.filter((m) => m.completed).length;
    const skippedEvents = this.activityRepo.findByAccountId(accountId, {
      eventType: 'MissionSkipped',
      startDate,
      endDate
    });
    const skippedMissions = skippedEvents.length;
    const completionRate = totalMissions > 0 ? completedMissions / totalMissions : 0;

    const byCategory: Record<string, { total: number; completed: number; rate: number }> = {};
    for (const m of windowMissions) {
      const cat = m.category || 'general';
      if (!byCategory[cat]) {
        byCategory[cat] = { total: 0, completed: 0, rate: 0 };
      }
      byCategory[cat].total++;
      if (m.completed) {
        byCategory[cat].completed++;
      }
    }
    for (const cat in byCategory) {
      const entry = byCategory[cat];
      if (entry) {
        entry.rate = entry.total > 0 ? entry.completed / entry.total : 0;
      }
    }

    // 2. Habit Analytics
    const habits = this.habitService.getHabits(accountId);
    const habitLogs = this.habitService.getHabitHistory(accountId, windowDays);
    const totalHabits = habits.length;
    const activeHabits = habits.filter((h) => h.currentStreak > 0 || h.completedToday).length;

    let expectedChecks = 0;
    for (const h of habits) {
      if (h.frequency === 'daily') {
        expectedChecks += windowDays;
      } else {
        expectedChecks += Math.min(windowDays, 5); // default weekday count
      }
    }
    const completedChecks = habitLogs.length;
    const consistencyRate = expectedChecks > 0 ? Math.min(1, completedChecks / expectedChecks) : 0;

    // Weekday vs Weekend analysis
    let weekdayCompleted = 0;
    let weekendCompleted = 0;
    let weekdayTotal = 0;
    let weekendTotal = 0;

    for (let d = 0; d < windowDays; d++) {
      const dayDate = new Date(now.getTime() - d * 24 * 60 * 60 * 1000);
      const isWeekend = dayDate.getDay() === 0 || dayDate.getDay() === 6;
      if (isWeekend) {
        weekendTotal += habits.length;
      } else {
        weekdayTotal += habits.length;
      }
    }

    for (const log of habitLogs) {
      const logDate = new Date(log.completedDate);
      const isWeekend = logDate.getDay() === 0 || logDate.getDay() === 6;
      if (isWeekend) {
        weekendCompleted++;
      } else {
        weekdayCompleted++;
      }
    }

    const weekdayRate = weekdayTotal > 0 ? weekdayCompleted / weekdayTotal : 0;
    const weekendRate = weekendTotal > 0 ? weekendCompleted / weekendTotal : 0;
    const currentStreakAverage = totalHabits > 0 ? habits.reduce((acc, h) => acc + h.currentStreak, 0) / totalHabits : 0;

    // 3. Goal Analytics
    const goals = this.goalService.getGoals(accountId);
    const totalGoals = goals.length;
    const activeGoals = goals.filter((g) => g.status === 'active').length;
    const completedGoals = goals.filter((g) => g.status === 'completed').length;

    let milestonesCompleted = 0;
    const neglectedGoals: Array<{ id: string; title: string; daysInactive: number }> = [];

    for (const g of goals) {
      if (g.status !== 'active') continue;
      const recentMilestones = g.milestones.filter(
        (m) => m.completed && m.completedAt && m.completedAt >= startDate
      );
      milestonesCompleted += recentMilestones.length;

      // Check inactivity
      let lastActivityTime = new Date(g.updatedAt).getTime();
      for (const m of g.milestones) {
        if (m.completedAt) {
          const mTime = new Date(m.completedAt).getTime();
          if (mTime > lastActivityTime) lastActivityTime = mTime;
        }
      }
      const daysInactive = Math.floor((now.getTime() - lastActivityTime) / (24 * 60 * 60 * 1000));
      if (daysInactive >= 7) {
        neglectedGoals.push({
          id: g.id,
          title: g.title,
          daysInactive
        });
      }
    }

    let goalMomentum: 'HIGH' | 'MODERATE' | 'LOW' = 'LOW';
    if (milestonesCompleted >= 3) {
      goalMomentum = 'HIGH';
    } else if (milestonesCompleted >= 1 || activeGoals > 0) {
      goalMomentum = 'MODERATE';
    }

    // 4. Workload Analytics
    const averageMissionsPerDay = totalMissions / Math.max(1, windowDays);
    const overcommitmentRisk = (averageMissionsPerDay >= 4 || totalMissions >= 6) && completionRate < 0.5;

    // Trend: compare current half with previous half
    const halfWindow = Math.floor(windowDays / 2);
    const midDate = new Date(now.getTime() - halfWindow * 24 * 60 * 60 * 1000).toISOString();
    const firstHalfMissions = windowMissions.filter((m) => m.createdAt < midDate);
    const secondHalfMissions = windowMissions.filter((m) => m.createdAt >= midDate);

    const firstHalfRate = firstHalfMissions.length > 0 ? firstHalfMissions.filter((m) => m.completed).length / firstHalfMissions.length : 0;
    const secondHalfRate = secondHalfMissions.length > 0 ? secondHalfMissions.filter((m) => m.completed).length / secondHalfMissions.length : 0;

    let completionTrend: 'improving' | 'stable' | 'declining' = 'stable';
    if (secondHalfRate - firstHalfRate > 0.1) {
      completionTrend = 'improving';
    } else if (firstHalfRate - secondHalfRate > 0.15) {
      completionTrend = 'declining';
    }

    const recommendedDailyLimit = completionRate >= 0.75 ? 5 : completionRate >= 0.5 ? 4 : 3;

    return {
      timeRange: {
        start: startDate,
        end: endDate,
        windowDays
      },
      missions: {
        total: totalMissions,
        completed: completedMissions,
        skipped: skippedMissions,
        completionRate: Math.round(completionRate * 100) / 100,
        byCategory,
        averagePerDay: Math.round(averageMissionsPerDay * 10) / 10
      },
      habits: {
        totalHabits,
        activeHabits,
        expectedChecks,
        completedChecks,
        consistencyRate: Math.round(consistencyRate * 100) / 100,
        weekdayRate: Math.round(weekdayRate * 100) / 100,
        weekendRate: Math.round(weekendRate * 100) / 100,
        currentStreakAverage: Math.round(currentStreakAverage * 10) / 10
      },
      goals: {
        totalGoals,
        activeGoals,
        completedGoals,
        milestonesCompleted,
        neglectedGoals,
        momentum: goalMomentum
      },
      workload: {
        overcommitmentRisk,
        completionTrend,
        recommendedDailyLimit
      }
    };
  }
}
