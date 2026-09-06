import type { AppSettings } from '../../core/types/storage';

export type SearchEngineId = AppSettings['searchEngine'];

export interface SearchEngineConfig {
  id: SearchEngineId;
  name: string;
  url: string;
  placeholder: string;
}

export const SEARCH_ENGINES: Record<SearchEngineId, SearchEngineConfig> = {
  google: {
    id: 'google',
    name: 'Google',
    url: 'https://www.google.com/search?q=',
    placeholder: 'Search Google or type a URL (Press / to focus)'
  },
  duckduckgo: {
    id: 'duckduckgo',
    name: 'DuckDuckGo',
    url: 'https://duckduckgo.com/?q=',
    placeholder: 'Search DuckDuckGo privately or type a URL (Press /)'
  },
  brave: {
    id: 'brave',
    name: 'Brave',
    url: 'https://search.brave.com/search?q=',
    placeholder: 'Search Brave or type a URL (Press /)'
  },
  bing: {
    id: 'bing',
    name: 'Bing',
    url: 'https://www.bing.com/search?q=',
    placeholder: 'Search Bing or type a URL (Press /)'
  },
  ecosia: {
    id: 'ecosia',
    name: 'Ecosia',
    url: 'https://www.ecosia.org/search?q=',
    placeholder: 'Search Ecosia and plant trees (Press /)'
  }
};
