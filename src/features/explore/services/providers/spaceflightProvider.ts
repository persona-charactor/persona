import type { ExploreStory } from '../../types/explore';
import { safeFetchJson } from '../fetchWithFallback';
import { createNormalizedStory } from '../normalizer';

interface SpaceflightArticle {
  id: number;
  title: string;
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
}

interface SpaceflightResponse {
  results: SpaceflightArticle[];
}

export async function fetchSpaceflightStories(): Promise<ExploreStory[]> {
  const url = 'https://api.spaceflightnewsapi.net/v4/articles/?limit=15';
  const data = await safeFetchJson<SpaceflightResponse>(url, 8000);

  if (!data || !Array.isArray(data.results)) {
    return [];
  }

  return data.results.map((article) => {
    return createNormalizedStory({
      id: `snapi-${article.id}`,
      categoryId: 'space',
      domain: 'knowledge',
      title: article.title,
      summary: article.summary,
      source: article.news_site || 'Spaceflight News',
      sourceUrl: article.url,
      imageUrl: article.image_url,
      publishedAt: article.published_at,
      author: article.news_site,
      tags: ['Space', 'Astronomy', 'Cosmology']
    });
  });
}
