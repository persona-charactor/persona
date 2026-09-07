import type { IStorageService } from '../types/storage';
import type { UserIdentity } from '../types/identity';
import { getStorageService } from '../storage/storageService';

/**
 * Generates a cryptographically secure unique identifier for anonymous identities.
 */
export function generateSecureAnonymousId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `anon_${crypto.randomUUID().replace(/-/g, '')}`;
  }

  // Cryptographic fallback using getRandomValues
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    const hex = Array.from(bytes)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    return `anon_${hex}`;
  }

  // Ultimate fallback
  const randomPart = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  return `anon_${Date.now()}_${randomPart}`;
}

export class IdentityService {
  private storage: IStorageService;
  private cachedIdentity: UserIdentity | null = null;

  constructor(storage?: IStorageService) {
    this.storage = storage || getStorageService();
  }

  /**
   * Returns the stable current identity. Creates a persistent anonymous identity
   * on first run if none exists.
   */
  async getIdentity(): Promise<UserIdentity> {
    if (this.cachedIdentity) {
      return this.cachedIdentity;
    }

    const stored = await this.storage.get('identity');
    if (stored && typeof stored === 'object' && stored.id && stored.type) {
      this.cachedIdentity = stored;
      return stored;
    }

    // Initialize new anonymous identity
    const newIdentity: UserIdentity = {
      id: generateSecureAnonymousId(),
      type: 'anonymous',
      createdAt: new Date().toISOString(),
      lastActiveAt: new Date().toISOString()
    };

    await this.storage.set('identity', newIdentity);
    this.cachedIdentity = newIdentity;
    return newIdentity;
  }

  /**
   * Updates last active timestamp for the current identity.
   */
  async touchLastActive(): Promise<void> {
    const current = await this.getIdentity();
    const updated: UserIdentity = {
      ...current,
      lastActiveAt: new Date().toISOString()
    };
    await this.storage.set('identity', updated);
    this.cachedIdentity = updated;
  }

  /**
   * Resets the current identity by provisioning a fresh anonymous ID.
   * Used strictly during complete profile deletion.
   */
  async resetIdentity(): Promise<UserIdentity> {
    const freshIdentity: UserIdentity = {
      id: generateSecureAnonymousId(),
      type: 'anonymous',
      createdAt: new Date().toISOString(),
      lastActiveAt: new Date().toISOString()
    };

    await this.storage.set('identity', freshIdentity);
    this.cachedIdentity = freshIdentity;
    return freshIdentity;
  }
}

let identityServiceInstance: IdentityService | null = null;

export function getIdentityService(storage?: IStorageService): IdentityService {
  if (!identityServiceInstance || storage) {
    identityServiceInstance = new IdentityService(storage);
  }
  return identityServiceInstance;
}
