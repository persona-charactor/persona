import { describe, it, expect, beforeEach } from 'vitest';
import { DatabaseConnection, resetDatabaseForTesting } from '../backend/src/database/connection';
import { MigrationRunner } from '../backend/src/database/migrations/migrationRunner';
import { AuthService } from '../backend/src/application/authService';
import { CloudProfileService } from '../backend/src/application/profileService';
import { CloudProgressionService } from '../backend/src/application/progressionService';
import { SyncService } from '../backend/src/application/syncService';
import type { PersonaExportV1 } from '../src/core/types/profile';

describe('Application Services & Integration', () => {
  let db: DatabaseConnection;
  let authService: AuthService;
  let profileService: CloudProfileService;
  let progressionService: CloudProgressionService;
  let syncService: SyncService;

  beforeEach(() => {
    db = resetDatabaseForTesting();
    const runner = new MigrationRunner(db);
    runner.runMigrations();

    authService = new AuthService(db);
    profileService = new CloudProfileService(db);
    progressionService = new CloudProgressionService(db);
    syncService = new SyncService(db);
  });

  describe('AuthService & Anonymous Migration (Task 14 & 15)', () => {
    it('should register a new account and return token', async () => {
      const result = await authService.signup('hero@example.com', 'SecurePass123!', 'Vigilante User');

      expect(result.token).toBeDefined();
      expect(result.account.email).toBe('hero@example.com');
      expect(result.profile.displayName).toBe('Vigilante User');
      expect(result.profile.tier).toBe('free');
    });

    it('should prevent duplicate account creation with same email', async () => {
      await authService.signup('hero@example.com', 'SecurePass123!');
      await expect(authService.signup('hero@example.com', 'AnotherPass123!')).rejects.toThrow();
    });

    it('should preserve existing anonymous XP, streak, and missions during migration', async () => {
      const mockAnonymousExport: PersonaExportV1 = {
        format: 'persona-export',
        version: 1,
        exportedAt: '2026-09-06T12:00:00Z',
        applicationVersion: '0.7.0',
        identity: {
          type: 'anonymous',
          createdAt: '2026-08-01T00:00:00Z'
        },
        profile: {
          displayName: 'Shadow Hunter',
          tier: 'free',
          activePersonaId: 'ronin',
          createdAt: '2026-08-01T00:00:00Z'
        },
        preferences: {} as any,
        missions: [
          {
            id: 'local_mis_1',
            title: 'Master the Katana',
            category: 'craft',
            completed: true,
            completedAt: '2026-09-05T10:00:00Z',
            createdAt: '2026-09-05T08:00:00Z',
            xpReward: 100,
            personaId: 'ronin'
          }
        ],
        progression: {
          totalXp: 900, // Level 4
          level: 4,
          currentLevelFloorXp: 900,
          nextLevelFloorXp: 1600,
          progressPercent: 0,
          currentStreak: 5,
          longestStreak: 12,
          lastActiveDate: '2026-09-05',
          completedMissionsCount: 9
        },
        quickLinks: [],
        customPersonas: []
      };

      const result = await authService.signup(
        'ronin@example.com',
        'SecretRoninKey123!',
        'Default',
        'vigilante',
        mockAnonymousExport
      );

      expect(result.profile.displayName).toBe('Shadow Hunter');
      expect(result.profile.activePersonaId).toBe('ronin');

      // Verify progression preserved in DB
      const cloudProg = await progressionService.getProgression(result.account.id);
      expect(cloudProg.totalXp).toBe(900);
      expect(cloudProg.level).toBe(4);
      expect(cloudProg.currentStreak).toBe(5);
      expect(cloudProg.longestStreak).toBe(12);

      // Verify missions pulled via sync
      const pulled = await syncService.pull(result.account.id);
      expect(pulled.missions).toHaveLength(1);
      expect(pulled.missions[0]!.title).toBe('Master the Katana');
      expect(pulled.missions[0]!.completed).toBe(true);
    });
  });

  describe('CloudProgressionService (Task 36)', () => {
    it('should validate and enforce mathematical leveling curve', async () => {
      const signup = await authService.signup('level@example.com', 'Password123!');
      const accountId = signup.account.id;

      // Update XP to 400 (Level 3)
      const updated = await progressionService.updateProgression(accountId, {
        totalXp: 400,
        claimedLevel: 99 // Artificially forged client level
      });

      // Server enforces actual formula Level 3
      expect(updated.level).toBe(3);
      expect(updated.totalXp).toBe(400);
      expect(updated.currentLevelFloorXp).toBe(400);
      expect(updated.nextLevelFloorXp).toBe(900);
    });

    it('should enforce XP monotonicity (prevent XP loss)', async () => {
      const signup = await authService.signup('mono@example.com', 'Password123!');
      const accountId = signup.account.id;

      await progressionService.updateProgression(accountId, { totalXp: 500 });
      // Client attempts to send a lower XP
      const attemptLower = await progressionService.updateProgression(accountId, { totalXp: 200 });

      expect(attemptLower.totalXp).toBe(500);
    });
  });

  describe('SyncService & Idempotency (Task 18 & 19)', () => {
    it('should handle sync push idempotently without duplicating missions', async () => {
      const signup = await authService.signup('sync@example.com', 'Password123!');
      const accountId = signup.account.id;

      const opId = 'op_unique_12345';
      const pushReq = {
        operations: [
          {
            id: opId,
            entityType: 'mission' as const,
            entityId: 'client_m_1',
            operation: 'create' as const,
            payload: {
              title: 'Morning Meditation',
              category: 'discipline',
              completed: false,
              xpReward: 50,
              personaId: 'stoic'
            },
            clientTimestamp: '2026-09-06T10:00:00Z'
          }
        ]
      };

      // Push once
      const res1 = await syncService.push(accountId, pushReq);
      expect(res1.processedIds).toContain(opId);

      // Push second time (same operation ID)
      const res2 = await syncService.push(accountId, pushReq);
      expect(res2.processedIds).toContain(opId);

      // Verify mission exists only once in DB
      const pull = await syncService.pull(accountId);
      expect(pull.missions).toHaveLength(1);
      expect(pull.missions[0]!.title).toBe('Morning Meditation');
    });
  });

  describe('Account Deletion (Task 53)', () => {
    it('should delete account and cascade delete all profile data with explicit confirmation', async () => {
      const signup = await authService.signup('delete_me@example.com', 'Password123!');
      const accountId = signup.account.id;

      // Bad confirmation
      await expect(profileService.deleteAccount(accountId, 'wrong')).rejects.toThrow();

      // Explicit confirmation
      await profileService.deleteAccount(accountId, 'DELETE MY CLOUD ACCOUNT');

      await expect(profileService.getProfile(accountId)).rejects.toThrow();
    });
  });
});
