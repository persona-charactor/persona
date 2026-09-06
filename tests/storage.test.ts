import { describe, it, expect, beforeEach } from 'vitest';
import { LocalStorageAdapter } from '../src/core/storage/storageService';
import { DEFAULT_STORAGE_DATA } from '../src/core/constants/defaults';

describe('LocalStorageAdapter', () => {
  let adapter: LocalStorageAdapter;

  beforeEach(() => {
    adapter = new LocalStorageAdapter();
  });

  it('should initialize and return default storage data', async () => {
    const data = await adapter.getAll();
    expect(data.version).toBe(1);
    expect(data.activePersonaId).toBe('vigilante');
    expect(data.missions.length).toBeGreaterThan(0);
    expect(data.progression.level).toBe(1);
  });

  it('should get and set individual storage keys', async () => {
    await adapter.set('activePersonaId', 'stoic');
    const updatedPersonaId = await adapter.get('activePersonaId');
    expect(updatedPersonaId).toBe('stoic');
  });

  it('should notify subscribers when values change', async () => {
    let notified = false;
    let receivedChanges: unknown = null;

    const unsubscribe = adapter.subscribe((changes) => {
      notified = true;
      receivedChanges = changes;
    });

    await adapter.set('activePersonaId', 'ronin');
    expect(notified).toBe(true);
    expect(receivedChanges).toEqual({ activePersonaId: 'ronin' });

    unsubscribe();
  });

  it('should reset storage on clear()', async () => {
    await adapter.set('activePersonaId', 'ronin');
    await adapter.clear();
    const data = await adapter.getAll();
    expect(data.activePersonaId).toBe(DEFAULT_STORAGE_DATA.activePersonaId);
  });
});
