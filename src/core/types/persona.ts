export interface PersonaColors {
  bgPrimary: string;
  bgSecondary: string;
  bgHover: string;
  textPrimary: string;
  textSecondary: string;
  textMuted?: string;
  accent: string;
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
  ambientGlowIntensity: number;
  grainOpacity: number;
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

export interface PersonaDefinition {
  id: string;
  name: string;
  archetype: string;
  tagline: string;
  description: string;
  traits: string[];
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
  progressionConfig: {
    rankTitles: string[];
  };
  isCustom?: boolean;
}
