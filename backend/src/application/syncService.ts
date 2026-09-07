import { randomUUID } from 'node:crypto';
import { DatabaseConnection, getDatabase } from '../database/connection';
import { ProfileRepository } from '../infrastructure/repositories/profileRepository';
import { PreferencesRepository } from '../infrastructure/repositories/preferencesRepository';
import { MissionRepository } from '../infrastructure/repositories/missionRepository';
import { ProgressionRepository } from '../infrastructure/repositories/progressionRepository';
import { SyncRepository } from '../infrastructure/repositories/syncRepository';
import { CloudProgressionService } from './progressionService';
import type {
  SyncPushRequest,
  SyncPushResponse,
  SyncPullResponse,
  SyncBatchRequest,
  SyncBatchResponse,
  SyncConflict,
  SyncOperation
} from '../domain/sync';
import type { CloudMission } from '../domain/missions';

export class SyncService {
  private db: DatabaseConnection;
  private profileRepo: ProfileRepository;
  private preferencesRepo: PreferencesRepository;
  private missionRepo: MissionRepository;
  private progressionRepo: ProgressionRepository;
  private syncRepo: SyncRepository;
  private progressionSvc: CloudProgressionService;

  constructor(
    db?: DatabaseConnection,
    profileRepo?: ProfileRepository,
    preferencesRepo?: PreferencesRepository,
    missionRepo?: MissionRepository,
    progressionRepo?: ProgressionRepository,
    syncRepo?: SyncRepository,
    progressionSvc?: CloudProgressionService
  ) {
    this.db = db || getDatabase();
    this.profileRepo = profileRepo || new ProfileRepository(this.db);
    this.preferencesRepo = preferencesRepo || new PreferencesRepository(this.db);
    this.missionRepo = missionRepo || new MissionRepository(this.db);
    this.progressionRepo = progressionRepo || new ProgressionRepository(this.db);
    this.syncRepo = syncRepo || new SyncRepository(this.db);
    this.progressionSvc = progressionSvc || new CloudProgressionService(this.db, this.progressionRepo);
  }

  /**
   * Pushes a batch of synchronization operations to cloud storage.
   * Enforces idempotency via operation IDs.
   */
  async push(accountId: string, request: SyncPushRequest): Promise<SyncPushResponse> {
    const processedIds: string[] = [];
    const conflicts: SyncConflict[] = [];
    const serverTimestamp = new Date().toISOString();

    for (const op of request.operations) {
      // Idempotency check: if this operation ID was already processed, skip execution
      if (this.syncRepo.hasProcessedOperation(op.id)) {
        processedIds.push(op.id);
        continue;
      }

      try {
        this.db.transaction(() => {
          this.applyOperation(accountId, op, serverTimestamp);
          this.syncRepo.recordOperation({
            id: `synclog_${randomUUID().replace(/-/g, '')}`,
            account_id: accountId,
            operation_id: op.id,
            entity_type: op.entityType,
            entity_id: op.entityId,
            operation: op.operation,
            payload_json: JSON.stringify(op.payload),
            status: 'applied',
            created_at: serverTimestamp
          });
        });

        processedIds.push(op.id);
      } catch (err) {
        conflicts.push({
          entityType: op.entityType,
          entityId: op.entityId,
          resolution: 'server_wins',
          reason: err instanceof Error ? err.message : 'Failed to apply operation'
        });
      }
    }

    return {
      processedIds,
      conflicts,
      serverTimestamp
    };
  }

  /**
   * Pulls canonical cloud state for the authenticated user.
   */
  async pull(accountId: string): Promise<SyncPullResponse> {
    const serverTimestamp = new Date().toISOString();

    const profile = this.profileRepo.findByAccountId(accountId);
    const prefRecord = this.preferencesRepo.findByAccountId(accountId);
    const missions = this.missionRepo.findByAccountId(accountId);
    const progression = await this.progressionSvc.getProgression(accountId);

    let preferences: unknown = null;
    if (prefRecord) {
      try {
        preferences = JSON.parse(prefRecord.preferencesJson);
      } catch {
        preferences = null;
      }
    }

    return {
      profile: profile
        ? {
            id: profile.id,
            accountId: profile.accountId,
            displayName: profile.displayName,
            tier: profile.tier,
            activePersonaId: profile.activePersonaId,
            createdAt: profile.createdAt,
            updatedAt: profile.updatedAt
          }
        : null,
      preferences,
      missions: missions.map((m) => ({
        id: m.id,
        clientMissionId: m.clientMissionId,
        title: m.title,
        description: m.description,
        category: m.category,
        completed: m.completed,
        completedAt: m.completedAt,
        createdAt: m.createdAt,
        updatedAt: m.updatedAt,
        xpReward: m.xpReward,
        personaId: m.personaId,
        isDailyPreset: m.isDailyPreset
      })),
      progression,
      serverTimestamp
    };
  }

  /**
   * Atomic batch push followed by pull.
   */
  async batch(accountId: string, request: SyncBatchRequest): Promise<SyncBatchResponse> {
    const serverTimestamp = new Date().toISOString();
    let pushResult: SyncPushResponse | undefined;

    if (request.push && request.push.operations && request.push.operations.length > 0) {
      pushResult = await this.push(accountId, request.push);
    }

    let pullResult: SyncPullResponse | undefined;
    if (request.pull !== false) {
      pullResult = await this.pull(accountId);
    }

    return {
      pushResult,
      pullResult,
      serverTimestamp
    };
  }

  private applyOperation(accountId: string, op: SyncOperation, timestamp: string): void {
    const payload = op.payload as Record<string, unknown>;

    switch (op.entityType) {
      case 'profile': {
        const existing = this.profileRepo.findByAccountId(accountId);
        if (existing) {
          if (payload['displayName']) existing.displayName = String(payload['displayName']);
          if (payload['activePersonaId']) existing.activePersonaId = String(payload['activePersonaId']);
          existing.updatedAt = timestamp;
          this.profileRepo.update(existing);
        }
        break;
      }

      case 'preferences': {
        this.preferencesRepo.save(accountId, JSON.stringify(payload), timestamp);
        break;
      }

      case 'mission': {
        if (op.operation === 'delete') {
          this.missionRepo.delete(accountId, op.entityId);
        } else {
          const mission: CloudMission = {
            id: `mis_${randomUUID().replace(/-/g, '')}`,
            accountId,
            clientMissionId: op.entityId,
            title: String(payload['title'] || 'Mission'),
            description: payload['description'] ? String(payload['description']) : undefined,
            category: (payload['category'] as CloudMission['category']) || 'daily',
            completed: Boolean(payload['completed']),
            completedAt: payload['completedAt'] ? String(payload['completedAt']) : undefined,
            xpReward: Number(payload['xpReward']) || 50,
            personaId: String(payload['personaId'] || 'vigilante'),
            isDailyPreset: Boolean(payload['isDailyPreset']),
            createdAt: String(payload['createdAt'] || timestamp),
            updatedAt: timestamp
          };
          this.missionRepo.upsert(mission);
        }
        break;
      }

      case 'progression': {
        // Monotonic progression resolution
        void this.progressionSvc.updateProgression(accountId, {
          totalXp: Number(payload['totalXp']) || 0,
          claimedLevel: Number(payload['level']),
          currentStreak: Number(payload['currentStreak']),
          longestStreak: Number(payload['longestStreak']),
          lastActiveDate: payload['lastActiveDate'] ? String(payload['lastActiveDate']) : undefined,
          completedMissionsCount: Number(payload['completedMissionsCount'])
        });
        break;
      }
    }
  }
}
