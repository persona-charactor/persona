import { PROGRESSION_RULES } from '../config/constants';
import { ProgressionIntegrityError } from './errors';

/**
 * Cloud Progression Domain Entity
 */
export interface CloudProgression {
  id: string;
  accountId: string;
  totalXp: number;
  level: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  completedMissionsCount: number;
  updatedAt: string;
}

export interface CloudProgressionDto {
  totalXp: number;
  level: number;
  currentLevelFloorXp: number;
  nextLevelFloorXp: number;
  progressPercent: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  completedMissionsCount: number;
  updatedAt: string;
}

/**
 * Deterministic Level Calculation:
 * Level = floor(sqrt(totalXp / 100)) + 1
 */
export function calculateLevelFromXp(totalXp: number): number {
  if (totalXp <= 0) return 1;
  const rawLevel = Math.floor(Math.sqrt(totalXp / PROGRESSION_RULES.BASE_LEVEL_XP)) + 1;
  return Math.min(Math.max(rawLevel, PROGRESSION_RULES.MIN_LEVEL), PROGRESSION_RULES.MAX_LEVEL);
}

export function calculateLevelFloorXp(level: number): number {
  if (level <= 1) return 0;
  return Math.pow(level - 1, 2) * PROGRESSION_RULES.BASE_LEVEL_XP;
}

export function calculateNextLevelFloorXp(level: number): number {
  return Math.pow(level, 2) * PROGRESSION_RULES.BASE_LEVEL_XP;
}

export function calculateProgressPercent(totalXp: number, level: number): number {
  const currentFloor = calculateLevelFloorXp(level);
  const nextFloor = calculateNextLevelFloorXp(level);
  const range = nextFloor - currentFloor;
  if (range <= 0) return 100;
  const currentInLevel = totalXp - currentFloor;
  return Math.min(100, Math.max(0, Math.round((currentInLevel / range) * 100)));
}

/**
 * Validates progression integrity.
 * Enforces bounded limits and checks that claimed level matches actual XP formula.
 */
export function validateProgressionIntegrity(
  totalXp: number,
  _claimedLevel?: number,
  currentStreak = 0,
  longestStreak = 0
): { validTotalXp: number; validLevel: number; validCurrentStreak: number; validLongestStreak: number } {
  if (typeof totalXp !== 'number' || isNaN(totalXp) || totalXp < PROGRESSION_RULES.MIN_XP) {
    throw new ProgressionIntegrityError('Total XP must be a non-negative number.', {
      field: 'totalXp',
      received: totalXp
    });
  }

  const validTotalXp = Math.min(totalXp, PROGRESSION_RULES.MAX_XP);
  const expectedLevel = calculateLevelFromXp(validTotalXp);

  // If a client sends an artificially inflated level that diverges from XP, enforce mathematical truth
  const validLevel = expectedLevel;

  const validCurrentStreak = Math.min(Math.max(0, currentStreak || 0), PROGRESSION_RULES.MAX_STREAK);
  const validLongestStreak = Math.min(Math.max(validCurrentStreak, longestStreak || 0), PROGRESSION_RULES.MAX_STREAK);

  return {
    validTotalXp,
    validLevel,
    validCurrentStreak,
    validLongestStreak
  };
}
