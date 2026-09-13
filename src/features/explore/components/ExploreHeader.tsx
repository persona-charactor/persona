import React from 'react';
import { Compass, Search, X, SlidersHorizontal, RefreshCw } from 'lucide-react';
import type { PersonaDefinition } from '../../../core/types/persona';

interface ExploreHeaderProps {
  persona: PersonaDefinition;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  isCustomizing: boolean;
  onToggleCustomizing: () => void;
  onRefresh: () => void;
  onClose: () => void;
}

export const ExploreHeader: React.FC<ExploreHeaderProps> = ({
  persona,
  searchQuery,
  onSearchChange,
  isCustomizing,
  onToggleCustomizing,
  onRefresh,
  onClose
}) => {
  return (
    <div className="p-4 sm:p-5 border-b border-[var(--border-subtle)] space-y-3 bg-black/10">
      <div className="flex items-center justify-between gap-3">
        {/* Left Branding */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center text-black flex-shrink-0"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                Explore
              </h2>
              <span
                className="text-[10px] font-mono px-2 py-0.2 rounded-full font-semibold border"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent)'
                }}
              >
                {persona.displayName} Hub
              </span>
            </div>
            <p className="text-[11px] font-mono text-[var(--text-muted)]">
              Discover what’s happening across your chosen domains
            </p>
          </div>
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onRefresh}
            title="Refresh Feed"
            aria-label="Refresh Feed"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleCustomizing}
            title="Personalize Feed Categories"
            aria-label="Personalize Feed Categories"
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer border ${
              isCustomizing
                ? 'border-[var(--accent)] text-[var(--text-primary)] bg-white/10'
                : 'border-white/10 text-[var(--text-secondary)] hover:text-white hover:bg-white/5'
            }`}
          >
            <SlidersHorizontal className="w-3 h-3 text-[var(--accent)]" />
            <span className="hidden sm:inline">Customize</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Explore Hub (Escape)"
            title="Close (Escape)"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search Input Bar */}
      {!isCustomizing && (
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--text-muted)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search stories, topics, frameworks, sources..."
            className="w-full pl-9 pr-8 py-2 text-xs rounded-xl bg-white/5 border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all"
            maxLength={100}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:text-white"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
