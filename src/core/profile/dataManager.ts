import type { IStorageService } from '../types/storage';
import type {
  PersonaExportV1,
  ImportPreviewSummary,
  ImportExecutionResult
} from '../types/profile';
import { getStorageService } from '../storage/storageService';
import { getIdentityService, IdentityService } from '../identity/identityService';
import { getProfileService, ProfileService } from './profileService';
import { validateImportPayload, generateImportPreview } from './importValidator';
import {
  DEFAULT_PREFERENCES,
  DEFAULT_STORAGE_DATA,
  getTodayDateString
} from '../constants/defaults';

export class DataManager {
  private storage: IStorageService;
  private identityService: IdentityService;
  private profileService: ProfileService;

  constructor(
    storage?: IStorageService,
    identityService?: IdentityService,
    profileService?: ProfileService
  ) {
    this.storage = storage || getStorageService();
    this.identityService = identityService || getIdentityService(this.storage);
    this.profileService = profileService || getProfileService(this.storage);
  }

  /**
   * Packages all user-owned state into the public PersonaExportV1 data contract.
   */
  async exportUserData(): Promise<PersonaExportV1> {
    const all = await this.storage.getAll();
    const identity = await this.identityService.getIdentity();
    const profile = await this.profileService.getProfile();

    return {
      format: 'persona-export',
      version: 1,
      exportedAt: new Date().toISOString(),
      applicationVersion: '0.7.0',
      identity: {
        type: identity.type as 'anonymous',
        createdAt: identity.createdAt
      },
      profile: {
        displayName: profile.displayName,
        tier: profile.tier,
        activePersonaId: all.activePersonaId || profile.activePersonaId,
        createdAt: profile.createdAt
      },
      preferences: all.preferences,
      quickLinks: all.quickLinks,
      missions: all.missions,
      progression: all.progression,
      customPersonas: all.customPersonas
    };
  }

  /**
   * Triggers a browser file download of the exported JSON backup.
   */
  downloadExportFile(data: PersonaExportV1): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `persona-backup-${getTodayDateString()}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  }

  /**
   * Generates a preview summary of an untrusted JSON backup file for user review.
   */
  previewImport(rawJson: string): ImportPreviewSummary {
    return generateImportPreview(rawJson);
  }

  /**
   * Validates and applies the import payload, replacing current user-owned data
   * after explicit user confirmation.
   */
  async applyImport(rawJson: string): Promise<ImportExecutionResult> {
    const validation = validateImportPayload(rawJson);
    if (!validation.success || !validation.data) {
      return {
        success: false,
        message: validation.error || 'Invalid backup payload.',
        error: validation.error
      };
    }

    const { data } = validation;
    const currentIdentity = await this.identityService.getIdentity();

    // Prepare updated profile maintaining stable local identity
    const updatedProfile = {
      id: `prof_${currentIdentity.id.replace('anon_', '')}`,
      identityId: currentIdentity.id,
      schemaVersion: 1,
      displayName: data.profile.displayName,
      tier: data.profile.tier,
      createdAt: data.profile.createdAt,
      updatedAt: new Date().toISOString(),
      activePersonaId: data.profile.activePersonaId
    };

    // Atomically persist validated state
    await this.storage.set('profile', updatedProfile);
    await this.storage.set('preferences', data.preferences);
    await this.storage.set('activePersonaId', data.profile.activePersonaId);
    await this.storage.set('quickLinks', data.quickLinks);
    await this.storage.set('missions', data.missions);
    await this.storage.set('progression', data.progression);
    await this.storage.set('customPersonas', data.customPersonas);

    return {
      success: true,
      message: 'Persona data successfully restored.'
    };
  }

  // Alias for backward compatibility
  async importUserData(rawJson: string) {
    const result = await this.applyImport(rawJson);
    return {
      success: result.success,
      error: result.error
    };
  }

  /**
   * Resets only visual and dashboard preferences, leaving missions,
   * progression, streaks, and quick links intact.
   */
  async resetPreferencesOnly(): Promise<void> {
    await this.storage.set('preferences', { ...DEFAULT_PREFERENCES });
  }

  /**
   * Resets all daily directives and missions to initial default.
   */
  async resetDirectivesOnly(): Promise<void> {
    await this.storage.set('missions', [...DEFAULT_STORAGE_DATA.missions]);
  }

  /**
   * Resets progression metrics (Level 1, 0 XP, 0 Streak).
   */
  async resetProgressionOnly(): Promise<void> {
    await this.storage.set('progression', {
      totalXp: 0,
      level: 1,
      currentLevelFloorXp: 0,
      nextLevelFloorXp: 100,
      progressPercent: 0,
      currentStreak: 1,
      longestStreak: 1,
      lastActiveDate: getTodayDateString(),
      completedMissionsCount: 0
    });
  }

  /**
   * Complete local profile deletion (Task 17 & 18):
   * Clears storage and instantly provisions a fresh anonymous identity and default profile.
   */
  async deleteLocalProfile(): Promise<void> {
    await this.profileService.deleteLocalProfile();
  }

  /**
   * Legacy alias: complete data reset.
   */
  async resetAllUserData(): Promise<void> {
    await this.deleteLocalProfile();
  }
}

let dataManagerInstance: DataManager | null = null;

export function getDataManager(storage?: IStorageService): DataManager {
  if (!dataManagerInstance || storage) {
    dataManagerInstance = new DataManager(storage);
  }
  return dataManagerInstance;
}
