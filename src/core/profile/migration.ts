import type { IStorageService } from '../types/storage';
import { getStorageService } from '../storage/storageService';
import { getIdentityService } from '../identity/identityService';
import { DEFAULT_PROFILE } from '../constants/defaults';

/**
 * Migration runner: ensures existing persisted state from prior phases
 * seamlessly adopts the Identity + Profile architecture without data loss.
 * Strictly idempotent.
 */
export async function runStorageMigration(storage?: IStorageService): Promise<boolean> {
  const store = storage || getStorageService();
  const identityService = getIdentityService(store);

  let modified = false;

  // 1. Migrate Identity
  const identity = await identityService.getIdentity();

  // 2. Migrate Profile
  const rawProfile = await store.get('profile');
  if (!rawProfile || typeof rawProfile !== 'object') {
    const activePersonaId = (await store.get('activePersonaId')) || 'vigilante';
    await store.set('profile', {
      ...DEFAULT_PROFILE,
      identityId: identity.id,
      activePersonaId
    });
    modified = true;
  } else {
    let profileNeedsUpdate = false;
    const updatedProfile = { ...rawProfile };

    if (!updatedProfile.identityId || updatedProfile.identityId !== identity.id) {
      updatedProfile.identityId = identity.id;
      profileNeedsUpdate = true;
    }

    if (!updatedProfile.updatedAt) {
      updatedProfile.updatedAt = updatedProfile.createdAt || new Date().toISOString();
      profileNeedsUpdate = true;
    }

    if (!updatedProfile.activePersonaId) {
      updatedProfile.activePersonaId = (await store.get('activePersonaId')) || 'vigilante';
      profileNeedsUpdate = true;
    }

    if (profileNeedsUpdate) {
      await store.set('profile', updatedProfile);
      modified = true;
    }
  }

  return modified;
}
