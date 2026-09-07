/**
 * Life Areas Domain Model
 */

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
