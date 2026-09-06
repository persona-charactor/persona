import { describe, it, expect } from 'vitest';
import { getTimeOfDay } from '../src/features/dashboard/hooks/useClock';

describe('useClock and getTimeOfDay', () => {
  it('should accurately categorize morning hours', () => {
    expect(getTimeOfDay(5)).toBe('morning');
    expect(getTimeOfDay(9)).toBe('morning');
    expect(getTimeOfDay(11)).toBe('morning');
  });

  it('should accurately categorize afternoon hours', () => {
    expect(getTimeOfDay(12)).toBe('afternoon');
    expect(getTimeOfDay(14)).toBe('afternoon');
    expect(getTimeOfDay(16)).toBe('afternoon');
  });

  it('should accurately categorize evening hours', () => {
    expect(getTimeOfDay(17)).toBe('evening');
    expect(getTimeOfDay(19)).toBe('evening');
    expect(getTimeOfDay(20)).toBe('evening');
  });

  it('should accurately categorize night hours', () => {
    expect(getTimeOfDay(21)).toBe('night');
    expect(getTimeOfDay(23)).toBe('night');
    expect(getTimeOfDay(0)).toBe('night');
    expect(getTimeOfDay(4)).toBe('night');
  });
});
