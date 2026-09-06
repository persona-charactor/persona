/**
 * Extracts the hostname/domain from a URL safely.
 */
export function extractDomain(url: string): string {
  try {
    const withProtocol = /^https?:\/\//i.test(url) ? url : `https://${url}`;
    const parsed = new URL(withProtocol);
    return parsed.hostname;
  } catch {
    return url;
  }
}

/**
 * Resolves a high-quality favicon URL for a given target URL.
 * Uses Google's public favicon service.
 */
export function getFaviconUrl(url: string): string {
  const domain = extractDomain(url);
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`;
}
