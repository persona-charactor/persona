/**
 * Personal Operating System & Life Command Center Types (Phase 12)
 */

import type { NextMove, DailyPlan } from './adaptive';

export type LifeAreaId =
  | 'career'
  | 'health'
  | 'fitness'
  | 'learning'
  | 'finance'
  | 'relationships'
  | 'creativity'
  | 'personal'
  | 'projects'
  | 'craft'
  | 'discipline'
  | 'general';

export interface VisionTimeHorizons {
  nearTerm?: string;
  longTerm?: string;
}

export interface Vision {
  id: string;
  accountId: string;
  statement: string;
  principles: string[];
  lifeAreas: string[];
  timeHorizons: VisionTimeHorizons;
  createdAt: string;
  updatedAt: string;
}

export interface CreateVisionInput {
  statement: string;
  principles?: string[];
  lifeAreas?: string[];
  timeHorizons?: VisionTimeHorizons;
}

export interface UpdateVisionInput {
  statement?: string;
  principles?: string[];
  lifeAreas?: string[];
  timeHorizons?: VisionTimeHorizons;
}

export type ReflectionPeriod = 'daily' | 'weekly' | 'monthly';

export interface Reflection {
  id: string;
  accountId: string;
  period: ReflectionPeriod;
  periodKey: string;
  wins: string[];
  challenges: string[];
  learnings: string[];
  nextFocus: string[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateReflectionInput {
  period: ReflectionPeriod;
  periodKey: string;
  wins?: string[];
  challenges?: string[];
  learnings?: string[];
  nextFocus?: string[];
  notes?: string;
}

export interface LifeAreaSummary {
  id: LifeAreaId;
  name: string;
  icon: string;
  goalCount: number;
  activeGoals: number;
  completedGoals: number;
  milestoneCount: number;
  completedMilestones: number;
  habitCount: number;
  recentMissionsCount: number;
  status: 'thriving' | 'active' | 'neglected' | 'dormant';
  percentageAllocation: number;
}

export type JourneyItemType =
  | 'goal_started'
  | 'goal_completed'
  | 'milestone_completed'
  | 'habit_milestone'
  | 'mission_highlight'
  | 'rank_up'
  | 'reflection'
  | 'major_insight';

export interface JourneyItem {
  id: string;
  date: string;
  type: JourneyItemType;
  title: string;
  subtitle?: string;
  description?: string;
  category?: string;
  badge?: string;
  metadata?: Record<string, any>;
}

export interface JourneyTimeframe {
  label: string;
  key: string;
  items: JourneyItem[];
}

export interface JourneyTimeline {
  timeframes: JourneyTimeframe[];
  totalHighlights: number;
}

export interface GoalProgressDimension {
  activeGoals: number;
  totalMilestones: number;
  completedMilestones: number;
  completionRate: number;
  label: string;
}

export interface HabitConsistencyDimension {
  activeHabits: number;
  consistencyRate: number;
  averageStreak: number;
  label: string;
}

export interface ExecutionCadenceDimension {
  weeklyMissionsCompleted: number;
  completionRate: number;
  totalXp: number;
  level: number;
  label: string;
}

export interface LifeAreaBalanceDimension {
  distribution: Record<string, number>;
  dominantArea?: string;
  neglectedArea?: string;
  balanceRating: 'well-distributed' | 'focused' | 'imbalanced';
  label: string;
}

export interface MomentumDimension {
  trend: 'surging' | 'steady' | 'recovering' | 'paused';
  velocityScore: number;
  label: string;
}

export interface ScoreboardDimensions {
  goalProgress: GoalProgressDimension;
  habitConsistency: HabitConsistencyDimension;
  executionCadence: ExecutionCadenceDimension;
  lifeAreaBalance: LifeAreaBalanceDimension;
  momentum: MomentumDimension;
}

export interface CommandCenterSnapshot {
  nextMove: NextMove | null;
  dailyPlan: DailyPlan | null;
  vision: Vision | null;
  lifeAreas: LifeAreaSummary[];
  scoreboard: ScoreboardDimensions;
  journey: JourneyTimeline;
  reflections?: Reflection[];
}
