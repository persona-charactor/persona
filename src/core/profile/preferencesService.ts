import type { IStorageService } from '../types/storage';
import type {
  UserPreferences,
  AppearancePreferences,
  DashboardPreferences,
  SearchPreferences,
  ClockPreferences,
  QuickLinksPreferences,
  MissionPreferences,
  ProgressionPreferences,
  AccessibilityPreferences,
  AdaptivePreferences
} from '../types/preferences';
import type { LocalProfile } from '../types/profile';
import { DEFAULT_PREFERENCES, DEFAULT_PROFILE } from '../constants/defaults';
import { getStorageService } from '../storage/storageService';

export class PreferencesService {
  private storage: IStorageService;

  constructor(storage?: IStorageService) {
    this.storage = storage || getStorageService();
  }

  async getPreferences(): Promise<UserPreferences> {
    const prefs = await this.storage.get('preferences');
    return prefs || { ...DEFAULT_PREFERENCES };
  }

  async getProfile(): Promise<LocalProfile> {
    const profile = await this.storage.get('profile');
    return profile || { ...DEFAULT_PROFILE };
  }

  async updateProfile(partial: Partial<LocalProfile>): Promise<LocalProfile> {
    const current = await this.getProfile();
    const updated: LocalProfile = {
      ...current,
      ...partial,
      updatedAt: new Date().toISOString()
    };
    await this.storage.set('profile', updated);
    return updated;
  }

  async updateAppearance(partial: Partial<AppearancePreferences>): Promise<UserPreferences> {
    const current = await this.getPreferences();
    const updated: UserPreferences = {
      ...current,
      appearance: { ...current.appearance, ...partial }
    };
    await this.storage.set('preferences', updated);
    return updated;
  }

  async updateDashboard(partial: Partial<DashboardPreferences>): Promise<UserPreferences> {
    const current = await this.getPreferences();
    const updated: UserPreferences = {
      ...current,
      dashboard: { ...current.dashboard, ...partial }
    };
    await this.storage.set('preferences', updated);
    return updated;
  }

  async updateSearch(partial: Partial<SearchPreferences>): Promise<UserPreferences> {
    const current = await this.getPreferences();
    const updated: UserPreferences = {
      ...current,
      search: { ...current.search, ...partial }
    };
    await this.storage.set('preferences', updated);
    return updated;
  }

  async updateClock(partial: Partial<ClockPreferences>): Promise<UserPreferences> {
    const current = await this.getPreferences();
    const updated: UserPreferences = {
      ...current,
      clock: { ...current.clock, ...partial }
    };
    await this.storage.set('preferences', updated);
    return updated;
  }

  async updateQuickLinks(partial: Partial<QuickLinksPreferences>): Promise<UserPreferences> {
    const current = await this.getPreferences();
    const updated: UserPreferences = {
      ...current,
      quickLinks: { ...current.quickLinks, ...partial }
    };
    await this.storage.set('preferences', updated);
    return updated;
  }

  async updateMissions(partial: Partial<MissionPreferences>): Promise<UserPreferences> {
    const current = await this.getPreferences();
    const updated: UserPreferences = {
      ...current,
      missions: { ...current.missions, ...partial }
    };
    await this.storage.set('preferences', updated);
    return updated;
  }

  async updateProgression(partial: Partial<ProgressionPreferences>): Promise<UserPreferences> {
    const current = await this.getPreferences();
    const updated: UserPreferences = {
      ...current,
      progression: { ...current.progression, ...partial }
    };
    await this.storage.set('preferences', updated);
    return updated;
  }

  async updateAccessibility(partial: Partial<AccessibilityPreferences>): Promise<UserPreferences> {
    const current = await this.getPreferences();
    const updated: UserPreferences = {
      ...current,
      accessibility: { ...current.accessibility, ...partial }
    };
    await this.storage.set('preferences', updated);
    return updated;
  }

  async updateAdaptive(partial: Partial<AdaptivePreferences>): Promise<UserPreferences> {
    const current = await this.getPreferences();
    const updated: UserPreferences = {
      ...current,
      adaptive: { ...current.adaptive, ...partial }
    };
    await this.storage.set('preferences', updated);
    return updated;
  }

  async resetSection(section: keyof Omit<UserPreferences, 'version'>): Promise<UserPreferences> {
    const current = await this.getPreferences();
    const defaults = { ...DEFAULT_PREFERENCES };
    const updated: UserPreferences = {
      ...current,
      [section]: defaults[section]
    };
    await this.storage.set('preferences', updated);
    return updated;
  }

  async resetAllPreferences(): Promise<UserPreferences> {
    const reset = { ...DEFAULT_PREFERENCES };
    await this.storage.set('preferences', reset);
    return reset;
  }
}

let instance: PreferencesService | null = null;

export function getPreferencesService(storage?: IStorageService): PreferencesService {
  if (!instance || storage) {
    instance = new PreferencesService(storage);
  }
  return instance;
}
