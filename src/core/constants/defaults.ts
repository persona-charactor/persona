import type { AppStorageSchema } from '../types/storage';

export const APP_STORAGE_KEY = 'persona_newtab_state_v1';

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const DEFAULT_STORAGE_DATA: AppStorageSchema = {
  version: 1,
  activePersonaId: 'vigilante',
  customPersonas: [],
  missions: [
    {
      id: 'init-mission-1',
      title: 'Define your prime objective for today',
      description: 'Focus is a muscle. Decide what must get done before all else.',
      category: 'focus',
      completed: false,
      createdAt: new Date().toISOString(),
      xpReward: 50,
      personaId: 'vigilante',
      isDailyPreset: true
    }
  ],
  progression: {
    totalXp: 0,
    level: 1,
    currentLevelFloorXp: 0,
    nextLevelFloorXp: 100,
    progressPercent: 0,
    currentStreak: 1,
    longestStreak: 1,
    lastActiveDate: getTodayDateString(),
    completedMissionsCount: 0
  },
  quickLinks: [
    { id: 'ql-1', title: 'GitHub', url: 'https://github.com' },
    { id: 'ql-2', title: 'YouTube', url: 'https://youtube.com' }
  ],
  settings: {
    searchEngine: 'google',
    clockFormat: '24h',
    showSeconds: false,
    soundEffectsEnabled: true,
    ambientEffectsEnabled: true,
    quoteRefreshInterval: 'on_open'
  }
};
