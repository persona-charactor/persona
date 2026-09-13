import type { ExploreStory } from '../../types/explore';
import { safeFetchJson } from '../fetchWithFallback';
import { createNormalizedStory } from '../normalizer';
import { cleanHtml } from '../rssParser';

interface TVMazeScheduleItem {
  id: number;
  url: string;
  name: string;
  airdate: string;
  airtime: string;
  airstamp: string;
  show: {
    id: number;
    url: string;
    name: string;
    type: string;
    language: string;
    genres: string[];
    summary: string | null;
    image: {
      medium: string;
      original: string;
    } | null;
    network: {
      name: string;
    } | null;
    webChannel: {
      name: string;
    } | null;
  };
}

export async function fetchTVMazeStories(): Promise<ExploreStory[]> {
  const url = 'https://api.tvmaze.com/schedule?country=US';
  const schedule = await safeFetchJson<TVMazeScheduleItem[]>(url, 8000);

  if (!Array.isArray(schedule)) {
    return [];
  }

  // Deduplicate by show ID so each show appears once
  const seenShows = new Set<number>();
  const uniqueItems: TVMazeScheduleItem[] = [];

  for (const item of schedule) {
    if (item.show && !seenShows.has(item.show.id)) {
      seenShows.add(item.show.id);
      uniqueItems.push(item);
      if (uniqueItems.length >= 15) break;
    }
  }

  return uniqueItems.map((item) => {
    const show = item.show;
    const networkName = show.network?.name || show.webChannel?.name || 'Television';
    const title = `${show.name}: ${item.name || 'New Episode'}`;
    const summary = show.summary
      ? cleanHtml(show.summary)
      : `New broadcast on ${networkName}.`;

    return createNormalizedStory({
      id: `tvmaze-${item.id}`,
      categoryId: 'tv-series',
      domain: 'entertainment',
      title,
      summary,
      source: `${networkName} (TVMaze)`,
      sourceUrl: show.url || item.url,
      imageUrl: show.image?.original || show.image?.medium || undefined,
      publishedAt: item.airstamp || new Date().toISOString(),
      tags: show.genres || ['TV', 'Series']
    });
  });
}
