import type { ExploreCategory, ExploreDomain } from '../types/explore';

export interface DomainMeta {
  id: ExploreDomain;
  label: string;
  iconName: string;
}

export const EXPLORE_DOMAINS: DomainMeta[] = [
  { id: 'technology', label: 'Technology', iconName: 'Cpu' },
  { id: 'news', label: 'News', iconName: 'Newspaper' },
  { id: 'knowledge', label: 'Knowledge', iconName: 'BookOpen' },
  { id: 'entertainment', label: 'Entertainment', iconName: 'Film' },
  { id: 'sports', label: 'Sports', iconName: 'Trophy' }
];

export const EXPLORE_CATEGORIES: ExploreCategory[] = [
  // --- TECHNOLOGY ---
  { id: 'technology', name: 'Technology', domain: 'technology', description: 'Computing, consumer tech, gadgets & breakthroughs' },
  { id: 'ai', name: 'AI', domain: 'technology', description: 'Artificial Intelligence, machine learning & neural models' },
  { id: 'github-trending', name: 'GitHub Rising', domain: 'technology', description: 'Most starred public repositories created in the last 30 days' },
  { id: 'programming', name: 'Programming', domain: 'technology', description: 'Languages, architecture, frameworks & engineering practices' },
  { id: 'startups', name: 'Startups', domain: 'technology', description: 'Venture, founder journeys, product launches & market shifts' },
  { id: 'startup-funding', name: 'Startup Funding', domain: 'technology', description: 'Rounds and fundraising reported by TechCrunch' },

  // --- NEWS ---
  { id: 'latest-news', name: 'Latest News', domain: 'news', description: 'Top headlines and breaking stories globally' },
  { id: 'world-news', name: 'World', domain: 'news', description: 'International diplomacy, global economy and geopolitics' },
  { id: 'india-news', name: 'India', domain: 'news', description: 'National developments, society and technological milestones' },
  { id: 'business', name: 'Business', domain: 'news', description: 'Markets, financial systems, trade and industry dynamics' },
  { id: 'politics', name: 'Politics', domain: 'news', description: 'Governance, policy, elections and public affairs' },

  // --- KNOWLEDGE ---
  { id: 'history', name: 'History', domain: 'knowledge', description: 'Civilizations, archival discoveries and historic milestones' },
  { id: 'today-in-history', name: 'Today in History', domain: 'knowledge', description: 'Key events that occurred on this day across centuries' },
  { id: 'science', name: 'Science', domain: 'knowledge', description: 'Physics, biology, climate science and scientific breakthroughs' },
  { id: 'space', name: 'Space', domain: 'knowledge', description: 'Astronomy, cosmology, NASA, planetary missions & stargazing' },

  // --- ENTERTAINMENT ---
  { id: 'movies', name: 'Movies', domain: 'entertainment', description: 'Cinema, festival reviews, directors and film releases' },
  { id: 'tv-series', name: 'TV / Series', domain: 'entertainment', description: 'Television, streaming releases, season premieres and criticism' },
  { id: 'anime', name: 'Anime', domain: 'entertainment', description: 'Shonen, seinen, manga adaptations and studio premieres' },
  { id: 'music', name: 'Music', domain: 'entertainment', description: 'Albums, audio engineering, live performances and releases' },

  // --- SPORTS ---
  { id: 'sports', name: 'Sports', domain: 'sports', description: 'General athletic competitions, records and tourneys' },
  { id: 'cricket', name: 'Cricket', domain: 'sports', description: 'Test cricket, international cups, IPL and player stats' },
  { id: 'football', name: 'Football', domain: 'sports', description: 'Global leagues, Champions League, transfers and fixtures' },
  { id: 'f1', name: 'Formula 1', domain: 'sports', description: 'Grand Prix races, constructors championship and driver telemetry' }
];

export const DEFAULT_ENABLED_CATEGORIES: string[] = [
  'technology',
  'ai',
  'github-trending',
  'space',
  'latest-news',
      'world-news', 'startup-funding',
  'science',
  'cricket'
];
