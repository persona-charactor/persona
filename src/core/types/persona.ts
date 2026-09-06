export type PersonaCategory =
  | 'ORIGINAL_ARCHETYPE'
  | 'FICTIONAL_CHARACTER'
  | 'ANIME_CHARACTER'
  | 'GAME_CHARACTER'
  | 'LICENSED_CHARACTER'
  | 'USER_CREATED';

export interface PersonaColors {
  bgPrimary: string;
  bgSecondary: string;
  bgHover: string;
  textPrimary: string;
  textSecondary: string;
  textMuted?: string;
  accent: string;
  accentContrast?: string;
  accentGlow: string;
  border: string;
  cardBg?: string;
}

export interface PersonaTheme {
  id: string;
  name: string;
  mode: 'dark' | 'light';
  colors: PersonaColors;
  typography: {
    fontFamilyHeading: string;
    fontFamilyBody: string;
    fontFamilyMono: string;
  };
  borderRadius: 'sm' | 'md' | 'lg' | 'none';
  ambientGlowIntensity: number; // 0.0 to 1.0
  grainOpacity: number;         // 0.0 to 0.15
  retroIntensity?: 'minimal' | 'subtle' | 'moderate';
  density?: 'compact' | 'comfortable' | 'spacious';
}

export interface PersonaTrait {
  name: string;
  value: number; // 0 to 100 scale for UI telemetry meters
  description?: string;
}

export interface PersonaPrinciple {
  id: string;
  statement: string;
  category: 'focus' | 'discipline' | 'courage' | 'mastery';
  context?: string;
}

export interface PersonaQuote {
  id: string;
  quote: string;
  authorOrSource: string;
}

export interface PersonaMissionPreset {
  title: string;
  description?: string;
  category: 'focus' | 'discipline' | 'physical' | 'craft';
  xpReward: number;
}

export interface PersonaProgressionConfig {
  rankTitles: string[];
}

export interface PersonaContentConfig {
  sourceInspiration?: string;
  motivationalSummary: string;
}

export interface PersonaDefinition {
  id: string;
  name: string;
  displayName: string;
  archetype: string;
  tagline: string;
  description: string;
  category: PersonaCategory;
  traits: PersonaTrait[];
  principles: PersonaPrinciple[];
  quotes: PersonaQuote[];
  greetings: {
    morning: string[];
    afternoon: string[];
    evening: string[];
    night: string[];
  };
  theme: PersonaTheme;
  defaultMissions: PersonaMissionPreset[];
  progressionConfig: PersonaProgressionConfig;
  contentConfig?: PersonaContentConfig;
  isCustom?: boolean;
}
