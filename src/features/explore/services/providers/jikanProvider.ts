import type { ExploreStory } from '../../types/explore';
import { safeFetchJson } from '../fetchWithFallback';
import { createNormalizedStory } from '../normalizer';

interface JikanAnimeItem {
  mal_id: number;
  url: string;
  images: {
    jpg: {
      image_url: string;
      large_image_url: string;
    };
  };
  title: string;
  title_english: string | null;
  synopsis: string | null;
  score: number | null;
  members: number;
  aired: {
    from: string | null;
  };
  genres: Array<{ name: string }>;
}

interface JikanResponse {
  data: JikanAnimeItem[];
}

export async function fetchJikanAnimeStories(): Promise<ExploreStory[]> {
  const url = 'https://api.jikan.moe/v4/seasons/now?limit=15';
  const data = await safeFetchJson<JikanResponse>(url, 8000);

  if (!data || !Array.isArray(data.data)) {
    return [];
  }

  return data.data.map((anime) => {
    const title = anime.title_english || anime.title;
    const summary = anime.synopsis
      ? anime.synopsis.slice(0, 300) + (anime.synopsis.length > 300 ? '...' : '')
      : 'Currently airing season broadcast in Japan.';

    return createNormalizedStory({
      id: `jikan-${anime.mal_id}`,
      categoryId: 'anime',
      domain: 'entertainment',
      title,
      summary,
      source: 'MyAnimeList',
      sourceUrl: anime.url,
      imageUrl: anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url,
      publishedAt: anime.aired?.from || new Date().toISOString(),
      tags: anime.genres?.map((g) => g.name) || ['Anime', 'Animation'],
      metrics: {
        points: anime.score ? Math.round(anime.score * 10) / 10 : undefined,
        stars: anime.members
      }
    });
  });
}
