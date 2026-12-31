import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import type { ExploreStory, ExplorePreferences } from '../types/explore';
import { getExploreService } from '../services/exploreService';
import { DEFAULT_ENABLED_CATEGORIES, EXPLORE_CATEGORIES } from '../constants/categories';
import { getStorageService } from '../../../core/storage/storageService';

export function useExplore(isOpen = true) {
  const [activeTab, setActiveTab] = useState<string>('for-you');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [preferences, setPreferences] = useState<ExplorePreferences>({
    enabledCategories: DEFAULT_ENABLED_CATEGORIES
  });
  const [featuredStory, setFeaturedStory] = useState<ExploreStory | null>(null);
  const [stories, setStories] = useState<ExploreStory[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isCached, setIsCached] = useState<boolean>(false);
  const [isCustomizing, setIsCustomizing] = useState<boolean>(false);

  const storageService = useMemo(() => getStorageService(), []);
  const exploreService = useMemo(() => getExploreService(), []);

  // 1. Load preferences from local-first storage
  useEffect(() => {
    let isMounted = true;

    const loadPrefs = async () => {
      try {
        const stored = await storageService.get('explorePreferences');
        if (isMounted && stored && Array.isArray(stored.enabledCategories)) {
          setPreferences(stored);
        }
      } catch (err) {
        console.error('Failed to load explore preferences:', err);
      }
    };

    void loadPrefs();

    // Subscribe to storage changes
    const unsubscribe = storageService.subscribe((changes) => {
      if (changes.explorePreferences && isMounted) {
        setPreferences(changes.explorePreferences);
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [storageService]);

  // 2. Fetch live feed based on active tab, search query, and current preferences
  const sequence = useRef(0);
  const refreshFeed = useCallback(
    async (forceFresh = false) => {
      const request = ++sequence.current;
      setIsLoading(true);
      setError(null);

      try {
        const { featured, stories: list, isCached: wasCached } = await exploreService.getFeed(
          activeTab,
          preferences,
          searchQuery,
          forceFresh
        );
        if (request !== sequence.current) return;
        setFeaturedStory(featured);
        setStories(list);
        setIsCached(Boolean(wasCached));
      } catch (err: unknown) {
        if (request !== sequence.current) return;
        setFeaturedStory(null);
        setStories([]);
        console.warn('Failed to fetch real-time explore feed:', err);
        const msg = err instanceof Error ? err.message : 'Unable to connect to live external sources.';
        setError(msg);
      } finally {
        if (request === sequence.current) setIsLoading(false);
      }
    },
    [activeTab, preferences, searchQuery, exploreService]
  );

  useEffect(() => {
    if (!isOpen) return;
    void refreshFeed(false);
    return () => { sequence.current++; };
  }, [refreshFeed, isOpen]);

  // 3. Save updated categories to storage
  const updateEnabledCategories = useCallback(
    async (newCategories: string[]) => {
      const updated: ExplorePreferences = { enabledCategories: newCategories };
      setPreferences(updated);
      try {
        await storageService.set('explorePreferences', updated);
      } catch (err) {
        console.error('Failed to persist explore preferences:', err);
      }
    },
    [storageService]
  );

  // 4. Toggle a single category
  const toggleCategory = useCallback(
    async (categoryId: string) => {
      const current = new Set(preferences.enabledCategories);
      if (current.has(categoryId)) {
        // Keep at least 1 category enabled
        if (current.size > 1) {
          current.delete(categoryId);
        }
      } else {
        current.add(categoryId);
      }
      await updateEnabledCategories(Array.from(current));
    },
    [preferences.enabledCategories, updateEnabledCategories]
  );

  // 5. Active tabs list for the top navigation pill bar:
  // "For You", "All", plus all enabled categories in configured order
  const activeTabsList = useMemo(() => {
    const enabledSet = new Set(preferences.enabledCategories);
    const enabledCats = EXPLORE_CATEGORIES.filter((c) => enabledSet.has(c.id));
    return [
      { id: 'for-you', name: 'For You', domain: undefined },
      { id: 'all', name: 'All', domain: undefined },
      ...enabledCats
    ];
  }, [preferences.enabledCategories]);

  return {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    preferences,
    updateEnabledCategories,
    toggleCategory,
    featuredStory,
    stories,
    isLoading,
    error,
    isCached,
    isCustomizing,
    setIsCustomizing,
    refreshFeed,
    activeTabsList
  };
}
