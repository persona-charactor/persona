import { describe, it, expect, beforeEach } from 'vitest';
import { runStorageMigration } from '../src/core/profile/migration';
import { LocalStorageAdapter } from '../src/core/storage/storageService';

describe('runStorageMigration', () => {
  let storage: LocalStorageAdapter;

  beforeEach(() => {
    storage = new LocalStorageAdapter();
  });

  it('should provision missing identity and link profile during migration', async () => {
    // Simulate legacy storage profile without identityId, updatedAt, or activePersonaId
    await storage.set('profile', {
      id: 'profile_legacy_1',
      schemaVersion: 1,
      displayName: 'Legacy Operative',
      tier: 'free',
      createdAt: '2026-08-01T00:00:00.000Z'
    } as any);
    await storage.set('activePersonaId', 'ronin');

    const modified = await runStorageMigration(storage);
    expect(modified).toBe(true);

    const identity = await storage.get('identity');
    const profile = await storage.get('profile');

    expect(identity).toBeDefined();
    expect(identity.type).toBe('anonymous');
    expect(profile).toBeDefined();
    expect(profile.identityId).toBe(identity.id);
    expect(profile.activePersonaId).toBe('ronin');
  });

  it('should be strictly idempotent on already migrated storage', async () => {
    // Run migration once
    await runStorageMigration(storage);

    // Run again
    const secondRunModified = await runStorageMigration(storage);
    expect(secondRunModified).toBe(false);
  });
});
