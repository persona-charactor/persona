import { useState, useEffect, useCallback } from 'react';
import type { QuickLinkItem } from '../../../core/types/storage';
import { getStorageService } from '../../../core/storage/storageService';

export function normalizeUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function useQuickLinks() {
  const [quickLinks, setQuickLinks] = useState<QuickLinkItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const storage = getStorageService();

  useEffect(() => {
    let isMounted = true;

    storage
      .get('quickLinks')
      .then((items) => {
        if (isMounted) {
          setQuickLinks(items || []);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.error('Failed to load quick links:', err);
        if (isMounted) setIsLoading(false);
      });

    const unsubscribe = storage.subscribe((changes) => {
      if (changes.quickLinks) {
        setQuickLinks(changes.quickLinks);
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [storage]);

  const addQuickLink = useCallback(
    async (title: string, rawUrl: string) => {
      const url = normalizeUrl(rawUrl);
      const newItem: QuickLinkItem = {
        id: `ql-${Date.now()}`,
        title: title.trim() || url,
        url
      };

      const updated = [...quickLinks, newItem];
      setQuickLinks(updated);
      await storage.set('quickLinks', updated);
    },
    [quickLinks, storage]
  );

  const deleteQuickLink = useCallback(
    async (id: string) => {
      const updated = quickLinks.filter((item) => item.id !== id);
      setQuickLinks(updated);
      await storage.set('quickLinks', updated);
    },
    [quickLinks, storage]
  );

  const updateQuickLink = useCallback(
    async (id: string, title: string, rawUrl: string) => {
      const url = normalizeUrl(rawUrl);
      const updated = quickLinks.map((item) =>
        item.id === id ? { ...item, title: title.trim() || url, url } : item
      );
      setQuickLinks(updated);
      await storage.set('quickLinks', updated);
    },
    [quickLinks, storage]
  );

  return {
    quickLinks,
    isLoading,
    addQuickLink,
    deleteQuickLink,
    updateQuickLink
  };
}
