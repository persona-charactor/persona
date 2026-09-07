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

export interface PersonaBackgroundConfig {
  backgroundType: 'silhouette_noir' | 'cinematic_mesh' | 'atmospheric_gradient' | 'cyber_schematic' | 'illustration';
  artworkId?: string;
  overlayOpacity?: number; // 0.3 to 0.85
  vignetteStrength?: number; // 0.2 to 0.85
  lightingDirection?: 'top' | 'top-right' | 'center' | 'radial';
  spotlightColor?: string;
  atmosphereEffect?: 'rain' | 'mist' | 'embers' | 'aurora' | 'scanlines' | 'none';
  accentWash?: string;
}

export interface PersonaArtworkConfig {
  main: string;
  background?: string;
  thumbnail?: string;
  objectPosition?: string;
}

export interface CharacterPortrayal {
  id: string; // e.g. 'robert-pattinson', 'christian-bale', 'henry-cavill'
  name: string; // e.g. 'The Batman (2022)'
  actor?: string; // e.g. 'Robert Pattinson'
  tagline?: string;
  year?: string;
  mainImage: string;
  backgroundImage?: string;
  objectPosition?: string;
  accentOverride?: string;
}

export interface PersonaDefinition {
  id: string;
  name: string;
  displayName: string;
  title?: string;
  subtitle?: string;
  archetype: string;
  tagline: string;
  description: string;
  category: PersonaCategory;
  avatarIcon?: string;
  artwork?: PersonaArtworkConfig;
  portrayals?: CharacterPortrayal[];
  activePortrayalId?: string;
  backgroundConfig?: PersonaBackgroundConfig;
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
  defaultNotes?: import('./stickyNote').StickyNotePreset[];
  progressionConfig: PersonaProgressionConfig;
  contentConfig?: PersonaContentConfig;
  missionLabel?: string;
  isCustom?: boolean;
}

