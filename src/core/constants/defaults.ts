import type { AppStorageSchema } from '../types/storage';
import type { LocalProfile } from '../types/profile';
import type { UserPreferences } from '../types/preferences';
import type { UserIdentity } from '../types/identity';

export const APP_STORAGE_KEY = 'persona_newtab_state_v1';

export function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const DEFAULT_IDENTITY: UserIdentity = {
  id: 'anon_local_prime',
  type: 'anonymous',
  createdAt: new Date().toISOString(),
  lastActiveAt: new Date().toISOString()
};

export const DEFAULT_PROFILE: LocalProfile = {
  id: 'prof_local_prime',
  identityId: 'anon_local_prime',
  schemaVersion: 1,
  displayName: 'Operative',
  tier: 'free',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  activePersonaId: 'vigilante'
};

export const DEFAULT_PREFERENCES: UserPreferences = {
  version: 1,
  appearance: {
    themeMode: 'persona_default',
    environmentIntensity: 'balanced',
    surfaceOpacity: 'translucent',
    vignetteStrength: 'subtle',
    accentIntensity: 'vibrant',
    density: 'comfortable',
    preset: 'cinematic'
  },
  dashboard: {
    showClock: true,
    showGreeting: true,
    showSearchBar: true,
    showQuickLinks: true,
    showPrinciples: true,
    showMissions: true,
    showProgression: true
  },
  search: {
    provider: 'google',
    openInNewTab: false,
    showShortcutsHint: true
  },
  clock: {
    format: '24h',
    showSeconds: false,
    showDate: true
  },
  quickLinks: {
    showIcons: true,
    openInNewTab: false
  },
  missions: {
    missionsPerDay: 3,
    preferredCategories: ['focus', 'discipline', 'physical', 'craft'],
    showCompletedMissions: true,
    allowSurpriseDirectives: true
  },
  progression: {
    showXp: true,
    showLevel: true,
    showRank: true,
    showStreak: true,
    showAchievements: true,
    retroIntensity: 'subtle'
  },
  accessibility: {
    motion: 'normal',
    highContrast: false,
    readableFont: false,
    soundEffects: true
  },
  adaptive: {
    enabled: true,
    recommendationsEnabled: true,
    personalizedMissions: true,
    personalizedHabits: true,
    aiInsights: true,
    patternAnalysis: true,
    recommendationFrequency: 'medium'
  }
};

export const DEFAULT_STORAGE_DATA: AppStorageSchema = {
  version: 1,
  identity: DEFAULT_IDENTITY,
  profile: DEFAULT_PROFILE,
  preferences: DEFAULT_PREFERENCES,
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
  },
  goals: [
    {
      id: 'init-goal-1',
      title: 'Build Unshakable Focus & Discipline',
      description: 'Establish daily deep work sessions and clear high-priority objectives.',
      category: 'discipline',
      status: 'active',
      milestones: [
        {
          id: 'init-m-1',
          goalId: 'init-goal-1',
          title: 'Complete 5 consecutive daily focus blocks',
          completed: false,
          sortOrder: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ],
  habits: [
    {
      id: 'init-habit-1',
      title: 'Morning Mindset & Strategy Review',
      frequency: 'daily',
      currentStreak: 1,
      bestStreak: 1,
      completedToday: false,
      category: 'discipline',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ],
  stickyNotes: [],
  focusSession: null,
  focusSettings: {
    blockedDomains: [],
    blockingEnabled: true
  },
  explorePreferences: {
    enabledCategories: [
      'technology',
      'ai',
      'github-trending',
      'space',
      'latest-news',
      'world-news', 'startup-funding',
      'science',
      'cricket'
    ]
  }
};

