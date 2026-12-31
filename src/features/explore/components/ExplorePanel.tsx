import React from 'react';
import type { PersonaDefinition } from '../../../core/types/persona';
import { useExplore } from '../hooks/useExplore';
import { ExploreHeader } from './ExploreHeader';
import { ExploreCategoryBar } from './ExploreCategoryBar';
import { ExploreFeaturedCard } from './ExploreFeaturedCard';
import { ExploreStoryCard } from './ExploreStoryCard';
import { ExploreCustomizer } from './ExploreCustomizer';
import { useFloatingPanel } from '../../../core/hooks/useFloatingPanel';
import { DEFAULT_ENABLED_CATEGORIES, EXPLORE_CATEGORIES } from '../constants/categories';
import { Newspaper, AlertCircle, RotateCcw, WifiOff } from 'lucide-react';

export interface ExplorePanelProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLElement | null>;
  persona: PersonaDefinition;
}

export const ExplorePanel: React.FC<ExplorePanelProps> = ({
  isOpen,
  onClose,
  triggerRef,
  persona
}) => {
  const panelRef = useFloatingPanel({ isOpen, onClose, triggerRef });

  const {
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
  } = useExplore(isOpen);

  if (!isOpen) return null;

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label="Explore News & Knowledge Hub"
      className="fixed top-12 sm:top-14 right-4 sm:right-6 md:right-8 z-50 w-[calc(100vw-32px)] sm:w-[620px] md:w-[740px] lg:w-[860px] max-h-[calc(100vh-80px)] flex flex-col rounded-2xl border border-[var(--border-subtle)] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 select-none"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        backdropFilter: 'blur(28px)',
        boxShadow: '0 20px 50px -10px rgba(0, 0, 0, 0.7), 0 0 35px -10px var(--accent-glow)'
      }}
    >
      {/* 1. Panel Header */}
      <ExploreHeader
        persona={persona}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isCustomizing={isCustomizing}
        onToggleCustomizing={() => setIsCustomizing((prev) => !prev)}
        onRefresh={() => refreshFeed(true)}
        onClose={onClose}
      />

      {/* 2. Main View (Customizer View OR Editorial Feed) */}
      {isCustomizing ? (
        <ExploreCustomizer
          enabledCategories={preferences.enabledCategories}
          onToggleCategory={toggleCategory}
          onSelectAll={updateEnabledCategories}
          onResetDefaults={() => updateEnabledCategories(DEFAULT_ENABLED_CATEGORIES)}
          onClose={() => setIsCustomizing(false)}
        />
      ) : (
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          {/* Category Pill Tabs */}
          <ExploreCategoryBar
            tabs={activeTabsList}
            activeTabId={activeTab}
            onSelectTab={setActiveTab}
            onOpenCustomize={() => setIsCustomizing(true)}
          />

          {['world-news', 'latest-news', 'startup-funding', 'github-trending'].includes(activeTab) && (
            <p className="px-4 py-2 text-xs text-[var(--text-secondary)]">
              {activeTab === 'github-trending'
                ? 'GitHub Rising · New public repositories from the last 30 days, ranked by total stars.'
                : activeTab === 'startup-funding'
                  ? 'TechCrunch · Startup financing headlines from the Funding feed. Open the article for round details.'
                  : 'BBC · Publisher domain checked. Read the original report for context and corrections.'}
            </p>
          )}

          {/* Cached / Offline Notification Banner */}
          {isCached && !isLoading && (
            <div className="px-4 sm:px-6 py-2 bg-amber-500/10 border-b border-amber-500/20 flex items-center justify-between text-[11px] font-mono text-amber-300/90">
              <div className="flex items-center gap-2">
                <WifiOff className="w-3.5 h-3.5 text-amber-400" />
                <span>Showing cached stories · Live sources temporarily unreachable</span>
              </div>
              <button
                type="button"
                onClick={() => refreshFeed(true)}
                className="hover:text-white underline cursor-pointer flex items-center gap-1"
              >
                <span>Retry</span>
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* Feed Content Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scrollbar-thin">
            {isLoading ? (
              /* Premium Skeleton Loading State */
              <div className="space-y-6 animate-pulse">
                {/* Featured Skeleton */}
                <div className="w-full h-48 sm:h-56 rounded-2xl bg-white/[0.04] border border-white/5 flex flex-col sm:flex-row overflow-hidden">
                  <div className="w-full sm:w-[45%] h-32 sm:h-full bg-white/[0.06]" />
                  <div className="flex-1 p-5 space-y-3">
                    <div className="w-20 h-4 bg-white/10 rounded" />
                    <div className="w-3/4 h-5 bg-white/10 rounded" />
                    <div className="w-full h-3 bg-white/5 rounded" />
                    <div className="w-2/3 h-3 bg-white/5 rounded" />
                  </div>
                </div>

                {/* Grid Skeletons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className="h-44 rounded-2xl bg-white/[0.03] border border-white/5 p-4 flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <div className="w-16 h-3.5 bg-white/10 rounded" />
                        <div className="w-full h-4 bg-white/10 rounded" />
                        <div className="w-5/6 h-3 bg-white/5 rounded" />
                      </div>
                      <div className="w-1/2 h-3 bg-white/5 rounded" />
                    </div>
                  ))}
                </div>
              </div>
            ) : error && !featuredStory && stories.length === 0 ? (
              /* Network / Feed Error State */
              <div className="py-16 flex flex-col items-center justify-center text-center px-4 space-y-3">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-red-500/20 text-red-400 border border-red-500/30">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                    Couldn't load latest stories
                  </h4>
                  <p className="text-xs text-[var(--text-muted)] max-w-sm">
                    {error || 'Unable to connect to external live sources. Please verify your connection.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => refreshFeed(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-medium border border-white/10 hover:bg-white/5 transition-all cursor-pointer text-[var(--accent)]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Try Again</span>
                </button>
              </div>
            ) : !featuredStory && stories.length === 0 ? (
              /* Empty State */
              <div className="py-16 flex flex-col items-center justify-center text-center px-4 space-y-3">
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center text-black"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  <Newspaper className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                    No stories match your criteria
                  </h4>
                  <p className="text-xs text-[var(--text-muted)] max-w-sm">
                    {searchQuery
                      ? `No articles found matching "${searchQuery}". Try a different keyword.`
                      : 'You currently have no categories active for this view.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (searchQuery) setSearchQuery('');
                    else setIsCustomizing(true);
                  }}
                  className="px-3 py-1.5 rounded-xl text-xs font-mono font-medium border border-white/10 hover:bg-white/5 transition-all cursor-pointer text-[var(--accent)]"
                >
                  {searchQuery ? 'Clear Search' : 'Customize Topics'}
                </button>
              </div>
            ) : (
              <>
                {/* Featured / Hero Story */}
                {featuredStory && !searchQuery && (
                  <section>
                    <ExploreFeaturedCard story={featuredStory} />
                  </section>
                )}

                {/* Latest Stories Grid */}
                {stories.length > 0 && (
                  <section className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-[var(--text-secondary)]">
                        {searchQuery ? `Search Results (${stories.length})` : activeTab === 'github-trending' ? 'More projects' : 'Latest Stories'}
                      </h4>
                      <span className="text-[10px] font-mono text-[var(--text-muted)]">
                        Real-time telemetry
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                      {stories.map((story) => (
                        <ExploreStoryCard key={story.id} story={story} />
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}
          </div>

          {/* Panel Minimal Footer */}
          <div className="px-5 py-2.5 border-t border-[var(--border-subtle)] bg-black/15 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
              <span>
                {activeTab === 'for-you'
                  ? 'Personalized for you'
                  : activeTab === 'all'
                  ? 'All Active Categories'
                  : EXPLORE_CATEGORIES.find((c) => c.id === activeTab)?.name || 'Feed'}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsCustomizing(true)}
                className="hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                Customize ({preferences.enabledCategories.length})
              </button>
              <span className="opacity-40">•</span>
              <span>Esc to close</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
