import type { PersonaTheme } from '../../core/types/persona';
import type { AppearancePreferences, AccessibilityPreferences } from '../../core/types/preferences';
import { getEffectiveMotionSpec } from '../../core/theme/motion';

export function applyThemeTokens(
  theme: PersonaTheme,
  appearance?: AppearancePreferences,
  accessibility?: AccessibilityPreferences
): void {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  const { colors, typography, borderRadius } = theme;

  // 1. Resolve Effective Mode (Persona Default vs Light vs Dark vs System)
  let effectiveMode: 'dark' | 'light' = theme.mode === 'light' ? 'light' : 'dark';
  if (appearance?.themeMode === 'light') {
    effectiveMode = 'light';
  } else if (appearance?.themeMode === 'dark') {
    effectiveMode = 'dark';
  } else if (appearance?.themeMode === 'system') {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches) {
      effectiveMode = 'light';
    } else {
      effectiveMode = 'dark';
    }
  }

  // 2. Base Colors (Dark default vs Light inverted luminance)
  if (effectiveMode === 'light') {
    root.style.setProperty('--bg-primary', 'oklch(0.97 0.005 260)');
    root.style.setProperty('--bg-secondary', 'oklch(0.92 0.008 260 / 0.75)');
    root.style.setProperty('--bg-hover', 'oklch(0.88 0.012 260 / 0.90)');
    root.style.setProperty('--text-primary', 'oklch(0.12 0.01 260)');
    root.style.setProperty('--text-secondary', 'oklch(0.35 0.015 260)');
    root.style.setProperty('--text-muted', 'oklch(0.55 0.015 260)');
    root.style.setProperty('--border-subtle', 'oklch(0 0 0 / 0.10)');
  } else {
    root.style.setProperty('--bg-primary', colors.bgPrimary);
    root.style.setProperty('--bg-secondary', colors.bgSecondary);
    root.style.setProperty('--bg-hover', colors.bgHover);
    root.style.setProperty('--text-primary', colors.textPrimary);
    root.style.setProperty('--text-secondary', colors.textSecondary);
    root.style.setProperty('--text-muted', colors.textMuted || 'oklch(0.50 0.01 260)');
    root.style.setProperty('--border-subtle', colors.border);
  }

  // 3. Accent Tokens
  root.style.setProperty('--accent', colors.accent);
  root.style.setProperty('--accent-contrast', colors.accentContrast || 'oklch(0.12 0.01 260)');
  root.style.setProperty('--accent-glow', colors.accentGlow);
  root.style.setProperty('--border-focus', colors.accent);

  // 4. Surface Opacity Customization
  if (appearance?.surfaceOpacity === 'medium') {
    root.style.setProperty('--bg-secondary', effectiveMode === 'light' ? 'oklch(0.92 0.008 260 / 0.88)' : 'oklch(0.16 0.018 260 / 0.85)');
    root.style.setProperty('--backdrop-blur', '16px');
  } else if (appearance?.surfaceOpacity === 'solid') {
    root.style.setProperty('--bg-secondary', effectiveMode === 'light' ? 'oklch(0.94 0.005 260)' : 'oklch(0.17 0.015 260)');
    root.style.setProperty('--backdrop-blur', '0px');
  } else {
    root.style.setProperty('--backdrop-blur', '24px');
  }

  // 5. Typography
  const useReadableFont = accessibility?.readableFont ?? false;
  if (useReadableFont) {
    const systemSans = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", system-ui, sans-serif';
    root.style.setProperty('--font-heading', systemSans);
    root.style.setProperty('--font-body', systemSans);
    root.style.setProperty('--font-mono', typography?.fontFamilyMono || '"SF Mono", monospace');
  } else if (typography) {
    root.style.setProperty('--font-heading', typography.fontFamilyHeading);
    root.style.setProperty('--font-body', typography.fontFamilyBody);
    root.style.setProperty('--font-mono', typography.fontFamilyMono);
  }

  // 6. Border Radius
  const radiusMap: Record<string, string> = {
    none: '0px',
    sm: '8px',
    md: '14px',
    lg: '20px'
  };
  root.style.setProperty('--radius-card', radiusMap[borderRadius] || '16px');

  // 7. Atmosphere & Environment Metrics
  let baseGlow = theme.ambientGlowIntensity ?? 0.2;
  if (appearance?.environmentIntensity === 'subtle') {
    baseGlow *= 0.5;
  } else if (appearance?.environmentIntensity === 'immersive') {
    baseGlow *= 1.6;
  }
  if (appearance?.preset === 'pure') {
    baseGlow = 0.02;
  }
  root.style.setProperty('--ambient-glow-intensity', String(baseGlow));
  root.style.setProperty('--grain-opacity', String(theme.grainOpacity ?? 0.04));

  // Vignette
  const vignetteMap: Record<string, string> = {
    none: '0',
    subtle: '0.15',
    cinematic: '0.35'
  };
  const vignetteVal = appearance?.vignetteStrength ? vignetteMap[appearance.vignetteStrength] : '0.15';
  root.style.setProperty('--vignette-opacity', vignetteVal || '0.15');

  // 8. Density Tokens
  const density = appearance?.density || 'comfortable';
  if (density === 'compact') {
    root.style.setProperty('--space-stack', '1.0rem');
    root.style.setProperty('--space-card', '1.0rem');
    if (root.classList) {
      root.classList.add('density-compact');
      root.classList.remove('density-comfortable');
    }
  } else {
    root.style.setProperty('--space-stack', '1.5rem');
    root.style.setProperty('--space-card', '1.5rem');
    if (root.classList) {
      root.classList.add('density-comfortable');
      root.classList.remove('density-compact');
    }
  }

  // 9. Motion Tokens
  const motionSpec = getEffectiveMotionSpec(accessibility?.motion || 'normal');
  root.style.setProperty('--motion-duration', motionSpec.durationCss);
  root.style.setProperty('--motion-easing', motionSpec.easing);

  // 10. High Contrast Accessibility
  if (accessibility?.highContrast) {
    root.style.setProperty('--border-subtle', effectiveMode === 'light' ? 'oklch(0 0 0 / 0.30)' : 'oklch(1 0 0 / 0.28)');
    root.style.setProperty('--text-muted', effectiveMode === 'light' ? 'oklch(0.35 0.01 260)' : 'oklch(0.70 0.01 260)');
  }

  // Store active theme identifier on html element for semantic debugging
  root.setAttribute('data-persona-theme', theme.id);
  root.setAttribute('data-theme-mode', effectiveMode);
  root.setAttribute('data-preset', appearance?.preset || 'custom');
}
