import type { ExploreStory, ExplorePreferences } from '../types/explore';
import { DEFAULT_ENABLED_CATEGORIES } from '../constants/categories';
import { fetchLiveCategoryStories } from './providerRegistry';
import { deduplicateAndSortStories } from './normalizer';
import { getExploreCacheManager } from './cacheManager';

export interface IExploreContentProvider {
  getCategoryStories(categoryId: string, forceFresh?: boolean): Promise<ExploreStory[]>;
}

export class LiveExploreContentProvider implements IExploreContentProvider {
  async getCategoryStories(categoryId: string, forceFresh = false): Promise<ExploreStory[]> {
    return await fetchLiveCategoryStories(categoryId, forceFresh);
  }
}

export class ExploreService {
  private provider: IExploreContentProvider;

  constructor(provider?: IExploreContentProvider) {
    this.provider = provider || new LiveExploreContentProvider();
  }

  /**
   * Filter and aggregate stories according to active tab, search query, and user personalization preferences.
   */
  async getFeed(
    tabId: string, // 'for-you' | 'all' | categoryId
    userPreferences: ExplorePreferences = { enabledCategories: DEFAULT_ENABLED_CATEGORIES },
    searchQuery = '',
    forceFresh = false
  ): Promise<{ featured: ExploreStory | null; stories: ExploreStory[]; isCached?: boolean }> {
    let collectedStories: ExploreStory[] = [];
    let hasFailure = false;

    if (tabId === 'for-you') {
      // "For You" strictly surfaces stories belonging to the user's enabled personalized categories
      const categoriesToFetch = userPreferences.enabledCategories.length > 0
        ? userPreferences.enabledCategories
        : DEFAULT_ENABLED_CATEGORIES;

      // Limit concurrent fetch to avoid browser request limits
      const selectedCats = categoriesToFetch.slice(0, 6);
      const results = await Promise.allSettled(
        selectedCats.map((catId) => this.provider.getCategoryStories(catId, forceFresh))
      );

      for (const res of results) {
        if (res.status === 'fulfilled') {
          collectedStories.push(...res.value);
        } else {
          hasFailure = true;
        }
      }
    } else if (tabId === 'all') {
      const defaultCats = DEFAULT_ENABLED_CATEGORIES.slice(0, 6);
      const results = await Promise.allSettled(
        defaultCats.map((catId) => this.provider.getCategoryStories(catId, forceFresh))
      );

      for (const res of results) {
        if (res.status === 'fulfilled') {
          collectedStories.push(...res.value);
        } else {
          hasFailure = true;
        }
      }
    } else {
      // Specific single category selected
      try {
        collectedStories = await this.provider.getCategoryStories(tabId, forceFresh);
      } catch (err) {
        hasFailure = true;
        throw err;
      }
    }

    if (collectedStories.length === 0 && hasFailure) {
      throw new Error(`Unable to reach external feed. Check your connection or retry.`);
    }

    // 1. Deduplicate and sort newest first
    let filtered = deduplicateAndSortStories(collectedStories);

    // 2. Search Query Filter (applies across title, summary, source, category, tags)
    const query = searchQuery.trim().toLowerCase();
    if (query) {
      filtered = filtered.filter((s) => {
        return (
          s.title.toLowerCase().includes(query) ||
          s.summary.toLowerCase().includes(query) ||
          s.source.toLowerCase().includes(query) ||
          s.categoryId.toLowerCase().includes(query) ||
          (s.tags && s.tags.some((t) => t.toLowerCase().includes(query)))
        );
      });
    }

    // 3. Check if all or any stories are delivered from fallback cache
    const isCached = filtered.some((s) => s.isCached);

    // 4. Separate Hero / Featured Story
    const featured: ExploreStory | null = filtered[0] ?? null;
    const feedStories = featured ? filtered.slice(1) : [];

    return {
      featured,
      stories: feedStories,
      isCached
    };
  }

  /**
   * Explicitly invalidate cache and trigger fresh pull
   */
  invalidateCache(categoryId?: string): void {
    getExploreCacheManager().invalidate(categoryId);
  }
}

let exploreServiceInstance: ExploreService | null = null;

export function getExploreService(): ExploreService {
  if (!exploreServiceInstance) {
    exploreServiceInstance = new ExploreService();
  }
  return exploreServiceInstance;
}

export function setExploreService(service: ExploreService | null): void {
  exploreServiceInstance = service;
}
