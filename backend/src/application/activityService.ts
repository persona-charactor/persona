import { DatabaseConnection, getDatabase } from '../database/connection';
import { ActivityRepository } from '../infrastructure/repositories/activityRepository';
import type { ActivityEvent, ActivityEventType, EventSource } from '../domain/adaptive';

export interface RecordEventInput {
  accountId: string;
  eventType: ActivityEventType;
  entityId: string;
  source?: EventSource;
  metadata?: Record<string, any>;
  timestamp?: string;
}

export class ActivityService {
  private activityRepo: ActivityRepository;

  constructor(db?: DatabaseConnection, activityRepo?: ActivityRepository) {
    this.activityRepo = activityRepo || new ActivityRepository(db || getDatabase());
  }

  recordEvent(input: RecordEventInput): ActivityEvent {
    const event: ActivityEvent = {
      id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      accountId: input.accountId,
      eventType: input.eventType,
      entityId: input.entityId,
      timestamp: input.timestamp || new Date().toISOString(),
      source: input.source || 'client',
      schemaVersion: 1,
      metadata: input.metadata || {},
      createdAt: new Date().toISOString()
    };

    this.activityRepo.recordEvent(event);
    return event;
  }

  recordEvents(inputs: RecordEventInput[]): ActivityEvent[] {
    const events: ActivityEvent[] = inputs.map((input) => ({
      id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      accountId: input.accountId,
      eventType: input.eventType,
      entityId: input.entityId,
      timestamp: input.timestamp || new Date().toISOString(),
      source: input.source || 'client',
      schemaVersion: 1,
      metadata: input.metadata || {},
      createdAt: new Date().toISOString()
    }));

    this.activityRepo.recordEvents(events);
    return events;
  }

  getRecentEvents(
    accountId: string,
    options: {
      limit?: number;
      offset?: number;
      eventType?: ActivityEventType;
      startDate?: string;
      endDate?: string;
    } = {}
  ): ActivityEvent[] {
    return this.activityRepo.findByAccountId(accountId, options);
  }

  getEventCount(
    accountId: string,
    options: {
      eventType?: ActivityEventType;
      startDate?: string;
      endDate?: string;
    } = {}
  ): number {
    return this.activityRepo.countByAccountId(accountId, options);
  }

  purgeActivity(accountId: string): void {
    this.activityRepo.deleteByAccountId(accountId);
  }
}
