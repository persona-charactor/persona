export interface UserProgression {
  totalXp: number;
  level: number;
  currentLevelFloorXp: number;
  nextLevelFloorXp: number;
  progressPercent: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  completedMissionsCount: number;
}
