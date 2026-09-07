import { DatabaseConnection, getDatabase } from '../database/connection';
import { RecommendationRepository } from '../infrastructure/repositories/recommendationRepository';
import { HabitService } from './habitService';
import { GoalService } from './goalService';
import { ActivityService } from './activityService';
import type {
  AnalyticsReport,
  GrowthSignal,
  Recommendation,
  RecommendationStatus
} from '../domain/adaptive';

export class RecommendationService {
  private recRepo: RecommendationRepository;
  private habitService: HabitService;
  private goalService: GoalService;
  private activityService: ActivityService;

  constructor(
    db?: DatabaseConnection,
    recRepo?: RecommendationRepository,
    habitService?: HabitService,
    goalService?: GoalService,
    activityService?: ActivityService
  ) {
    const connection = db || getDatabase();
    this.recRepo = recRepo || new RecommendationRepository(connection);
    this.habitService = habitService || new HabitService(connection);
    this.goalService = goalService || new GoalService(connection);
    this.activityService = activityService || new ActivityService(connection);
  }

  generateRecommendations(
    accountId: string,
    report: AnalyticsReport,
    signals: GrowthSignal[]
  ): Recommendation[] {
    const recommendations: Recommendation[] = [];
    const now = new Date().toISOString();
    const expiresAt = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString();

    for (const sig of signals) {
      if (sig.signalType === 'WEEKEND_SLUMP') {
        const habits = this.habitService.getHabits(accountId);
        const dailyHabits = habits.filter((h) => h.frequency === 'daily');
        const target = dailyHabits[0];
        if (target) {
          recommendations.push({
            id: `rec-wkslump-${Date.now()}-${target.id}`,
            accountId,
            type: 'habit',
            title: `Switch "${target.title}" to Weekdays (Mon-Fri)`,
            reason: `You completed this habit consistently on weekdays (${Math.round(report.habits.weekdayRate * 100)}%) but struggled on weekends (${Math.round(report.habits.weekendRate * 100)}%).`,
            suggestedAction: {
              action: 'adjust_habit_frequency',
              habitId: target.id,
              frequency: 'weekdays'
            },
            source: 'adaptive_engine',
            confidence: 'MEDIUM',
            status: 'PENDING',
            supportingEvidence: sig.supportingMetrics,
            expiresAt,
            createdAt: now,
            updatedAt: now
          });
        }
      }

      if (sig.signalType === 'MISSION_OVERLOAD') {
        recommendations.push({
          id: `rec-capmissions-${Date.now()}`,
          accountId,
          type: 'planning',
          title: 'Limit Daily Directives to 3 High-Impact Tasks',
          reason: 'Reducing daily planned items helps avoid fatigue and dramatically raises task completion.',
          suggestedAction: {
            action: 'set_daily_mission_limit',
            limit: 3
          },
          source: 'adaptive_engine',
          confidence: 'HIGH',
          status: 'PENDING',
          supportingEvidence: sig.supportingMetrics,
          expiresAt,
          createdAt: now,
          updatedAt: now
        });
      }

      if (sig.signalType === 'GOAL_NEGLECT' && report.goals.neglectedGoals.length > 0) {
        const neglected = report.goals.neglectedGoals[0];
        if (neglected) {
          recommendations.push({
            id: `rec-gneglect-${Date.now()}-${neglected.id}`,
            accountId,
            type: 'goal',
            title: `Re-engage with "${neglected.title}"`,
            reason: `No progress has been logged on this goal for ${neglected.daysInactive} days.`,
            suggestedAction: {
              action: 'create_goal_mission',
              goalId: neglected.id,
              title: `Take next small step for ${neglected.title}`
            },
            source: 'adaptive_engine',
            confidence: 'HIGH',
            status: 'PENDING',
            supportingEvidence: sig.supportingMetrics,
            expiresAt,
            createdAt: now,
            updatedAt: now
          });
        }
      }
    }

    // Persist new recommendations
    for (const rec of recommendations) {
      this.recRepo.upsert(rec);
    }

    return recommendations;
  }

  getRecommendations(accountId: string, status?: RecommendationStatus): Recommendation[] {
    return this.recRepo.findByAccountId(accountId, status);
  }

  saveRecommendation(rec: Recommendation): Recommendation {
    this.recRepo.upsert(rec);
    return rec;
  }

  acceptRecommendation(id: string, accountId: string): Recommendation {
    const rec = this.recRepo.findById(id, accountId);
    if (!rec) {
      throw new Error('Recommendation not found');
    }

    // Apply the recommended modification safely
    const { action } = rec.suggestedAction;
    if (action === 'adjust_habit_frequency' && rec.suggestedAction.habitId) {
      this.habitService.updateHabit(accountId, rec.suggestedAction.habitId, {
        frequency: rec.suggestedAction.frequency || 'weekdays'
      });
    } else if (action === 'create_goal_mission' && rec.suggestedAction.goalId) {
      this.goalService.addMilestone(accountId, rec.suggestedAction.goalId, rec.suggestedAction.title || 'Next milestone');
    }

    this.recRepo.updateStatus(id, accountId, 'ACCEPTED');

    // Audit activity event
    this.activityService.recordEvent({
      accountId,
      eventType: 'AISuggestionAccepted',
      entityId: id,
      source: 'backend',
      metadata: { action: rec.suggestedAction, title: rec.title }
    });

    return { ...rec, status: 'ACCEPTED', updatedAt: new Date().toISOString() };
  }

  rejectRecommendation(id: string, accountId: string, notes?: string): Recommendation {
    const rec = this.recRepo.findById(id, accountId);
    if (!rec) {
      throw new Error('Recommendation not found');
    }

    this.recRepo.updateStatus(id, accountId, 'REJECTED', 'unhelpful', notes);

    // Audit activity event
    this.activityService.recordEvent({
      accountId,
      eventType: 'AISuggestionRejected',
      entityId: id,
      source: 'backend',
      metadata: { reason: notes, title: rec.title }
    });

    return { ...rec, status: 'REJECTED', feedbackNotes: notes, updatedAt: new Date().toISOString() };
  }

  dismissRecommendation(id: string, accountId: string): void {
    this.recRepo.updateStatus(id, accountId, 'DISMISSED');
  }

  recordFeedback(
    id: string,
    accountId: string,
    feedback: 'helpful' | 'unhelpful',
    notes?: string
  ): void {
    const rec = this.recRepo.findById(id, accountId);
    if (!rec) throw new Error('Recommendation not found');
    this.recRepo.updateStatus(id, accountId, rec.status, feedback, notes);
  }
}
