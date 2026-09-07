import type { IStorageService } from '../types/storage';
import type { LocalProfile, ProfileSummary } from '../types/profile';
import { DEFAULT_PROFILE } from '../constants/defaults';
import { getStorageService } from '../storage/storageService';
import { getIdentityService, IdentityService } from '../identity/identityService';

export class ProfileService {
  private storage: IStorageService;
  private identityService: IdentityService;

  constructor(storage?: IStorageService, identityService?: IdentityService) {
    this.storage = storage || getStorageService();
    this.identityService = identityService || getIdentityService(this.storage);
  }

  /**
   * Retrieves the current local profile, ensuring it is linked to a valid identity.
   * Auto-initializes if missing.
   */
  async getProfile(): Promise<LocalProfile> {
    const stored = await this.storage.get('profile');
    const identity = await this.identityService.getIdentity();

    if (stored && typeof stored === 'object' && stored.id && stored.schemaVersion) {
      // Ensure identity linkage is present
      if (!stored.identityId || stored.identityId !== identity.id) {
        const linked: LocalProfile = {
          ...stored,
          identityId: identity.id,
          updatedAt: new Date().toISOString()
        };
        await this.storage.set('profile', linked);
        return linked;
      }
      return stored;
    }

    // Initialize fresh profile linked to identity
    const activePersonaId = (await this.storage.get('activePersonaId')) || 'vigilante';
    const newProfile: LocalProfile = {
      id: `prof_${identity.id.replace('anon_', '')}`,
      identityId: identity.id,
      schemaVersion: 1,
      displayName: DEFAULT_PROFILE.displayName,
      tier: 'free',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      activePersonaId
    };

    await this.storage.set('profile', newProfile);
    return newProfile;
  }

  /**
   * Updates partial profile fields and updates the timestamp.
   */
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

  /**
   * Collects high-level summary metrics for display in settings and import preview.
   */
  async getProfileSummary(): Promise<ProfileSummary> {
    const [profile, identity, missions, quickLinks, progression] = await Promise.all([
      this.getProfile(),
      this.identityService.getIdentity(),
      this.storage.get('missions'),
      this.storage.get('quickLinks'),
      this.storage.get('progression')
    ]);

    return {
      identityId: identity.id,
      identityType: identity.type,
      profileId: profile.id,
      displayName: profile.displayName,
      activePersonaId: profile.activePersonaId,
      createdAt: profile.createdAt,
      updatedAt: profile.updatedAt,
      missionsCount: Array.isArray(missions) ? missions.length : 0,
      quickLinksCount: Array.isArray(quickLinks) ? quickLinks.length : 0,
      level: progression?.level ?? 1,
      totalXp: progression?.totalXp ?? 0,
      currentStreak: progression?.currentStreak ?? 0
    };
  }

  /**
   * Performs an immediate, clean local profile deletion.
   * Completely clears local data and re-provisions a fresh anonymous identity
   * and clean default profile so the application remains 100% operational.
   */
  async deleteLocalProfile(): Promise<void> {
    await this.storage.clear();
    const freshIdentity = await this.identityService.resetIdentity();

    const freshProfile: LocalProfile = {
      id: `prof_${freshIdentity.id.replace('anon_', '')}`,
      identityId: freshIdentity.id,
      schemaVersion: 1,
      displayName: 'Operative',
      tier: 'free',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      activePersonaId: 'vigilante'
    };

    await this.storage.set('profile', freshProfile);
  }
}

let profileServiceInstance: ProfileService | null = null;

export function getProfileService(storage?: IStorageService): ProfileService {
  if (!profileServiceInstance || storage) {
    profileServiceInstance = new ProfileService(storage);
  }
  return profileServiceInstance;
}
