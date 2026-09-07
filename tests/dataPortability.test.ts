import { describe, it, expect, beforeEach } from 'vitest';
import { DataManager } from '../src/core/profile/dataManager';
import { LocalStorageAdapter } from '../src/core/storage/storageService';

describe('DataManager', () => {
  let storage: LocalStorageAdapter;
  let dataManager: DataManager;

  beforeEach(() => {
    storage = new LocalStorageAdapter();
    dataManager = new DataManager(storage);
  });

  it('should export user data conforming to public PersonaExportV1 specification', async () => {
    await storage.set('activePersonaId', 'stoic');
    const exported = await dataManager.exportUserData();

    expect(exported.format).toBe('persona-export');
    expect(exported.version).toBe(1);
    expect(exported.applicationVersion).toBe('0.7.0');
    expect(exported.identity.type).toBe('anonymous');
    expect(exported.profile.activePersonaId).toBe('stoic');
    expect(exported.preferences).toBeDefined();
    expect(Array.isArray(exported.missions)).toBe(true);
    expect(Array.isArray(exported.quickLinks)).toBe(true);
  });

  it('should generate accurate preview of untrusted export before applying', async () => {
    const rawExport = JSON.stringify({
      format: 'persona-export',
      version: 1,
      applicationVersion: '0.7.0',
      exportedAt: '2026-09-06T12:00:00Z',
      identity: { type: 'anonymous', createdAt: '2026-08-01T00:00:00Z' },
      profile: {
        displayName: 'Marcus',
        tier: 'free',
        activePersonaId: 'stoic',
        createdAt: '2026-08-01T00:00:00Z'
      },
      preferences: {
        appearance: { themeMode: 'dark', preset: 'pure', density: 'compact' }
      },
      quickLinks: [{ id: 'ql-1', title: 'GitHub', url: 'https://github.com' }],
      missions: [
        {
          id: 'm-1',
          title: 'Daily meditation',
          category: 'mindset',
          completed: true,
          createdAt: '2026-09-06T00:00:00Z',
          xpReward: 50,
          personaId: 'stoic'
        }
      ],
      progression: {
        totalXp: 1200,
        level: 4,
        currentStreak: 7,
        longestStreak: 12
      }
    });

    const preview = dataManager.previewImport(rawExport);
    expect(preview.isValid).toBe(true);
    expect(preview.displayName).toBe('Marcus');
    expect(preview.activePersonaId).toBe('stoic');
    expect(preview.missionsCount).toBe(1);
    expect(preview.quickLinksCount).toBe(1);
    expect(preview.level).toBe(4);
    expect(preview.totalXp).toBe(1200);
    expect(preview.currentStreak).toBe(7);
  });

  it('should apply valid import and replace current profile state cleanly', async () => {
    const exportPayload = await dataManager.exportUserData();
    exportPayload.profile.displayName = 'Commander Nova';
    exportPayload.profile.activePersonaId = 'strategist';

    const result = await dataManager.applyImport(JSON.stringify(exportPayload));
    expect(result.success).toBe(true);

    const profile = await storage.get('profile');
    expect(profile.displayName).toBe('Commander Nova');
    expect(profile.activePersonaId).toBe('strategist');
  });

  it('should reset only directives leaving progression and preferences intact', async () => {
    await storage.set('missions', [
      {
        id: 'custom-1',
        title: 'Custom task',
        category: 'focus',
        completed: true,
        createdAt: new Date().toISOString(),
        xpReward: 50,
        personaId: 'vigilante'
      }
    ]);
    await storage.set('progression', {
      totalXp: 999,
      level: 4,
      currentLevelFloorXp: 900,
      nextLevelFloorXp: 1600,
      progressPercent: 14,
      currentStreak: 5,
      longestStreak: 5,
      lastActiveDate: '2026-09-06',
      completedMissionsCount: 10
    });

    await dataManager.resetDirectivesOnly();

    const missions = await storage.get('missions');
    const progression = await storage.get('progression');

    expect(missions.length).toBeGreaterThan(0);
    expect(missions[0]!.id).not.toBe('custom-1'); // Restored to default
    expect(progression.totalXp).toBe(999); // Progression preserved!
  });
});
