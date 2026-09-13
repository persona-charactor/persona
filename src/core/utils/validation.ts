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
    identity:
      record['identity'] && typeof record['identity'] === 'object'
        ? { ...DEFAULT_STORAGE_DATA.identity, ...(record['identity'] as object) }
        : DEFAULT_STORAGE_DATA.identity,
    profile:
      record['profile'] && typeof record['profile'] === 'object'
        ? { ...DEFAULT_STORAGE_DATA.profile, ...(record['profile'] as object) }
        : DEFAULT_STORAGE_DATA.profile,
    preferences:
      record['preferences'] && typeof record['preferences'] === 'object'
        ? {
            ...DEFAULT_STORAGE_DATA.preferences,
            appearance: {
              ...DEFAULT_STORAGE_DATA.preferences.appearance,
              ...((record['preferences'] as Record<string, unknown>)['appearance'] as object || {})
            },
            dashboard: {
              ...DEFAULT_STORAGE_DATA.preferences.dashboard,
              ...((record['preferences'] as Record<string, unknown>)['dashboard'] as object || {})
            },
            search: {
              ...DEFAULT_STORAGE_DATA.preferences.search,
              ...((record['preferences'] as Record<string, unknown>)['search'] as object || {})
            },
            clock: {
              ...DEFAULT_STORAGE_DATA.preferences.clock,
              ...((record['preferences'] as Record<string, unknown>)['clock'] as object || {})
            },
            quickLinks: {
              ...DEFAULT_STORAGE_DATA.preferences.quickLinks,
              ...((record['preferences'] as Record<string, unknown>)['quickLinks'] as object || {})
            },
            missions: {
              ...DEFAULT_STORAGE_DATA.preferences.missions,
              ...((record['preferences'] as Record<string, unknown>)['missions'] as object || {})
            },
            progression: {
              ...DEFAULT_STORAGE_DATA.preferences.progression,
              ...((record['preferences'] as Record<string, unknown>)['progression'] as object || {})
            },
            accessibility: {
              ...DEFAULT_STORAGE_DATA.preferences.accessibility,
              ...((record['preferences'] as Record<string, unknown>)['accessibility'] as object || {})
            }
          }
        : DEFAULT_STORAGE_DATA.preferences,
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
        : DEFAULT_STORAGE_DATA.settings,
    goals: Array.isArray(record['goals']) ? record['goals'] : DEFAULT_STORAGE_DATA.goals,
    habits: Array.isArray(record['habits']) ? record['habits'] : DEFAULT_STORAGE_DATA.habits,
    stickyNotes: Array.isArray(record['stickyNotes'])
      ? (record['stickyNotes'] as any)
      : (DEFAULT_STORAGE_DATA.stickyNotes ?? []),
    focusSession:
      record['focusSession'] && typeof record['focusSession'] === 'object'
        ? (record['focusSession'] as any)
        : null,
    focusSettings:
      record['focusSettings'] && typeof record['focusSettings'] === 'object'
        ? {
            blockedDomains: Array.isArray((record['focusSettings'] as any).blockedDomains)
              ? (record['focusSettings'] as any).blockedDomains.filter((d: unknown) => typeof d === 'string')
              : [],
            blockingEnabled:
              typeof (record['focusSettings'] as any).blockingEnabled === 'boolean'
                ? (record['focusSettings'] as any).blockingEnabled
                : true
          }
        : (DEFAULT_STORAGE_DATA.focusSettings ?? { blockedDomains: [], blockingEnabled: true }),
    explorePreferences:
      record['explorePreferences'] && typeof record['explorePreferences'] === 'object'
        ? {
            enabledCategories: Array.isArray((record['explorePreferences'] as any).enabledCategories)
              ? (record['explorePreferences'] as any).enabledCategories.filter((c: unknown) => typeof c === 'string')
              : (DEFAULT_STORAGE_DATA.explorePreferences?.enabledCategories ?? [])
          }
        : (DEFAULT_STORAGE_DATA.explorePreferences ?? { enabledCategories: [] })
  };
}
