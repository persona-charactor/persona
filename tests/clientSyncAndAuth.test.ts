import { describe, it, expect, beforeEach } from 'vitest';
import { SyncQueue } from '../src/core/sync/syncQueue';
import { ClientAuthService } from '../src/core/auth/authService';
import { SyncEngine } from '../src/core/sync/syncEngine';
import { LocalStorageAdapter } from '../src/core/storage/storageService';
import type { ApiClient } from '../src/core/api/apiClient';

describe('Frontend Client: SyncQueue, ClientAuthService & SyncEngine', () => {
  let storage: LocalStorageAdapter;
  let queue: SyncQueue;

  beforeEach(() => {
    storage = new LocalStorageAdapter();
    queue = new SyncQueue();
    queue.clear();
  });

  describe('SyncQueue (Task 18)', () => {
    it('should enqueue operations with unique IDs and client timestamps', () => {
      const op = queue.enqueue('mission', 'm_123', 'create', { title: 'Test' });

      expect(op.id).toBeDefined();
      expect(op.entityType).toBe('mission');
      expect(op.entityId).toBe('m_123');
      expect(op.clientTimestamp).toBeDefined();

      const pending = queue.getPending();
      expect(pending).toHaveLength(1);
      expect(pending[0]!.id).toBe(op.id);
    });

    it('should remove processed operations by ID', () => {
      const op1 = queue.enqueue('mission', 'm_1', 'create', { title: 'M1' });
      const op2 = queue.enqueue('mission', 'm_2', 'create', { title: 'M2' });

      expect(queue.getPending()).toHaveLength(2);

      queue.remove([op1.id]);
      const remaining = queue.getPending();
      expect(remaining).toHaveLength(1);
      expect(remaining[0]!.id).toBe(op2.id);
    });
  });

  describe('ClientAuthService (Task 23 & 24)', () => {
    it('should initialize with anonymous state when no session stored', async () => {
      const authService = new ClientAuthService(storage);
      const state = await authService.init();

      expect(state).toBe('anonymous');
      expect(authService.getSession()).toBeNull();
    });

    it('should sign up and persist session', async () => {
      const mockApiClient: Partial<ApiClient> = {
        signup: async () => ({
          token: 'jwt_mock_token_123',
          account: {
            id: 'acc_test_1',
            email: 'test@example.com',
            status: 'active',
            createdAt: '2026-09-06T00:00:00Z'
          },
          profile: {
            id: 'prof_test_1',
            accountId: 'acc_test_1',
            displayName: 'Operative Test',
            tier: 'free',
            activePersonaId: 'vigilante',
            createdAt: '2026-09-06T00:00:00Z',
            updatedAt: '2026-09-06T00:00:00Z'
          }
        })
      };

      const authService = new ClientAuthService(storage, mockApiClient as ApiClient);
      const session = await authService.signup('test@example.com', 'Pass1234!', 'Operative Test');

      expect(session.token).toBe('jwt_mock_token_123');
      expect(authService.getState()).toBe('authenticated');
      expect(await authService.getToken()).toBe('jwt_mock_token_123');

      // Logout should transition to anonymous without destroying local storage profile
      await authService.logout();
      expect(authService.getState()).toBe('anonymous');
      expect(await authService.getToken()).toBeNull();

      const localProfile = await storage.get('profile');
      expect(localProfile).toBeDefined();
    });
  });

  describe('SyncEngine (Tasks 17, 21, 22)', () => {
    it('should stay synced and idle when user is anonymous', async () => {
      const authService = new ClientAuthService(storage);
      const syncEngine = new SyncEngine(storage, undefined, authService, queue);

      const result = await syncEngine.syncNow();
      expect(result).toBe(true);
      expect(syncEngine.getStatus()).toBe('synced');
    });

    it('should push queued operations and merge pulled state when authenticated', async () => {
      let batchCalled = false;

      const mockApiClient: Partial<ApiClient> = {
        syncBatch: async (req) => {
          batchCalled = true;
          return {
            pushResult: {
              processedIds: req.push?.operations.map((o) => o.id) || [],
              conflicts: [],
              serverTimestamp: '2026-09-06T14:00:00Z'
            },
            pullResult: {
              profile: {
                id: 'prof_1',
                accountId: 'acc_1',
                displayName: 'Cloud Master',
                tier: 'pro',
                activePersonaId: 'stoic',
                createdAt: '2026-09-06T00:00:00Z',
                updatedAt: '2026-09-06T14:00:00Z'
              },
              preferences: null,
              missions: [
                {
                  id: 'mis_server_1',
                  clientMissionId: 'cm_100',
                  title: 'Cloud Synced Mission',
                  category: 'discipline',
                  completed: true,
                  completedAt: '2026-09-06T13:00:00Z',
                  createdAt: '2026-09-06T12:00:00Z',
                  updatedAt: '2026-09-06T13:00:00Z',
                  xpReward: 100,
                  personaId: 'stoic',
                  isDailyPreset: false
                }
              ],
              progression: {
                totalXp: 1600, // Level 5
                level: 5,
                currentLevelFloorXp: 1600,
                nextLevelFloorXp: 2500,
                progressPercent: 0,
                currentStreak: 7,
                longestStreak: 15,
                lastActiveDate: '2026-09-06',
                completedMissionsCount: 14,
                updatedAt: '2026-09-06T14:00:00Z'
              },
              serverTimestamp: '2026-09-06T14:00:00Z'
            },
            serverTimestamp: '2026-09-06T14:00:00Z'
          };
        }
      };

      const mockAuthService: Partial<ClientAuthService> = {
        getState: () => 'authenticated'
      };

      queue.enqueue('mission', 'cm_local', 'create', { title: 'Local Quest' });
      expect(queue.getPending()).toHaveLength(1);

      const syncEngine = new SyncEngine(
        storage,
        mockApiClient as ApiClient,
        mockAuthService as ClientAuthService,
        queue
      );

      const success = await syncEngine.syncNow();
      expect(success).toBe(true);
      expect(batchCalled).toBe(true);
      expect(syncEngine.getStatus()).toBe('synced');
      expect(queue.getPending()).toHaveLength(0); // Queued item was cleared

      // Verify merged data in storage
      const updatedProfile = await storage.get('profile');
      expect(updatedProfile.displayName).toBe('Cloud Master');
      expect(updatedProfile.activePersonaId).toBe('stoic');

      const updatedProg = await storage.get('progression');
      expect(updatedProg.totalXp).toBe(1600);
      expect(updatedProg.level).toBe(5);

      const updatedMissions = await storage.get('missions');
      expect(updatedMissions.some((m) => m.id === 'cm_100')).toBe(true);
    });
  });
});
