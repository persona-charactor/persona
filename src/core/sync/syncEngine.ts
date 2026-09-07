import type { IStorageService } from '../types/storage';
import { getStorageService } from '../storage/storageService';
import { ApiClient, getApiClient } from '../api/apiClient';
import { ClientAuthService, getClientAuthService } from '../auth/authService';
import { SyncQueue, syncQueue } from './syncQueue';
import type { Mission } from '../types/mission';

export type SyncStatus = 'synced' | 'syncing' | 'offline' | 'pending' | 'error';
export type SyncStatusListener = (status: SyncStatus, lastSyncedAt: string | null) => void;

export class SyncEngine {
  private storage: IStorageService;
  private apiClient: ApiClient;
  private authService: ClientAuthService;
  private queue: SyncQueue;
  private status: SyncStatus = 'synced';
  private lastSyncedAt: string | null = null;
  private listeners = new Set<SyncStatusListener>();
  private syncInProgress = false;

  constructor(
    storage?: IStorageService,
    apiClient?: ApiClient,
    authService?: ClientAuthService,
    queue?: SyncQueue
  ) {
    this.storage = storage || getStorageService();
    this.apiClient = apiClient || getApiClient();
    this.authService = authService || getClientAuthService(this.storage);
    this.queue = queue || syncQueue;

    this.initNetworkListeners();
  }

  getStatus(): SyncStatus {
    return this.status;
  }

  getLastSyncedAt(): string | null {
    return this.lastSyncedAt;
  }

  subscribe(listener: SyncStatusListener): () => void {
    this.listeners.add(listener);
    listener(this.status, this.lastSyncedAt);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /**
   * Executes a full synchronization run:
   * 1. Pushes pending local queue operations to cloud.
   * 2. Pulls canonical cloud state and merges into local cache.
   */
  async syncNow(): Promise<boolean> {
    if (this.syncInProgress) return false;

    // Only authenticated sessions sync with cloud
    if (this.authService.getState() !== 'authenticated') {
      this.updateStatus('synced');
      return true;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      this.updateStatus('offline');
      return false;
    }

    this.syncInProgress = true;
    this.updateStatus('syncing');

    try {
      const pendingOps = this.queue.getPending();

      const response = await this.apiClient.syncBatch({
        push: pendingOps.length > 0 ? { operations: pendingOps } : undefined,
        pull: true
      });

      // Clear successfully processed operations from queue
      if (response.pushResult?.processedIds && response.pushResult.processedIds.length > 0) {
        this.queue.remove(response.pushResult.processedIds);
      }

      // Merge pulled state into local storage
      if (response.pullResult) {
        const pull = response.pullResult;

        if (pull.profile) {
          const currentProfile = await this.storage.get('profile');
          await this.storage.set('profile', {
            ...currentProfile,
            displayName: pull.profile.displayName,
            tier: (pull.profile.tier === 'pro' || pull.profile.tier === 'supporter' ? 'premium' : 'free'),
            activePersonaId: pull.profile.activePersonaId,
            updatedAt: pull.profile.updatedAt
          });
        }

        if (pull.progression) {
          await this.storage.set('progression', {
            totalXp: pull.progression.totalXp,
            level: pull.progression.level,
            currentLevelFloorXp: pull.progression.currentLevelFloorXp,
            nextLevelFloorXp: pull.progression.nextLevelFloorXp,
            progressPercent: pull.progression.progressPercent,
            currentStreak: pull.progression.currentStreak,
            longestStreak: pull.progression.longestStreak,
            lastActiveDate: pull.progression.lastActiveDate,
            completedMissionsCount: pull.progression.completedMissionsCount
          });
        }

        if (pull.missions && pull.missions.length > 0) {
          const localMissions = (await this.storage.get('missions')) || [];
          const localMap = new Map(localMissions.map((m) => [m.id, m]));

          for (const cm of pull.missions) {
            const mapped: Mission = {
              id: cm.clientMissionId,
              title: cm.title,
              description: cm.description,
              category: cm.category,
              completed: cm.completed,
              completedAt: cm.completedAt,
              createdAt: cm.createdAt,
              xpReward: cm.xpReward,
              personaId: cm.personaId,
              isDailyPreset: cm.isDailyPreset
            };
            localMap.set(mapped.id, mapped);
          }

          await this.storage.set('missions', Array.from(localMap.values()));
        }

        if (pull.preferences && typeof pull.preferences === 'object') {
          const currentPrefs = await this.storage.get('preferences');
          await this.storage.set('preferences', {
            ...currentPrefs,
            ...(pull.preferences as any)
          });
        }
      }

      this.lastSyncedAt = response.serverTimestamp || new Date().toISOString();
      this.updateStatus('synced');
      return true;
    } catch {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        this.updateStatus('offline');
      } else {
        this.updateStatus('error');
      }
      return false;
    } finally {
      this.syncInProgress = false;
    }
  }

  private updateStatus(newStatus: SyncStatus): void {
    this.status = newStatus;
    for (const listener of this.listeners) {
      listener(this.status, this.lastSyncedAt);
    }
  }

  private initNetworkListeners(): void {
    if (typeof window === 'undefined') return;

    window.addEventListener('online', () => {
      this.updateStatus('pending');
      void this.syncNow();
    });

    window.addEventListener('offline', () => {
      this.updateStatus('offline');
    });
  }
}

let syncEngineSingleton: SyncEngine | null = null;

export function getSyncEngine(
  storage?: IStorageService,
  apiClient?: ApiClient,
  authService?: ClientAuthService,
  queue?: SyncQueue
): SyncEngine {
  if (!syncEngineSingleton) {
    syncEngineSingleton = new SyncEngine(storage, apiClient, authService, queue);
  }
  return syncEngineSingleton;
}
