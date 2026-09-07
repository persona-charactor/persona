import type { AnalyticsReport, Recommendation } from '../domain/adaptive';

export interface AdaptivePreferencesInput {
  enabled?: boolean;
  recommendationsEnabled?: boolean;
  personalizedMissions?: boolean;
  personalizedHabits?: boolean;
  aiInsights?: boolean;
  patternAnalysis?: boolean;
  recommendationFrequency?: 'low' | 'medium' | 'high';
}

export class PersonalizationService {
  /**
   * Filters and scopes recommendations according to user preference hierarchy:
   * EXPLICIT USER PREFERENCE > USER-APPROVED ADAPTATION > OBSERVED PATTERN > DEFAULT
   */
  filterRecommendations(
    recommendations: Recommendation[],
    preferences?: AdaptivePreferencesInput
  ): Recommendation[] {
    if (preferences?.enabled === false || preferences?.recommendationsEnabled === false) {
      return [];
    }

    const freq = preferences?.recommendationFrequency || 'medium';
    const limit = freq === 'low' ? 1 : freq === 'high' ? 5 : 3;

    return recommendations
      .filter((r) => r.status === 'PENDING')
      .slice(0, limit);
  }

  /**
   * Calculates adapted mission limits based on user history and explicit setting
   */
  getPersonalizedMissionCount(
    report: AnalyticsReport,
    preferences?: AdaptivePreferencesInput
  ): number {
    if (preferences?.personalizedMissions === false) {
      return 3; // Default baseline
    }

    return report.workload.recommendedDailyLimit;
  }
}
