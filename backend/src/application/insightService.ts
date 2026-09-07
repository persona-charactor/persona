import { DatabaseConnection, getDatabase } from '../database/connection';
import { InsightRepository } from '../infrastructure/repositories/insightRepository';
import type { AnalyticsReport, GrowthSignal, Insight } from '../domain/adaptive';

export class InsightService {
  private insightRepo: InsightRepository;

  constructor(db?: DatabaseConnection, insightRepo?: InsightRepository) {
    this.insightRepo = insightRepo || new InsightRepository(db || getDatabase());
  }

  generateInsights(accountId: string, report: AnalyticsReport, signals: GrowthSignal[]): Insight[] {
    const insights: Insight[] = [];
    const now = new Date().toISOString();

    for (const sig of signals) {
      switch (sig.signalType) {
        case 'MISSION_COMPLETION_STRONG':
          insights.push({
            id: `ins-mstrong-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            accountId,
            category: 'mission',
            title: 'High Mission Execution Consistency',
            fact: `You completed ${report.missions.completed} of ${report.missions.total} missions in the past ${report.timeRange.windowDays} days (${Math.round(report.missions.completionRate * 100)}%).`,
            inference: 'Your current daily task sizing matches your available focus band.',
            suggestion: 'Maintain this rhythm without abruptly doubling daily commitments.',
            explanation: `Triggered by MISSION_COMPLETION_STRONG with confidence ${sig.confidence} and ${Math.round(report.missions.completionRate * 100)}% completion rate.`,
            supportingEvidence: sig.supportingMetrics,
            signalId: sig.id,
            dismissed: false,
            createdAt: now
          });
          break;

        case 'MISSION_OVERLOAD':
          insights.push({
            id: `ins-moverload-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            accountId,
            category: 'planning',
            title: 'Task Volume Exceeding Completion Band',
            fact: `You averaged ${report.missions.averagePerDay} missions per day with a ${Math.round(report.missions.completionRate * 100)}% completion rate.`,
            inference: 'Planning more than 4-5 directives daily correlates with unfinished items.',
            suggestion: 'Try setting 3 essential directives per day for the next 3 days.',
            explanation: 'Triggered by MISSION_OVERLOAD signal when daily planned volume outpaced completion rate.',
            supportingEvidence: sig.supportingMetrics,
            signalId: sig.id,
            dismissed: false,
            createdAt: now
          });
          break;

        case 'WEEKEND_SLUMP':
          insights.push({
            id: `ins-wkslump-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            accountId,
            category: 'habit',
            title: 'Weekday vs. Weekend Habit Rhythm',
            fact: `Your habit completion rate is ${Math.round(report.habits.weekdayRate * 100)}% on weekdays compared to ${Math.round(report.habits.weekendRate * 100)}% on weekends.`,
            inference: 'Structured workdays provide stronger contextual cues for your daily habits.',
            suggestion: 'Consider scheduling daily work habits Monday through Friday, or defining lightweight weekend versions.',
            explanation: 'Triggered by WEEKEND_SLUMP when weekday completion exceeded weekend completion by > 35%.',
            supportingEvidence: sig.supportingMetrics,
            signalId: sig.id,
            dismissed: false,
            createdAt: now
          });
          break;

        case 'GOAL_NEGLECT':
          const worstGoal = report.goals.neglectedGoals[0];
          insights.push({
            id: `ins-gneglect-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            accountId,
            category: 'goal',
            title: `Pacing Notice: "${worstGoal ? worstGoal.title : 'Active Goal'}"`,
            fact: `"${worstGoal ? worstGoal.title : 'Active Goal'}" has had no logged milestones or missions in ${worstGoal ? worstGoal.daysInactive : 7} days.`,
            inference: 'Goals without near-term milestone activity risk losing momentum.',
            suggestion: 'Break down the next immediate step for this goal into a 20-minute daily directive.',
            explanation: 'Triggered by GOAL_NEGLECT signal after 7+ days of inactivity on an active goal.',
            supportingEvidence: sig.supportingMetrics,
            signalId: sig.id,
            dismissed: false,
            createdAt: now
          });
          break;

        case 'GOAL_MOMENTUM_HIGH':
          insights.push({
            id: `ins-gmom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            accountId,
            category: 'momentum',
            title: 'Strong Goal Advancement',
            fact: `You achieved ${report.goals.milestonesCompleted} milestones over the past week.`,
            inference: 'Your sequential milestone pacing is driving measurable progress.',
            suggestion: 'Review your upcoming milestones while momentum remains high.',
            explanation: 'Triggered by GOAL_MOMENTUM_HIGH with 3+ completed milestones in window.',
            supportingEvidence: sig.supportingMetrics,
            signalId: sig.id,
            dismissed: false,
            createdAt: now
          });
          break;
      }
    }

    // Save insights
    for (const ins of insights) {
      this.insightRepo.create(ins);
    }

    return insights;
  }

  saveInsight(insight: Insight): Insight {
    this.insightRepo.create(insight);
    return insight;
  }

  getInsights(accountId: string, includeDismissed = false): Insight[] {
    return this.insightRepo.findByAccountId(accountId, includeDismissed);
  }

  dismissInsight(id: string, accountId: string): Insight {
    this.insightRepo.dismiss(id, accountId);
    const insights = this.insightRepo.findByAccountId(accountId, true);
    const ins = insights.find((i) => i.id === id);
    if (!ins) throw new Error('Insight not found');
    return ins;
  }
}
