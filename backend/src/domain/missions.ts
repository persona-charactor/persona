/**
 * Cloud Mission Domain Entity
 */

export type MissionCategory = 'focus' | 'discipline' | 'physical' | 'craft' | 'daily';

export interface CloudMission {
  id: string;
  accountId: string;
  clientMissionId: string;
  title: string;
  description?: string;
  category: MissionCategory;
  completed: boolean;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
  xpReward: number;
  personaId: string;
  isDailyPreset: boolean;
  goalId?: string;
  milestoneId?: string;
}

export interface CloudMissionDto {
  id: string;
  clientMissionId: string;
  title: string;
  description?: string;
  category: MissionCategory;
  completed: boolean;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
  xpReward: number;
  personaId: string;
  isDailyPreset: boolean;
  goalId?: string;
  milestoneId?: string;
}
