import type { ExploreStory } from '../types/explore';
import { fetchGitHubTrendingStories } from './providers/githubProvider';
import { fetchWikipediaHistoryStories } from './providers/wikipediaProvider';
import { fetchSpaceflightStories } from './providers/spaceflightProvider';
import { fetchDevToStories } from './providers/devtoProvider';
import { fetchTVMazeStories } from './providers/tvmazeProvider';
import { fetchJikanAnimeStories } from './providers/jikanProvider';
import { fetchHackerNewsStories } from './providers/hackerNewsProvider';
import { fetchRssCategoryStories } from './providers/rssProviders';
import { getExploreCacheManager } from './cacheManager';
import { deduplicateAndSortStories } from './normalizer';

/**
 * Master Registry routing each category to its authentic live external source.
 */
export async function fetchLiveCategoryStories(
  categoryId: string,
  forceFresh = false
): Promise<ExploreStory[]> {
  const cacheManager = getExploreCacheManager();

  // Check cache unless forceFresh is requested
  if (!forceFresh) {
    const cached = cacheManager.get(categoryId);
    if (cached && !cached.isStale && cached.stories.length > 0) {
      return cached.stories;
    }
  }

  try {
    let stories: ExploreStory[] = [];

    switch (categoryId) {
      case 'github-trending':
        stories = await fetchGitHubTrendingStories();
        break;

      case 'today-in-history':
      case 'history':
        stories = await fetchWikipediaHistoryStories(categoryId);
        break;

      case 'space':
        stories = await fetchSpaceflightStories();
        break;

      case 'programming':
        stories = await fetchDevToStories();
        break;

      case 'tv-series':
        stories = await fetchTVMazeStories();
        break;

      case 'anime':
        stories = await fetchJikanAnimeStories();
        break;

      case 'ai':
        stories = await fetchHackerNewsStories('ai', 'technology', 'artificial intelligence LLM');
        break;

      case 'startups':
        stories = await fetchHackerNewsStories('startups', 'technology', 'startup founder venture');
        break;

      default:
        // Handled by authentic publisher RSS
        stories = await fetchRssCategoryStories(categoryId);
        break;
    }

    if (stories.length > 0) {
      const normalized = deduplicateAndSortStories(stories);
      cacheManager.set(categoryId, normalized);
      return normalized;
    }

    // If live source returned 0 items, check fallback cache
    const fallback = cacheManager.getFallback(categoryId);
    return fallback || [];
  } catch (err) {
    console.warn(`Live feed retrieval failed for category "${categoryId}":`, err);

    // Attempt offline/failure fallback from cache
    const fallback = cacheManager.getFallback(categoryId);
    if (fallback && fallback.length > 0) {
      return fallback;
    }

    // Re-throw so the caller knows the live network request failed with no cache
    throw err;
  }
}
