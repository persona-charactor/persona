import { randomUUID } from 'node:crypto';
import { DatabaseConnection, getDatabase } from '../database/connection';
import { ProgressionRepository } from '../infrastructure/repositories/progressionRepository';
import type { CloudProgression, CloudProgressionDto } from '../domain/progression';
import {
  calculateLevelFromXp,
  calculateLevelFloorXp,
  calculateNextLevelFloorXp,
  calculateProgressPercent,
  validateProgressionIntegrity
} from '../domain/progression';

export class CloudProgressionService {
  private db: DatabaseConnection;
  private progressionRepo: ProgressionRepository;

  constructor(db?: DatabaseConnection, progressionRepo?: ProgressionRepository) {
    this.db = db || getDatabase();
    this.progressionRepo = progressionRepo || new ProgressionRepository(this.db);
  }

  async getProgression(accountId: string): Promise<CloudProgressionDto> {
    let prog = this.progressionRepo.findByAccountId(accountId);
    const now = new Date().toISOString();

    if (!prog) {
      prog = {
        id: `prog_${randomUUID().replace(/-/g, '')}`,
        accountId,
        totalXp: 0,
        level: 1,
        currentStreak: 0,
        longestStreak: 0,
        lastActiveDate: now.split('T')[0] || now,
        completedMissionsCount: 0,
        updatedAt: now
      };
      this.progressionRepo.upsert(prog);
    }

    return this.mapToDto(prog);
  }

  /**
   * Updates progression ensuring mathematical monotonicity and formula validation.
   */
  async updateProgression(
    accountId: string,
    payload: {
      totalXp: number;
      claimedLevel?: number;
      currentStreak?: number;
      longestStreak?: number;
      lastActiveDate?: string;
      completedMissionsCount?: number;
    }
  ): Promise<CloudProgressionDto> {
    const existing = await this.getProgression(accountId);
    const now = new Date().toISOString();

    const checked = validateProgressionIntegrity(
      payload.totalXp,
      payload.claimedLevel,
      payload.currentStreak ?? existing.currentStreak,
      payload.longestStreak ?? existing.longestStreak
    );

    // Monotonicity safeguard: total XP should not decrease
    const finalXp = Math.max(existing.totalXp, checked.validTotalXp);
    const finalLevel = calculateLevelFromXp(finalXp);
    const finalCurrentStreak = checked.validCurrentStreak;
    const finalLongestStreak = Math.max(existing.longestStreak, checked.validLongestStreak, finalCurrentStreak);

    const updated: CloudProgression = {
      id: `prog_${randomUUID().replace(/-/g, '')}`,
      accountId,
      totalXp: finalXp,
      level: finalLevel,
      currentStreak: finalCurrentStreak,
      longestStreak: finalLongestStreak,
      lastActiveDate: payload.lastActiveDate || existing.lastActiveDate || now.split('T')[0] || now,
      completedMissionsCount: Math.max(existing.completedMissionsCount, payload.completedMissionsCount || 0),
      updatedAt: now
    };

    this.progressionRepo.upsert(updated);
    return this.mapToDto(updated);
  }

  private mapToDto(prog: CloudProgression): CloudProgressionDto {
    return {
      totalXp: prog.totalXp,
      level: prog.level,
      currentLevelFloorXp: calculateLevelFloorXp(prog.level),
      nextLevelFloorXp: calculateNextLevelFloorXp(prog.level),
      progressPercent: calculateProgressPercent(prog.totalXp, prog.level),
      currentStreak: prog.currentStreak,
      longestStreak: prog.longestStreak,
      lastActiveDate: prog.lastActiveDate,
      completedMissionsCount: prog.completedMissionsCount,
      updatedAt: prog.updatedAt
    };
  }
}
