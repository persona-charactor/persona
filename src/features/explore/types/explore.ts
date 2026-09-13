export type ExploreDomain = 'news' | 'knowledge' | 'technology' | 'entertainment' | 'sports';

export interface ExploreCategory {
  id: string;
  name: string;
  domain: ExploreDomain;
  description?: string;
  badge?: string;
}

export interface ExploreStory {
  id: string;
  categoryId: string;
  domain: ExploreDomain;
  title: string;
  summary: string;
  source: string;
  sourceUrl: string; // The canonical original article URL
  articleUrl?: string; // Optional direct alias
  imageUrl?: string;
  publishedAt: string; // ISO 8601 string
  publishedRelative: string;
  readingTimeMinutes: number;
  isFeatured?: boolean;
  author?: string;
  tags?: string[];
  isCached?: boolean; // True if delivered from fallback cache during network disconnection
  metrics?: {
    stars?: number;
    points?: number;
    comments?: number;
    year?: number;
    language?: string;
  };
}

export interface ExplorePreferences {
  enabledCategories: string[];
}

export interface ExploreFilterState {
  activeTabId: string; // 'for-you' | 'all' | categoryId
  searchQuery: string;
  domainFilter?: ExploreDomain | 'all';
}
