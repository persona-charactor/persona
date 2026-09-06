import type { AppStorageSchema } from '../types/storage';
import { DEFAULT_STORAGE_DATA } from '../constants/defaults';

/**
 * Safely parses a JSON string with fallback on syntax error.
 */
export function safeJsonParse<T>(jsonString: string | null | undefined, fallback: T): T {
  if (!jsonString) return fallback;
  try {
    return JSON.parse(jsonString) as T;
  } catch {
    return fallback;
  }
}

/**
 * Validates and normalizes raw storage object, backfilling any missing fields
 * from DEFAULT_STORAGE_DATA to avoid undefined property access crashes.
 */
export function validateStorageData(data: unknown): AppStorageSchema {
  if (!data || typeof data !== 'object') {
    return { ...DEFAULT_STORAGE_DATA };
  }

  const record = data as Record<string, unknown>;

  return {
    version: typeof record['version'] === 'number' ? record['version'] : DEFAULT_STORAGE_DATA.version,
    activePersonaId:
      typeof record['activePersonaId'] === 'string' && record['activePersonaId'].length > 0
        ? record['activePersonaId']
        : DEFAULT_STORAGE_DATA.activePersonaId,
    customPersonas: Array.isArray(record['customPersonas'])
      ? record['customPersonas']
      : DEFAULT_STORAGE_DATA.customPersonas,
    missions: Array.isArray(record['missions']) ? record['missions'] : DEFAULT_STORAGE_DATA.missions,
    progression:
      record['progression'] && typeof record['progression'] === 'object'
        ? { ...DEFAULT_STORAGE_DATA.progression, ...(record['progression'] as object) }
        : DEFAULT_STORAGE_DATA.progression,
    quickLinks: Array.isArray(record['quickLinks']) ? record['quickLinks'] : DEFAULT_STORAGE_DATA.quickLinks,
    settings:
      record['settings'] && typeof record['settings'] === 'object'
        ? { ...DEFAULT_STORAGE_DATA.settings, ...(record['settings'] as object) }
        : DEFAULT_STORAGE_DATA.settings
  };
}
