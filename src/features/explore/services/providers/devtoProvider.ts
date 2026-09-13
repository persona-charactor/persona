import type { ExploreStory } from '../../types/explore';
import { safeFetchJson } from '../fetchWithFallback';
import { createNormalizedStory } from '../normalizer';

interface DevToArticle {
  id: number;
  title: string;
  description: string;
  url: string;
  cover_image: string | null;
  social_image: string | null;
  published_at: string;
  reading_time_minutes: number;
  tag_list: string[];
  user: {
    name: string;
    username: string;
    profile_image: string;
  };
  positive_reactions_count: number;
  comments_count: number;
}

export async function fetchDevToStories(): Promise<ExploreStory[]> {
  const url = 'https://dev.to/api/articles?tag=programming&per_page=15';
  const articles = await safeFetchJson<DevToArticle[]>(url, 8000);

  if (!Array.isArray(articles)) {
    return [];
  }

  return articles.map((article) => {
    return createNormalizedStory({
      id: `devto-${article.id}`,
      categoryId: 'programming',
      domain: 'technology',
      title: article.title,
      summary: article.description,
      source: 'Dev.to',
      sourceUrl: article.url,
      imageUrl: article.cover_image || article.social_image || undefined,
      publishedAt: article.published_at,
      author: article.user?.name || article.user?.username,
      tags: article.tag_list || ['Programming', 'Engineering'],
      metrics: {
        points: article.positive_reactions_count,
        comments: article.comments_count
      }
    });
  });
}
