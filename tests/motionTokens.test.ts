import { describe, it, expect } from 'vitest';
import { getEffectiveMotionSpec, MOTION_TOKENS } from '../src/core/theme/motion';

describe('motionTokens', () => {
  it('should return instant duration for reduced motion mode', () => {
    const spec = getEffectiveMotionSpec('reduced');
    expect(spec.durationMs).toBe(0);
    expect(spec.durationCss).toBe('0ms');
    expect(spec.easing).toBe('linear');
  });

  it('should return 200ms normal duration for normal mode', () => {
    const spec = getEffectiveMotionSpec('normal');
    expect(spec.durationMs).toBe(200);
    expect(spec.durationCss).toBe('200ms');
  });

  it('should return 350ms duration for expressive mode', () => {
    const spec = getEffectiveMotionSpec('expressive');
    expect(spec.durationMs).toBe(350);
    expect(spec.durationCss).toBe('350ms');
  });

  it('should have valid static definitions for all tokens', () => {
    expect(MOTION_TOKENS.instant.durationMs).toBe(0);
    expect(MOTION_TOKENS.fast.durationMs).toBe(120);
    expect(MOTION_TOKENS.normal.durationMs).toBe(200);
    expect(MOTION_TOKENS.expressive.durationMs).toBe(350);
  });
});
