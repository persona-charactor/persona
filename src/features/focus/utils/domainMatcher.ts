import type { FocusSession, FocusSettings } from '../../../core/types/focus';

/**
 * Normalizes user input into a canonical hostname/domain format.
 * Examples:
 * - "https://www.youtube.com/watch?v=..." -> "youtube.com"
 * - "www.reddit.com" -> "reddit.com"
 * - "instagram.com/" -> "instagram.com"
 * - "sub.domain.co.uk" -> "sub.domain.co.uk"
 * - "YOUTUBE.COM." -> "youtube.com"
 */
export function normalizeDomain(input: string): string | null {
  if (!input || typeof input !== 'string') return null;

  let cleaned = input.trim();
  if (!cleaned) return null;

  // Reject internal scheme prefixes early
  const lower = cleaned.toLowerCase();
  if (
    lower.startsWith('chrome://') ||
    lower.startsWith('chrome-extension://') ||
    lower.startsWith('about:') ||
    lower.startsWith('edge://') ||
    lower.startsWith('devtools://') ||
    lower.startsWith('javascript:')
  ) {
    return null;
  }

  // Ensure there's a protocol so URL parser can parse path / queries / ports accurately
  if (!/^https?:\/\//i.test(cleaned)) {
    cleaned = 'https://' + cleaned;
  }

  try {
    const parsed = new URL(cleaned);
    let hostname = parsed.hostname.toLowerCase();

    // Strip trailing dots
    hostname = hostname.replace(/\.+$/, '');

    // Strip leading "www." for predictable root matching
    if (hostname.startsWith('www.') && hostname.length > 4) {
      hostname = hostname.slice(4);
    }

    // Validation:
    // Hostname must not have spaces
    if (/\s/.test(hostname)) return null;

    // Must have at least one dot (domain.tld) or be 'localhost'
    if (!hostname.includes('.') && hostname !== 'localhost') {
      return null;
    }

    // Disallow invalid characters in domain names
    if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*$/i.test(hostname) && hostname !== 'localhost') {
      return null;
    }

    return hostname;
  } catch {
    return null;
  }
}

/**
 * Robust domain matching check.
 * Checks whether the given full URL belongs to any blocked domain.
 *
 * Examples with blocked "youtube.com":
 * - "https://youtube.com" -> true
 * - "https://www.youtube.com/watch" -> true
 * - "https://music.youtube.com" -> true
 * - "https://notyoutube.com" -> false
 * - "https://youtube-example.com" -> false
 */
export function isDomainBlocked(urlStr: string, blockedDomains: string[]): boolean {
  if (!urlStr || !blockedDomains || blockedDomains.length === 0) return false;

  try {
    const parsed = new URL(urlStr);

    // Only intercept standard web protocols; never block chrome://, chrome-extension://, etc.
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false;
    }

    let targetHost = parsed.hostname.toLowerCase().replace(/\.+$/, '');
    if (!targetHost) return false;

    for (const rawBlocked of blockedDomains) {
      const blocked = rawBlocked.toLowerCase().trim().replace(/^\.+/, '').replace(/\.+$/, '');
      if (!blocked) continue;

      // 1. Exact match (e.g. youtube.com === youtube.com)
      if (targetHost === blocked) {
        return true;
      }

      // 2. Subdomain match (e.g. music.youtube.com ends with .youtube.com)
      if (targetHost.endsWith('.' + blocked)) {
        return true;
      }
    }

    return false;
  } catch {
    return false;
  }
}

/**
 * Determine if website distraction blocking is currently active.
 *
 * Rules:
 * - blockingEnabled in settings must be true (default: true).
 * - Focus Session must be active ('running' and not expired, OR 'paused').
 * - Inactive ('idle', 'completed', 'ended') -> returns false.
 */
export function isFocusBlockingActive(
  session: FocusSession | null,
  settings?: FocusSettings
): boolean {
  if (settings && settings.blockingEnabled === false) {
    return false;
  }

  if (!session) return false;

  if (session.status === 'running') {
    // Check if endAt timestamp has passed
    if (Date.now() >= session.endAt) {
      return false;
    }
    return true;
  }

  if (session.status === 'paused') {
    // Paused = websites remain blocked
    return session.remainingMs > 0;
  }

  return false;
}
