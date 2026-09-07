import { describe, it, expect, beforeEach } from 'vitest';
import { ProfileService } from '../src/core/profile/profileService';
import { IdentityService } from '../src/core/identity/identityService';
import { LocalStorageAdapter } from '../src/core/storage/storageService';

describe('ProfileService', () => {
  let storage: LocalStorageAdapter;
  let identityService: IdentityService;
  let profileService: ProfileService;

  beforeEach(() => {
    storage = new LocalStorageAdapter();
    identityService = new IdentityService(storage);
    profileService = new ProfileService(storage, identityService);
  });

  it('should auto-initialize a local profile linked to anonymous identity', async () => {
    const identity = await identityService.getIdentity();
    const profile = await profileService.getProfile();

    expect(profile.identityId).toBe(identity.id);
    expect(profile.schemaVersion).toBe(1);
    expect(profile.tier).toBe('free');
    expect(profile.displayName).toBe('Operative');
    expect(profile.activePersonaId).toBe('vigilante');
  });

  it('should update profile fields and bump updatedAt', async () => {
    const initial = await profileService.getProfile();
    await new Promise((resolve) => setTimeout(resolve, 5));

    const updated = await profileService.updateProfile({
      displayName: 'Master Tactician',
      activePersonaId: 'strategist'
    });

    expect(updated.displayName).toBe('Master Tactician');
    expect(updated.activePersonaId).toBe('strategist');
    expect(new Date(updated.updatedAt).getTime()).toBeGreaterThanOrEqual(
      new Date(initial.updatedAt).getTime()
    );
  });

  it('should produce an aggregated profile summary', async () => {
    await storage.set('missions', [
      {
        id: 'm-1',
        title: 'Deep work sprint',
        category: 'focus',
        completed: false,
        createdAt: new Date().toISOString(),
        xpReward: 50,
        personaId: 'vigilante'
      }
    ]);
    await storage.set('quickLinks', [
      { id: 'ql-1', title: 'GitHub', url: 'https://github.com' }
    ]);

    const summary = await profileService.getProfileSummary();
    expect(summary.displayName).toBe('Operative');
    expect(summary.missionsCount).toBe(1);
    expect(summary.quickLinksCount).toBe(1);
    expect(summary.level).toBe(1);
    expect(summary.identityType).toBe('anonymous');
  });

  it('should safely delete profile and provision a fresh identity and clean profile', async () => {
    const initialProfile = await profileService.getProfile();
    const initialIdentity = await identityService.getIdentity();

    await profileService.deleteLocalProfile();

    const freshProfile = await profileService.getProfile();
    const freshIdentity = await identityService.getIdentity();

    expect(freshIdentity.id).not.toBe(initialIdentity.id);
    expect(freshProfile.identityId).toBe(freshIdentity.id);
    expect(freshProfile.id).not.toBe(initialProfile.id);
  });
});
