/**
 * Safe fetch utility for retrieving real-time external data.
 * - Enforces timeout with AbortController.
 * - Directly accesses APIs/RSS within Chrome Extension (empowered by host_permissions).
 * - Transparently handles fallback for local web dev environments if CORS is restricted.
 */
export async function safeFetchText(url: string, timeoutMs = 8000): Promise<string> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'Accept': 'application/rss+xml, application/xml, text/xml, application/atom+xml, text/html, */*'
      }
    });

    clearTimeout(timeoutId);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }
    return await res.text();
  } catch (err: unknown) {
    clearTimeout(timeoutId);

    // If running in development (e.g. localhost) and direct fetch failed, try CORS fallback
    const isDev = typeof window !== 'undefined' && window.location?.protocol === 'http:';
    if (isDev) {
      try {
        const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`;
        const fallbackRes = await fetch(proxyUrl, {
          signal: AbortSignal.timeout(timeoutMs)
        });
        if (fallbackRes.ok) {
          return await fallbackRes.text();
        }
      } catch {
        // Continue to rethrow original error
      }
    }

    throw err;
  }
}

export async function safeFetchJson<T>(url: string, timeoutMs = 8000, extraHeaders?: Record<string, string>): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
        ...(extraHeaders || {})
      }
    });

    clearTimeout(timeoutId);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }
    return (await res.json()) as T;
  } catch (err: unknown) {
    clearTimeout(timeoutId);

    const isDev = typeof window !== 'undefined' && window.location?.protocol === 'http:';
    if (isDev) {
      try {
        const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`;
        const fallbackRes = await fetch(proxyUrl, {
          signal: AbortSignal.timeout(timeoutMs)
        });
        if (fallbackRes.ok) {
          return (await fallbackRes.json()) as T;
        }
      } catch {
        // Continue to rethrow original error
      }
    }

    throw err;
  }
}
