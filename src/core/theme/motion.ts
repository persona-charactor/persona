import type { MotionMode } from '../types/preferences';

export interface MotionSpec {
  durationMs: number;
  durationCss: string;
  easing: string;
}

export const MOTION_TOKENS: Record<'instant' | 'fast' | 'normal' | 'expressive', MotionSpec> = {
  instant: {
    durationMs: 0,
    durationCss: '0ms',
    easing: 'linear'
  },
  fast: {
    durationMs: 120,
    durationCss: '120ms',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
  },
  normal: {
    durationMs: 200,
    durationCss: '200ms',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
  },
  expressive: {
    durationMs: 350,
    durationCss: '350ms',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
  }
};

/**
 * Returns the effective motion specification given the user's preference
 * and system prefers-reduced-motion setting.
 */
export function getEffectiveMotionSpec(mode: MotionMode): MotionSpec {
  if (mode === 'reduced') {
    return MOTION_TOKENS.instant;
  }

  if (mode === 'system') {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return MOTION_TOKENS.instant;
    }
    return MOTION_TOKENS.normal;
  }

  return MOTION_TOKENS[mode] || MOTION_TOKENS.normal;
}
