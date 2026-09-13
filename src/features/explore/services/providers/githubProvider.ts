import type { ExploreStory } from '../../types/explore';
import { safeFetchJson } from '../fetchWithFallback';
import { createNormalizedStory } from '../normalizer';

interface GitHubRepoItem {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
  pushed_at: string;
  owner: {
    login: string;
    avatar_url: string;
  };
}

interface GitHubSearchResponse {
  items: GitHubRepoItem[];
}

export async function fetchGitHubTrendingStories(): Promise<ExploreStory[]> {
  const url = 'https://api.github.com/search/repositories?q=stars:>500&sort=updated&order=desc&per_page=15';
  const data = await safeFetchJson<GitHubSearchResponse>(url, 8000, {
    'User-Agent': 'PersonaNewTab-Explore/1.0'
  });

  if (!data || !Array.isArray(data.items)) {
    return [];
  }

  return data.items.map((repo) => {
    const title = `${repo.full_name}: ${repo.description || 'Open source software'}`;
    const summary = repo.description || `Trending on GitHub with ${repo.stargazers_count.toLocaleString()} stars.`;
    return createNormalizedStory({
      id: `gh-${repo.id}`,
      categoryId: 'github-trending',
      domain: 'technology',
      title,
      summary,
      source: 'GitHub',
      sourceUrl: repo.html_url,
      imageUrl: repo.owner?.avatar_url,
      publishedAt: repo.pushed_at || repo.updated_at,
      author: repo.owner?.login,
      tags: [repo.language || 'Code', 'Open Source', 'GitHub'],
      metrics: {
        stars: repo.stargazers_count,
        language: repo.language || undefined
      }
    });
  });
}
