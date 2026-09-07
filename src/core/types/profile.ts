import type { UserPreferences } from './preferences';
import type { QuickLinkItem } from './storage';
import type { Mission } from './mission';
import type { UserProgression } from './progression';
import type { PersonaDefinition } from './persona';

export type CapabilityTier = 'free' | 'premium' | 'creator';

export interface LocalProfile {
  id: string;               // Stable local profile UUID (e.g. 'prof_4a7c8e21...')
  identityId: string;       // References UserIdentity.id
  schemaVersion: number;    // 1
  displayName: string;      // User moniker or title (default: 'Operative')
  tier: CapabilityTier;     // Architectural capability boundary
  createdAt: string;        // ISO 8601 creation timestamp
  updatedAt: string;        // ISO 8601 last modified timestamp
  activePersonaId: string;  // Active persona context
}

export interface ProfileSummary {
  identityId: string;
  identityType: string;
  profileId: string;
  displayName: string;
  activePersonaId: string;
  createdAt: string;
  updatedAt: string;
  missionsCount: number;
  quickLinksCount: number;
  level: number;
  totalXp: number;
  currentStreak: number;
}

/**
 * Public portable data contract for export and backup restoration.
 * Designed to be agnostic of local browser storage details.
 */
export interface PersonaExportV1 {
  format: 'persona-export';
  version: 1;
  exportedAt: string;
  applicationVersion: string; // e.g. '0.7.0'
  identity: {
    type: 'anonymous';
    createdAt: string;
  };
  profile: {
    displayName: string;
    tier: CapabilityTier;
    activePersonaId: string;
    createdAt: string;
  };
  preferences: UserPreferences;
  missions: Mission[];
  progression: UserProgression;
  quickLinks: QuickLinkItem[];
  customPersonas: PersonaDefinition[];
}

export interface ImportPreviewSummary {
  isValid: boolean;
  format: string;
  version: number;
  exportedAt: string;
  activePersonaId: string;
  displayName: string;
  missionsCount: number;
  quickLinksCount: number;
  level: number;
  totalXp: number;
  currentStreak: number;
  preferencesSummary: {
    themeMode: string;
    preset: string;
    density: string;
  };
  error?: string;
}

export interface ImportExecutionResult {
  success: boolean;
  message: string;
  error?: string;
}

// Backward compatibility aliases
export type PersonaUserDataExport = PersonaExportV1;
export type ImportValidationResult = {
  success: boolean;
  data?: PersonaExportV1;
  error?: string;
};
