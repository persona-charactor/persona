import { randomUUID } from 'node:crypto';
import { DatabaseConnection } from '../database/connection';
import { VisionRepository } from '../infrastructure/repositories/visionRepository';
import { BadRequestError } from '../domain/errors';
import type { Vision, CreateVisionInput, UpdateVisionInput } from '../domain/vision';
import type { ActivityService } from './activityService';

export class VisionService {
  private visionRepo: VisionRepository;
  private activityService?: ActivityService;

  constructor(db?: DatabaseConnection, activityService?: ActivityService) {
    this.visionRepo = new VisionRepository(db);
    this.activityService = activityService;
  }

  getVision(accountId: string): Vision | null {
    if (!accountId) throw new BadRequestError('Account ID is required');
    return this.visionRepo.findByAccountId(accountId);
  }

  saveVision(accountId: string, input: CreateVisionInput | UpdateVisionInput): Vision {
    if (!accountId) throw new BadRequestError('Account ID is required');
    if (!input.statement && input.statement !== undefined) {
      throw new BadRequestError('Vision statement cannot be empty');
    }

    const existing = this.visionRepo.findByAccountId(accountId);
    const now = new Date().toISOString();

    const vision: Vision = {
      id: existing ? existing.id : randomUUID(),
      accountId,
      statement: input.statement !== undefined ? input.statement : (existing?.statement || ''),
      principles: input.principles || existing?.principles || [],
      lifeAreas: input.lifeAreas || existing?.lifeAreas || [],
      timeHorizons: input.timeHorizons || existing?.timeHorizons || {},
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now
    };

    this.visionRepo.upsert(vision);

    if (this.activityService) {
      this.activityService.recordEvent({
        accountId,
        eventType: 'GoalUpdated',
        entityId: vision.id,
        source: 'client',
        metadata: { type: 'VisionUpdated', statementLength: vision.statement.length }
      });
    }

    return vision;
  }

  deleteVision(accountId: string): void {
    if (!accountId) throw new BadRequestError('Account ID is required');
    this.visionRepo.deleteByAccountId(accountId);
  }
}
