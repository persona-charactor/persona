export type MissionCategory = 'focus' | 'discipline' | 'physical' | 'craft' | 'daily';

export interface Mission {
  id: string;
  title: string;
  description?: string;
  category: MissionCategory;
  completed: boolean;
  completedAt?: string;
  createdAt: string;
  xpReward: number;
  personaId: string;
  isDailyPreset?: boolean;
}
