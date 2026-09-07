/**
 * Adaptive Intelligence & Personal Growth Engine Domain Types (Phase 11)
 */

export type ActivityEventType =
  | 'GoalCreated'
  | 'GoalUpdated'
  | 'GoalCompleted'
  | 'MilestoneCreated'
  | 'MilestoneCompleted'
  | 'HabitCreated'
  | 'HabitCompleted'
  | 'HabitSkipped'
  | 'MissionCreated'
  | 'MissionCompleted'
  | 'MissionSkipped'
  | 'DailyPlanCreated'
  | 'DailyPlanCompleted'
  | 'AIPlanAccepted'
  | 'AIPlanRejected'
  | 'AISuggestionAccepted'
  | 'AISuggestionRejected'
  | 'UserPreferenceChanged'
  | 'VoiceCommandExecuted';

export type EventSource = 'client' | 'backend' | 'ai' | 'system';

export interface ActivityEvent {
  id: string;
  accountId: string;
  eventType: ActivityEventType;
  entityId: string;
  timestamp: string;
  source: EventSource;
  schemaVersion: number;
  metadata: Record<string, any>;
  createdAt: string;
}

export type SignalType =
  | 'CONSISTENCY_IMPROVING'
  | 'CONSISTENCY_DECLINING'
  | 'GOAL_MOMENTUM_HIGH'
  | 'GOAL_MOMENTUM_LOW'
  | 'MISSION_COMPLETION_STRONG'
  | 'MISSION_OVERLOAD'
  | 'PLANNING_OVERCOMMITMENT'
  | 'GOAL_NEGLECT'
  | 'HABIT_STABILITY_HIGH'
  | 'HABIT_STABILITY_LOW'
  | 'WEEKEND_SLUMP'
  | 'CATEGORY_IMBALANCE';

export type SignalConfidence = 'LOW' | 'MEDIUM' | 'HIGH';
export type TimeWindow = 'daily' | 'rolling_7d' | 'rolling_14d' | 'rolling_30d';

export interface GrowthSignal {
  id: string;
  accountId: string;
  signalType: SignalType;
  confidence: SignalConfidence;
  timeWindow: TimeWindow;
  supportingMetrics: Record<string, number | string>;
  supportingEvents: string[];
  expiresAt?: string;
  schemaVersion: number;
  createdAt: string;
  updatedAt: string;
}

export interface Insight {
  id: string;
  accountId: string;
  category: 'mission' | 'habit' | 'goal' | 'planning' | 'momentum' | 'general';
  title: string;
  fact: string;
  inference: string;
  suggestion: string;
  explanation: string;
  supportingEvidence: Record<string, any>;
  signalId?: string;
  dismissed: boolean;
  createdAt: string;
}

export type RecommendationType = 'goal' | 'habit' | 'mission' | 'planning' | 'reflection' | 'focus';
export type RecommendationStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'DISMISSED' | 'EXPIRED';

export interface Recommendation {
  id: string;
  accountId: string;
  type: RecommendationType;
  title: string;
  reason: string;
  suggestedAction: {
    action: string;
    [key: string]: any;
  };
  source: 'adaptive_engine' | 'ai' | 'analytics';
  confidence: SignalConfidence;
  status: RecommendationStatus;
  supportingEvidence: Record<string, any>;
  userFeedback?: 'helpful' | 'unhelpful' | null;
  feedbackNotes?: string | null;
  expiresAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DailyPlan {
  id: string;
  accountId: string;
  planDate: string;
  topPriorityTitle?: string;
  plannedMissionIds: string[];
  plannedHabitIds: string[];
  status: 'active' | 'completed' | 'abandoned';
  reflectionNotes?: string;
  snoozedNextMove?: {
    milestoneId: string;
    snoozedUntil: string;
  } | null;
  createdAt: string;
  updatedAt: string;
}

export interface AnalyticsReport {
  timeRange: {
    start: string;
    end: string;
    windowDays: number;
  };
  missions: {
    total: number;
    completed: number;
    skipped: number;
    completionRate: number;
    byCategory: Record<string, { total: number; completed: number; rate: number }>;
    averagePerDay: number;
  };
  habits: {
    totalHabits: number;
    activeHabits: number;
    expectedChecks: number;
    completedChecks: number;
    consistencyRate: number;
    weekdayRate: number;
    weekendRate: number;
    currentStreakAverage: number;
  };
  goals: {
    totalGoals: number;
    activeGoals: number;
    completedGoals: number;
    milestonesCompleted: number;
    neglectedGoals: Array<{ id: string; title: string; daysInactive: number }>;
    momentum: 'HIGH' | 'MODERATE' | 'LOW';
  };
  workload: {
    overcommitmentRisk: boolean;
    completionTrend: 'improving' | 'stable' | 'declining';
    recommendedDailyLimit: number;
  };
}

export interface NextMove {
  goalId: string;
  goalTitle: string;
  milestoneId: string;
  milestoneTitle: string;
  reason: string;
  estimatedEffort: string;
  category: string;
  status?: 'active' | 'snoozed' | 'completed' | 'dismissed';
  snoozedUntil?: string;
  missionId?: string;
  missionTitle?: string;
}

export interface WeeklyReview {
  weekRange: {
    start: string;
    end: string;
  };
  missionsCompleted: number;
  missionsMissed: number;
  habitsCompleted: number;
  habitsMissed: number;
  goalsAdvanced: Array<{ id: string; title: string; milestonesCompleted: number }>;
  keyWins: string[];
  challenges: string[];
  insights: Insight[];
  nextWeekFocus: string[];
}
