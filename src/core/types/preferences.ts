import type { MissionCategory } from './mission';

export type ThemeModeOption = 'persona_default' | 'dark' | 'light' | 'system';
export type EnvironmentIntensity = 'subtle' | 'balanced' | 'immersive';
export type SurfaceOpacity = 'translucent' | 'medium' | 'solid';
export type VignetteStrength = 'none' | 'subtle' | 'cinematic';
export type AccentIntensity = 'subtle' | 'vibrant';
export type DashboardDensity = 'comfortable' | 'compact';
export type PresentationPreset = 'pure' | 'cinematic' | 'focus' | 'retro' | 'custom';
export type RetroIntensity = 'off' | 'subtle' | 'immersive';
export type MotionMode = 'system' | 'reduced' | 'normal' | 'expressive';

export interface AppearancePreferences {
  wallpaper?: "persona" | "aurora" | "sunset" | "midnight";
  themeMode: ThemeModeOption;
  environmentIntensity: EnvironmentIntensity;
  surfaceOpacity: SurfaceOpacity;
  vignetteStrength: VignetteStrength;
  accentIntensity: AccentIntensity;
  density: DashboardDensity;
  preset: PresentationPreset;
}

export interface DashboardPreferences {
  showClock: boolean;
  showGreeting: boolean;
  showSearchBar: boolean;
  showQuickLinks: boolean;
  showPrinciples: boolean;
  showMissions: boolean;
  showProgression: boolean;
}

export interface SearchPreferences {
  provider: 'google' | 'duckduckgo' | 'brave' | 'bing' | 'ecosia';
  openInNewTab: boolean;
  showShortcutsHint: boolean;
}

export interface ClockPreferences {
  format: '12h' | '24h';
  showSeconds: boolean;
  showDate: boolean;
}

export interface QuickLinksPreferences {
  showIcons: boolean;
  openInNewTab: boolean;
}

export interface MissionPreferences {
  missionsPerDay: 3 | 4 | 5;
  preferredCategories: MissionCategory[];
  showCompletedMissions: boolean;
  allowSurpriseDirectives: boolean;
}

export interface ProgressionPreferences {
  showXp: boolean;
  showLevel: boolean;
  showRank: boolean;
  showStreak: boolean;
  showAchievements: boolean;
  retroIntensity: RetroIntensity;
}

export interface AccessibilityPreferences {
  motion: MotionMode;
  highContrast: boolean;
  readableFont: boolean;
  soundEffects: boolean;
}

export interface AdaptivePreferences {
  enabled: boolean;
  recommendationsEnabled: boolean;
  personalizedMissions: boolean;
  personalizedHabits: boolean;
  aiInsights: boolean;
  patternAnalysis: boolean;
  recommendationFrequency: 'low' | 'medium' | 'high';
}

export interface UserPreferences {
  version: number;
  appearance: AppearancePreferences;
  dashboard: DashboardPreferences;
  search: SearchPreferences;
  clock: ClockPreferences;
  quickLinks: QuickLinksPreferences;
  missions: MissionPreferences;
  progression: ProgressionPreferences;
  accessibility: AccessibilityPreferences;
  adaptive: AdaptivePreferences;
}

