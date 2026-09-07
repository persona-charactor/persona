export type IdentityType = 'anonymous' | 'authenticated';

export interface UserIdentity {
  id: string;           // Stable unique identifier (e.g. "anon_9f8b2c14...")
  type: IdentityType;   // 'anonymous' for Phase 7
  createdAt: string;    // ISO 8601 creation timestamp
  lastActiveAt: string; // ISO 8601 last active timestamp
}
