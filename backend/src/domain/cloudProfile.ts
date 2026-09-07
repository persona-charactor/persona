/**
 * Cloud Profile Domain Entity
 * Captures user-facing personalization and active archetype linked to an Account.
 */

export interface CloudProfile {
  id: string;               // Unique profile ID (e.g., 'prof_...')
  accountId: string;        // Foreign Key to Account.id
  displayName: string;      // User moniker/callsign
  tier: 'free' | 'supporter' | 'pro';
  activePersonaId: string;  // Active persona archetype (e.g. 'vigilante')
  createdAt: string;        // ISO 8601
  updatedAt: string;        // ISO 8601
}

export interface CloudProfileDto {
  id: string;
  accountId: string;
  displayName: string;
  tier: 'free' | 'supporter' | 'pro';
  activePersonaId: string;
  createdAt: string;
  updatedAt: string;
}
