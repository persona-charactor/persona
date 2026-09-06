import { createContext, useContext, useEffect, useState, useMemo, type ReactNode } from 'react';
import type { PersonaColors, PersonaTheme } from '../../core/types/persona';

interface ThemeContextType {
  activeTheme: PersonaTheme | null;
  setTheme: (theme: PersonaTheme) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export const BASE_VIGILANTE_COLORS: PersonaColors = {
  bgPrimary: 'oklch(0.11 0.012 260)',
  bgSecondary: 'oklch(0.15 0.015 260 / 0.65)',
  bgHover: 'oklch(0.20 0.018 260 / 0.80)',
  textPrimary: 'oklch(0.96 0.005 260)',
  textSecondary: 'oklch(0.68 0.015 260)',
  textMuted: 'oklch(0.48 0.015 260)',
  accent: 'oklch(0.75 0.16 65)',
  accentGlow: 'oklch(0.75 0.16 65 / 0.20)',
  border: 'oklch(1 0 0 / 0.08)',
  cardBg: 'oklch(0.15 0.015 260 / 0.65)'
};

export const BASE_THEME: PersonaTheme = {
  id: 'vigilante-base',
  name: 'The Vigilante (Foundation)',
  mode: 'dark',
  colors: BASE_VIGILANTE_COLORS,
  typography: {
    fontFamilyHeading: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
    fontFamilyBody: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
    fontFamilyMono: '"SF Mono", "JetBrains Mono", monospace'
  },
  borderRadius: 'lg',
  ambientGlowIntensity: 0.2,
  grainOpacity: 0.04
};

function applyCssTokens(theme: PersonaTheme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;

  root.style.setProperty('--bg-primary', theme.colors.bgPrimary);
  root.style.setProperty('--bg-secondary', theme.colors.bgSecondary);
  root.style.setProperty('--bg-hover', theme.colors.bgHover);
  root.style.setProperty('--text-primary', theme.colors.textPrimary);
  root.style.setProperty('--text-secondary', theme.colors.textSecondary);
  if (theme.colors.textMuted) {
    root.style.setProperty('--text-muted', theme.colors.textMuted);
  }
  root.style.setProperty('--accent', theme.colors.accent);
  root.style.setProperty('--accent-glow', theme.colors.accentGlow);
  root.style.setProperty('--border-subtle', theme.colors.border);
  root.style.setProperty('--border-focus', theme.colors.accent);

  const radiusMap = {
    none: '0px',
    sm: '8px',
    md: '14px',
    lg: '20px'
  };
  root.style.setProperty('--radius-card', radiusMap[theme.borderRadius] || '16px');
}

export function ThemeProvider({
  children,
  initialTheme = BASE_THEME
}: {
  children: ReactNode;
  initialTheme?: PersonaTheme;
}) {
  const [activeTheme, setActiveTheme] = useState<PersonaTheme>(initialTheme);

  useEffect(() => {
    applyCssTokens(activeTheme);
  }, [activeTheme]);

  const value = useMemo(
    () => ({
      activeTheme,
      setTheme: (newTheme: PersonaTheme) => {
        setActiveTheme(newTheme);
      }
    }),
    [activeTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
