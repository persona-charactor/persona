import type { PersonaTheme } from '../../core/types/persona';

export function applyThemeTokens(theme: PersonaTheme): void {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  const { colors, typography, borderRadius } = theme;

  // Colors
  root.style.setProperty('--bg-primary', colors.bgPrimary);
  root.style.setProperty('--bg-secondary', colors.bgSecondary);
  root.style.setProperty('--bg-hover', colors.bgHover);
  root.style.setProperty('--text-primary', colors.textPrimary);
  root.style.setProperty('--text-secondary', colors.textSecondary);
  root.style.setProperty('--text-muted', colors.textMuted || 'oklch(0.50 0.01 260)');
  root.style.setProperty('--accent', colors.accent);
  root.style.setProperty('--accent-contrast', colors.accentContrast || 'oklch(0.12 0.01 260)');
  root.style.setProperty('--accent-glow', colors.accentGlow);
  root.style.setProperty('--border-subtle', colors.border);
  root.style.setProperty('--border-focus', colors.accent);

  // Typography
  if (typography) {
    root.style.setProperty('--font-heading', typography.fontFamilyHeading);
    root.style.setProperty('--font-body', typography.fontFamilyBody);
    root.style.setProperty('--font-mono', typography.fontFamilyMono);
  }

  // Border Radius
  const radiusMap: Record<string, string> = {
    none: '0px',
    sm: '8px',
    md: '14px',
    lg: '20px'
  };
  root.style.setProperty('--radius-card', radiusMap[borderRadius] || '16px');

  // Atmosphere Metrics
  root.style.setProperty('--ambient-glow-intensity', String(theme.ambientGlowIntensity ?? 0.2));
  root.style.setProperty('--grain-opacity', String(theme.grainOpacity ?? 0.04));

  // Store active theme identifier on html element for semantic debugging
  root.setAttribute('data-persona-theme', theme.id);
  root.setAttribute('data-theme-mode', theme.mode);
}
