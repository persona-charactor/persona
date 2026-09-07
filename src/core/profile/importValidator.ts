import type {
  PersonaExportV1,
  ImportPreviewSummary,
  ImportValidationResult
} from '../types/profile';
import type { QuickLinkItem } from '../types/storage';
import type { Mission } from '../types/mission';
import type { UserProgression } from '../types/progression';
import { DEFAULT_PREFERENCES } from '../constants/defaults';
import { validateStorageData } from '../utils/validation';

/**
 * Validates a URL to ensure it uses a safe http or https protocol.
 * Rejects javascript:, data:, vbscript:, and file: schemes.
 */
export function isSafeUrl(rawUrl: string): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    // If it lacks protocol, check if it's a domain pattern
    return /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/.test(trimmed);
  }
}

/**
 * Parses and strictly validates untrusted JSON backup exports.
 */
export function validateImportPayload(rawJson: string): ImportValidationResult {
  if (!rawJson || typeof rawJson !== 'string') {
    return { success: false, error: 'Empty or invalid input provided.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { success: false, error: 'Malformed JSON payload. Please check file format.' };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { success: false, error: 'Import payload must be a JSON object.' };
  }

  const record = parsed as Record<string, unknown>;

  // Check version (accepts version: 1 or legacy exportVersion: 1)
  const version = record['version'] || record['exportVersion'];
  if (typeof version !== 'number' || version !== 1) {
    return {
      success: false,
      error: `Unsupported backup version (${String(version)}). Expected version 1.`
    };
  }

  // Check format identifier if present
  if (record['format'] && record['format'] !== 'persona-export') {
    return {
      success: false,
      error: `Unknown export format '${String(record['format'])}'. Expected 'persona-export'.`
    };
  }

  // Validate profile metadata
  const rawProfile = record['profile'] as Record<string, unknown> | undefined;
  const displayName =
    typeof rawProfile?.['displayName'] === 'string' && rawProfile['displayName'].trim().length > 0
      ? rawProfile['displayName'].trim().slice(0, 32)
      : 'Operative';

  const tier = (['free', 'premium', 'creator'].includes(rawProfile?.['tier'] as string)
    ? rawProfile?.['tier']
    : 'free') as 'free' | 'premium' | 'creator';

  const activePersonaId =
    typeof rawProfile?.['activePersonaId'] === 'string' && rawProfile['activePersonaId'].length > 0
      ? rawProfile['activePersonaId']
      : typeof record['activePersonaId'] === 'string' && record['activePersonaId'].length > 0
      ? record['activePersonaId']
      : 'vigilante';

  // Normalize storage data to get cleanly backfilled preferences and progression
  const normalizedStorage = validateStorageData({
    version: 1,
    preferences: record['preferences'],
    activePersonaId,
    missions: record['missions'],
    progression: record['progression'],
    quickLinks: record['quickLinks']
  });

  // Validate Quick Links strictly
  const rawQuickLinks = Array.isArray(record['quickLinks']) ? record['quickLinks'] : [];
  const safeQuickLinks: QuickLinkItem[] = [];
  const seenLinkIds = new Set<string>();

  for (const item of rawQuickLinks) {
    if (!item || typeof item !== 'object') continue;
    const linkObj = item as Record<string, unknown>;
    const url = typeof linkObj['url'] === 'string' ? linkObj['url'].trim() : '';
    const title = typeof linkObj['title'] === 'string' ? linkObj['title'].trim() : 'Link';

    if (!isSafeUrl(url)) continue;

    let id = typeof linkObj['id'] === 'string' && linkObj['id'].length > 0 ? linkObj['id'] : `ql-${Math.random()}`;
    if (seenLinkIds.has(id)) {
      id = `${id}-${Math.random().toString(36).substring(2, 6)}`;
    }
    seenLinkIds.add(id);

    safeQuickLinks.push({
      id,
      title: title.slice(0, 40),
      url: url.startsWith('http://') || url.startsWith('https://') ? url : `https://${url}`,
      icon: typeof linkObj['icon'] === 'string' ? linkObj['icon'] : undefined
    });
  }

  // Validate Progression numbers strictly
  const rawProgression = normalizedStorage.progression;
  const safeTotalXp = Math.max(0, Math.min(10_000_000, Math.floor(Number(rawProgression.totalXp) || 0)));
  const safeLevel = Math.max(1, Math.min(100, Math.floor(Number(rawProgression.level) || 1)));
  const safeStreak = Math.max(0, Math.min(10_000, Math.floor(Number(rawProgression.currentStreak) || 0)));
  const safeLongestStreak = Math.max(safeStreak, Math.min(10_000, Math.floor(Number(rawProgression.longestStreak) || 0)));

  const safeProgression: UserProgression = {
    ...rawProgression,
    totalXp: safeTotalXp,
    level: safeLevel,
    currentStreak: safeStreak,
    longestStreak: safeLongestStreak
  };

  // Validate Missions strictly
  const safeMissions: Mission[] = [];
  const seenMissionIds = new Set<string>();
  const rawMissions = Array.isArray(record['missions']) ? record['missions'] : [];

  for (const m of rawMissions) {
    if (!m || typeof m !== 'object') continue;
    const mObj = m as Record<string, unknown>;
    const title = typeof mObj['title'] === 'string' ? mObj['title'].trim() : '';
    if (!title) continue;

    let id = typeof mObj['id'] === 'string' && mObj['id'].length > 0 ? mObj['id'] : `m-${Math.random()}`;
    if (seenMissionIds.has(id)) {
      id = `${id}-${Math.random().toString(36).substring(2, 6)}`;
    }
    seenMissionIds.add(id);

    safeMissions.push({
      id,
      title: title.slice(0, 120),
      description: typeof mObj['description'] === 'string' ? mObj['description'].slice(0, 300) : undefined,
      category: ['focus', 'discipline', 'physical', 'craft', 'daily'].includes(mObj['category'] as string)
        ? (mObj['category'] as Mission['category'])
        : 'focus',
      completed: Boolean(mObj['completed']),
      completedAt: typeof mObj['completedAt'] === 'string' ? mObj['completedAt'] : undefined,
      createdAt: typeof mObj['createdAt'] === 'string' ? mObj['createdAt'] : new Date().toISOString(),
      xpReward: Math.max(10, Math.min(500, Math.floor(Number(mObj['xpReward']) || 50))),
      personaId: typeof mObj['personaId'] === 'string' ? mObj['personaId'] : activePersonaId
    });
  }

  const exportData: PersonaExportV1 = {
    format: 'persona-export',
    version: 1,
    exportedAt: typeof record['exportedAt'] === 'string' ? record['exportedAt'] : new Date().toISOString(),
    applicationVersion: typeof record['applicationVersion'] === 'string' ? record['applicationVersion'] : '0.7.0',
    identity: {
      type: 'anonymous',
      createdAt:
        typeof (record['identity'] as Record<string, unknown>)?.['createdAt'] === 'string'
          ? ((record['identity'] as Record<string, unknown>)['createdAt'] as string)
          : new Date().toISOString()
    },
    profile: {
      displayName,
      tier,
      activePersonaId,
      createdAt:
        typeof rawProfile?.['createdAt'] === 'string' ? rawProfile['createdAt'] : new Date().toISOString()
    },
    preferences: normalizedStorage.preferences || DEFAULT_PREFERENCES,
    quickLinks: safeQuickLinks.length > 0 ? safeQuickLinks : normalizedStorage.quickLinks,
    missions: safeMissions.length > 0 ? safeMissions : normalizedStorage.missions,
    progression: safeProgression,
    customPersonas: Array.isArray(record['customPersonas']) ? (record['customPersonas'] as any[]) : []
  };

  return {
    success: true,
    data: exportData
  };
}

/**
 * Inspects untrusted JSON export without applying, generating a human-readable preview
 * for user confirmation.
 */
export function generateImportPreview(rawJson: string): ImportPreviewSummary {
  const result = validateImportPayload(rawJson);

  if (!result.success || !result.data) {
    return {
      isValid: false,
      format: 'unknown',
      version: 0,
      exportedAt: '',
      activePersonaId: '',
      displayName: '',
      missionsCount: 0,
      quickLinksCount: 0,
      level: 1,
      totalXp: 0,
      currentStreak: 0,
      preferencesSummary: {
        themeMode: '',
        preset: '',
        density: ''
      },
      error: result.error || 'Failed to parse import data.'
    };
  }

  const { data } = result;

  return {
    isValid: true,
    format: data.format,
    version: data.version,
    exportedAt: data.exportedAt,
    activePersonaId: data.profile.activePersonaId,
    displayName: data.profile.displayName,
    missionsCount: data.missions.length,
    quickLinksCount: data.quickLinks.length,
    level: data.progression.level,
    totalXp: data.progression.totalXp,
    currentStreak: data.progression.currentStreak,
    preferencesSummary: {
      themeMode: data.preferences.appearance.themeMode,
      preset: data.preferences.appearance.preset,
      density: data.preferences.appearance.density
    }
  };
}
