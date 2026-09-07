import { DatabaseConnection, getDatabase } from '../database/connection';
import { GrowthSignalRepository } from '../infrastructure/repositories/growthSignalRepository';
import type { AnalyticsReport, GrowthSignal } from '../domain/adaptive';

export class SignalDetectionService {
  private signalRepo: GrowthSignalRepository;

  constructor(db?: DatabaseConnection, signalRepo?: GrowthSignalRepository) {
    this.signalRepo = signalRepo || new GrowthSignalRepository(db || getDatabase());
  }

  detectSignals(accountId: string, report: AnalyticsReport): GrowthSignal[] {
    const signals: GrowthSignal[] = [];
    const now = new Date().toISOString();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

    // 1. Mission Completion Strong
    if (report.missions.total >= 4 && report.missions.completionRate >= 0.8) {
      signals.push({
        id: `sig-mstrong-${Date.now()}`,
        accountId,
        signalType: 'MISSION_COMPLETION_STRONG',
        confidence: report.missions.total >= 8 ? 'HIGH' : 'MEDIUM',
        timeWindow: 'rolling_7d',
        supportingMetrics: {
          completionRate: report.missions.completionRate,
          total: report.missions.total,
          completed: report.missions.completed
        },
        supportingEvents: [],
        expiresAt,
        schemaVersion: 1,
        createdAt: now,
        updatedAt: now
      });
    }

    // 2. Mission Overload / Overcommitment
    if (report.workload.overcommitmentRisk || (report.missions.total >= 6 && report.missions.completionRate < 0.4)) {
      signals.push({
        id: `sig-moverload-${Date.now()}`,
        accountId,
        signalType: 'MISSION_OVERLOAD',
        confidence: report.missions.total >= 8 ? 'HIGH' : 'MEDIUM',
        timeWindow: 'rolling_7d',
        supportingMetrics: {
          completionRate: report.missions.completionRate,
          averagePerDay: report.missions.averagePerDay
        },
        supportingEvents: [],
        expiresAt,
        schemaVersion: 1,
        createdAt: now,
        updatedAt: now
      });
    }

    // 3. Habit Stability
    if (report.habits.totalHabits > 0) {
      if (report.habits.consistencyRate >= 0.8) {
        signals.push({
          id: `sig-hstab-${Date.now()}`,
          accountId,
          signalType: 'HABIT_STABILITY_HIGH',
          confidence: report.habits.expectedChecks >= 10 ? 'HIGH' : 'MEDIUM',
          timeWindow: 'rolling_7d',
          supportingMetrics: {
            consistencyRate: report.habits.consistencyRate,
            completedChecks: report.habits.completedChecks
          },
          supportingEvents: [],
          expiresAt,
          schemaVersion: 1,
          createdAt: now,
          updatedAt: now
        });
      } else if (report.habits.consistencyRate < 0.45 && report.habits.expectedChecks >= 5) {
        signals.push({
          id: `sig-hlow-${Date.now()}`,
          accountId,
          signalType: 'HABIT_STABILITY_LOW',
          confidence: 'MEDIUM',
          timeWindow: 'rolling_7d',
          supportingMetrics: {
            consistencyRate: report.habits.consistencyRate
          },
          supportingEvents: [],
          expiresAt,
          schemaVersion: 1,
          createdAt: now,
          updatedAt: now
        });
      }

      // Weekend Slump
      if (report.habits.weekdayRate >= 0.7 && report.habits.weekendRate <= 0.35) {
        signals.push({
          id: `sig-wkslump-${Date.now()}`,
          accountId,
          signalType: 'WEEKEND_SLUMP',
          confidence: 'MEDIUM',
          timeWindow: 'rolling_7d',
          supportingMetrics: {
            weekdayRate: report.habits.weekdayRate,
            weekendRate: report.habits.weekendRate
          },
          supportingEvents: [],
          expiresAt,
          schemaVersion: 1,
          createdAt: now,
          updatedAt: now
        });
      }
    }

    // 4. Goal Momentum & Neglect
    if (report.goals.momentum === 'HIGH') {
      signals.push({
        id: `sig-gmom-high-${Date.now()}`,
        accountId,
        signalType: 'GOAL_MOMENTUM_HIGH',
        confidence: report.goals.milestonesCompleted >= 3 ? 'HIGH' : 'MEDIUM',
        timeWindow: 'rolling_7d',
        supportingMetrics: {
          milestonesCompleted: report.goals.milestonesCompleted
        },
        supportingEvents: [],
        expiresAt,
        schemaVersion: 1,
        createdAt: now,
        updatedAt: now
      });
    }

    if (report.goals.neglectedGoals.length > 0) {
      signals.push({
        id: `sig-gneglect-${Date.now()}`,
        accountId,
        signalType: 'GOAL_NEGLECT',
        confidence: 'HIGH',
        timeWindow: 'rolling_7d',
        supportingMetrics: {
          neglectedCount: report.goals.neglectedGoals.length,
          worstDaysInactive: Math.max(...report.goals.neglectedGoals.map((g) => g.daysInactive))
        },
        supportingEvents: report.goals.neglectedGoals.map((g) => g.id),
        expiresAt,
        schemaVersion: 1,
        createdAt: now,
        updatedAt: now
      });
    }

    // 5. Completion Trends
    if (report.workload.completionTrend === 'improving') {
      signals.push({
        id: `sig-trend-imp-${Date.now()}`,
        accountId,
        signalType: 'CONSISTENCY_IMPROVING',
        confidence: 'MEDIUM',
        timeWindow: 'rolling_7d',
        supportingMetrics: { trend: 'improving' },
        supportingEvents: [],
        expiresAt,
        schemaVersion: 1,
        createdAt: now,
        updatedAt: now
      });
    } else if (report.workload.completionTrend === 'declining') {
      signals.push({
        id: `sig-trend-dec-${Date.now()}`,
        accountId,
        signalType: 'CONSISTENCY_DECLINING',
        confidence: 'MEDIUM',
        timeWindow: 'rolling_7d',
        supportingMetrics: { trend: 'declining' },
        supportingEvents: [],
        expiresAt,
        schemaVersion: 1,
        createdAt: now,
        updatedAt: now
      });
    }

    // Save detected signals
    for (const sig of signals) {
      this.signalRepo.upsert(sig);
    }

    return signals;
  }

  getSignals(accountId: string): GrowthSignal[] {
    return this.signalRepo.findByAccountId(accountId);
  }
}
