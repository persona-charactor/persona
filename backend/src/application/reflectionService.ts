import { randomUUID } from 'node:crypto';
import { DatabaseConnection } from '../database/connection';
import { ReflectionRepository } from '../infrastructure/repositories/reflectionRepository';
import { BadRequestError } from '../domain/errors';
import type { Reflection, ReflectionPeriod, CreateReflectionInput } from '../domain/reflection';
import type { ActivityService } from './activityService';

export class ReflectionService {
  private reflectionRepo: ReflectionRepository;
  private activityService?: ActivityService;

  constructor(db?: DatabaseConnection, activityService?: ActivityService) {
    this.reflectionRepo = new ReflectionRepository(db);
    this.activityService = activityService;
  }

  getReflections(accountId: string, period?: ReflectionPeriod): Reflection[] {
    if (!accountId) throw new BadRequestError('Account ID is required');
    return this.reflectionRepo.findByAccountId(accountId, period);
  }

  getReflection(accountId: string, period: ReflectionPeriod, periodKey: string): Reflection | null {
    if (!accountId) throw new BadRequestError('Account ID is required');
    if (!period || !periodKey) throw new BadRequestError('Period and periodKey are required');
    return this.reflectionRepo.findByPeriodKey(accountId, period, periodKey);
  }

  saveReflection(accountId: string, input: CreateReflectionInput): Reflection {
    if (!accountId) throw new BadRequestError('Account ID is required');
    if (!input.period || !input.periodKey) {
      throw new BadRequestError('Period and periodKey are required');
    }

    const existing = this.reflectionRepo.findByPeriodKey(accountId, input.period, input.periodKey);
    const now = new Date().toISOString();

    const reflection: Reflection = {
      id: existing ? existing.id : randomUUID(),
      accountId,
      period: input.period,
      periodKey: input.periodKey,
      wins: input.wins || existing?.wins || [],
      challenges: input.challenges || existing?.challenges || [],
      learnings: input.learnings || existing?.learnings || [],
      nextFocus: input.nextFocus || existing?.nextFocus || [],
      notes: input.notes !== undefined ? input.notes : existing?.notes,
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now
    };

    this.reflectionRepo.upsert(reflection);

    if (this.activityService) {
      this.activityService.recordEvent({
        accountId,
        eventType: 'DailyPlanCompleted',
        entityId: reflection.id,
        source: 'client',
        metadata: { period: input.period, periodKey: input.periodKey }
      });
    }

    return reflection;
  }

  deleteReflections(accountId: string): void {
    if (!accountId) throw new BadRequestError('Account ID is required');
    this.reflectionRepo.deleteByAccountId(accountId);
  }
}
