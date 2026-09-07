/**
 * Multi-Dimensional Personal Scoreboard (Non-judgmental)
 */

export interface GoalProgressDimension {
  activeGoals: number;
  totalMilestones: number;
  completedMilestones: number;
  completionRate: number; // 0 to 1
  label: string;
}

export interface HabitConsistencyDimension {
  activeHabits: number;
  consistencyRate: number; // 0 to 1
  averageStreak: number;
  label: string;
}

export interface ExecutionCadenceDimension {
  weeklyMissionsCompleted: number;
  completionRate: number; // 0 to 1
  totalXp: number;
  level: number;
  label: string;
}

export interface LifeAreaBalanceDimension {
  distribution: Record<string, number>; // areaId -> percentage
  dominantArea?: string;
  neglectedArea?: string;
  balanceRating: 'well-distributed' | 'focused' | 'imbalanced';
  label: string;
}

export interface MomentumDimension {
  trend: 'surging' | 'steady' | 'recovering' | 'paused';
  velocityScore: number; // 0 to 100
  label: string;
}

export interface ScoreboardDimensions {
  goalProgress: GoalProgressDimension;
  habitConsistency: HabitConsistencyDimension;
  executionCadence: ExecutionCadenceDimension;
  lifeAreaBalance: LifeAreaBalanceDimension;
  momentum: MomentumDimension;
}
