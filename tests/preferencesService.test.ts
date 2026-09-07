import { describe, it, expect, beforeEach } from 'vitest';
import { PreferencesService } from '../src/core/profile/preferencesService';
import { LocalStorageAdapter } from '../src/core/storage/storageService';
import { DEFAULT_PREFERENCES } from '../src/core/constants/defaults';

describe('PreferencesService', () => {
  let storage: LocalStorageAdapter;
  let service: PreferencesService;

  beforeEach(() => {
    storage = new LocalStorageAdapter();
    service = new PreferencesService(storage);
  });

  it('should return default preferences when none are stored', async () => {
    const prefs = await service.getPreferences();
    expect(prefs.version).toBe(1);
    expect(prefs.appearance.themeMode).toBe('persona_default');
    expect(prefs.dashboard.showClock).toBe(true);
    expect(prefs.search.provider).toBe('google');
  });

  it('should update appearance preferences partially and persist', async () => {
    await service.updateAppearance({
      themeMode: 'light',
      environmentIntensity: 'immersive'
    });

    const updated = await service.getPreferences();
    expect(updated.appearance.themeMode).toBe('light');
    expect(updated.appearance.environmentIntensity).toBe('immersive');
    // Unmodified values should remain intact
    expect(updated.appearance.density).toBe('comfortable');
  });

  it('should update dashboard section toggles', async () => {
    await service.updateDashboard({
      showQuickLinks: false,
      showPrinciples: false
    });

    const updated = await service.getPreferences();
    expect(updated.dashboard.showQuickLinks).toBe(false);
    expect(updated.dashboard.showPrinciples).toBe(false);
    expect(updated.dashboard.showClock).toBe(true);
  });

  it('should update clock preferences', async () => {
    await service.updateClock({ format: '12h', showSeconds: true });
    const updated = await service.getPreferences();
    expect(updated.clock.format).toBe('12h');
    expect(updated.clock.showSeconds).toBe(true);
  });

  it('should reset an individual section back to default', async () => {
    await service.updateAppearance({ themeMode: 'light', density: 'compact' });
    let prefs = await service.getPreferences();
    expect(prefs.appearance.themeMode).toBe('light');

    await service.resetSection('appearance');
    prefs = await service.getPreferences();
    expect(prefs.appearance.themeMode).toBe(DEFAULT_PREFERENCES.appearance.themeMode);
    expect(prefs.appearance.density).toBe(DEFAULT_PREFERENCES.appearance.density);
  });

  it('should reset all preferences without touching other storage entities', async () => {
    // Set custom mission in storage
    const customMission = {
      id: 'm-test-1',
      title: 'Test mission',
      category: 'focus' as const,
      completed: true,
      createdAt: '2026-09-06T00:00:00Z',
      xpReward: 50,
      personaId: 'vigilante'
    };
    await storage.set('missions', [customMission]);

    // Mutate preferences
    await service.updateAppearance({ themeMode: 'light' });
    await service.updateSearch({ provider: 'duckduckgo' });

    // Reset all preferences
    await service.resetAllPreferences();

    const prefs = await service.getPreferences();
    expect(prefs.appearance.themeMode).toBe('persona_default');
    expect(prefs.search.provider).toBe('google');

    // Verify missions are completely intact
    const missions = await storage.get('missions');
    expect(missions).toHaveLength(1);
    expect(missions[0]!.id).toBe('m-test-1');
  });
});
