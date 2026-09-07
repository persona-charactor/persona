import { describe, it, expect, beforeEach } from 'vitest';
import { IdentityService, generateSecureAnonymousId } from '../src/core/identity/identityService';
import { LocalStorageAdapter } from '../src/core/storage/storageService';

describe('IdentityService', () => {
  let storage: LocalStorageAdapter;
  let service: IdentityService;

  beforeEach(() => {
    storage = new LocalStorageAdapter();
    service = new IdentityService(storage);
  });

  it('should generate secure anonymous id with anon_ prefix', () => {
    const id = generateSecureAnonymousId();
    expect(id).toMatch(/^anon_[a-zA-Z0-9_-]+$/);
    expect(id.length).toBeGreaterThan(10);
  });

  it('should provision a new stable anonymous identity if none exists', async () => {
    const identity = await service.getIdentity();
    expect(identity.id).toMatch(/^anon_/);
    expect(identity.type).toBe('anonymous');
    expect(identity.createdAt).toBeDefined();
    expect(identity.lastActiveAt).toBeDefined();

    // Verify it was persisted to storage
    const stored = await storage.get('identity');
    expect(stored).toEqual(identity);
  });

  it('should return the identical persistent identity on subsequent calls without regenerating', async () => {
    const firstCall = await service.getIdentity();
    const secondCall = await service.getIdentity();

    expect(firstCall.id).toBe(secondCall.id);
    expect(firstCall.createdAt).toBe(secondCall.createdAt);

    // New service instance on same storage
    const newServiceInstance = new IdentityService(storage);
    const fromNewInstance = await newServiceInstance.getIdentity();
    expect(fromNewInstance.id).toBe(firstCall.id);
  });

  it('should update lastActiveAt timestamp on touchLastActive', async () => {
    const initial = await service.getIdentity();
    await new Promise((resolve) => setTimeout(resolve, 5));
    await service.touchLastActive();

    const touched = await service.getIdentity();
    expect(touched.id).toBe(initial.id);
    expect(new Date(touched.lastActiveAt).getTime()).toBeGreaterThanOrEqual(
      new Date(initial.lastActiveAt).getTime()
    );
  });

  it('should provision a fresh identity upon resetIdentity', async () => {
    const initial = await service.getIdentity();
    const reset = await service.resetIdentity();

    expect(reset.id).not.toBe(initial.id);
    expect(reset.type).toBe('anonymous');
  });
});
