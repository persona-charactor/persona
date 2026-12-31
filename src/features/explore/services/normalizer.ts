import type { ExploreStory, ExploreDomain } from '../types/explore';

export function canonicalizeUrl(url: string): string {
  try {
    const parsed = new URL(url);
    // Strip common analytics and tracking parameters
    const paramsToStrip = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_term',
      'utm_content',
      'at_medium',
      'at_campaign',
      'fbclid',
      'gclid',
      'ref'
    ];
    for (const p of paramsToStrip) {
      parsed.searchParams.delete(p);
    }
    return parsed.toString();
  } catch {
    return url.trim();
  }
}

export function formatRelativeTime(isoOrTimestamp: string | number): string {
  const time = typeof isoOrTimestamp === 'number' ? isoOrTimestamp : Date.parse(isoOrTimestamp);
  if (isNaN(time)) return 'Date unavailable';
  if (time > Date.now() + 60000) return 'Scheduled';

  const elapsedMs = Math.max(0, Date.now() - time);
  const seconds = Math.floor(elapsedMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;

  const date = new Date(time);
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.ceil(words / 180);
  return Math.max(1, Math.min(minutes, 15));
}

export function normalizeStoryTitle(title: string): string {
  return title
    .replace(/\s*[-–|]\s*(BBC News|The Verge|Ars Technica|TechCrunch|Deadline|Reuters|NASA|MyAnimeList|GitHub|Wikipedia|Dev\.to).*$/i, '')
    .trim();
}

export function deduplicateAndSortStories(stories: ExploreStory[]): ExploreStory[] {
  const seenUrls = new Set<string>();
  const seenTitles = new Set<string>();
  const deduplicated: ExploreStory[] = [];

  for (const story of stories) {
    if (!story.sourceUrl || !story.title) continue;

    const canonicalUrl = canonicalizeUrl(story.sourceUrl);
    try {
      const url = new URL(canonicalUrl);
      if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) continue;
    } catch { continue; }
    const normalizedTitle = story.title.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, '') || canonicalUrl;

    if (seenUrls.has(canonicalUrl) || seenTitles.has(normalizedTitle)) {
      continue;
    }

    seenUrls.add(canonicalUrl);
    seenTitles.add(normalizedTitle);

    deduplicated.push({
      ...story,
      sourceUrl: canonicalUrl,
      articleUrl: canonicalUrl,
      publishedRelative: formatRelativeTime(story.publishedAt)
    });
  }

  // Sort strictly by published date descending (newest first)
  return deduplicated.sort((a, b) => {
    const timeA = Date.parse(a.publishedAt) || 0;
    const timeB = Date.parse(b.publishedAt) || 0;
    return timeB - timeA;
  });
}

export interface RawStoryInput {
  id?: string;
  categoryId: string;
  domain: ExploreDomain;
  title: string;
  summary: string;
  source: string;
  sourceUrl: string;
  imageUrl?: string;
  publishedAt?: string;
  author?: string;
  tags?: string[];
  metrics?: ExploreStory['metrics'];
}

export function createNormalizedStory(input: RawStoryInput): ExploreStory {
  const canonicalUrl = canonicalizeUrl(input.sourceUrl);
  const cleanTitle = normalizeStoryTitle(input.title);
  const publishedAt = input.publishedAt && !isNaN(Date.parse(input.publishedAt))
    ? new Date(input.publishedAt).toISOString()
    : '';

  const id = input.id || `story-${input.categoryId}-${Math.abs(hashString(canonicalUrl))}`;

  return {
    id,
    categoryId: input.categoryId,
    domain: input.domain,
    title: cleanTitle,
    summary: input.summary || cleanTitle,
    source: input.source,
    sourceUrl: canonicalUrl,
    articleUrl: canonicalUrl,
    imageUrl: input.imageUrl,
    publishedAt,
    publishedRelative: formatRelativeTime(publishedAt),
    readingTimeMinutes: estimateReadingTime(`${cleanTitle} ${input.summary}`),
    author: input.author,
    tags: input.tags,
    metrics: input.metrics
  };
}

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}
