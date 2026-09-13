import type { ExploreStory } from '../types/explore';

interface CachedCategoryFeed {
  timestamp: number;
  stories: ExploreStory[];
}

const DEFAULT_CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

export class ExploreCacheManager {
  private cache = new Map<string, CachedCategoryFeed>();
  private ttlMs: number;

  constructor(ttlMs = DEFAULT_CACHE_TTL_MS) {
    this.ttlMs = ttlMs;
  }

  get(categoryId: string): { stories: ExploreStory[]; isStale: boolean } | null {
    const entry = this.cache.get(categoryId);
    if (!entry) return null;

    const age = Date.now() - entry.timestamp;
    const isStale = age > this.ttlMs;

    return {
      stories: entry.stories,
      isStale
    };
  }

  set(categoryId: string, stories: ExploreStory[]): void {
    this.cache.set(categoryId, {
      timestamp: Date.now(),
      stories
    });
  }

  /**
   * Invalidate a single category or all categories
   */
  invalidate(categoryId?: string): void {
    if (categoryId) {
      this.cache.delete(categoryId);
    } else {
      this.cache.clear();
    }
  }

  /**
   * Retrieve cached stories for fallback when network fails,
   * stamping them with `isCached: true`.
   */
  getFallback(categoryId: string): ExploreStory[] | null {
    const entry = this.cache.get(categoryId);
    if (!entry || entry.stories.length === 0) return null;

    return entry.stories.map((s) => ({
      ...s,
      isCached: true
    }));
  }
}

let cacheManagerInstance: ExploreCacheManager | null = null;

export function getExploreCacheManager(): ExploreCacheManager {
  if (!cacheManagerInstance) {
    cacheManagerInstance = new ExploreCacheManager();
  }
  return cacheManagerInstance;
}
