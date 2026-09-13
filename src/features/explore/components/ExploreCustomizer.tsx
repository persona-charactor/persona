import React from 'react';
import { Check, RotateCcw, ArrowLeft } from 'lucide-react';
import { EXPLORE_CATEGORIES, EXPLORE_DOMAINS } from '../constants/categories';
import type { ExploreDomain } from '../types/explore';

interface ExploreCustomizerProps {
  enabledCategories: string[];
  onToggleCategory: (categoryId: string) => void;
  onSelectAll: (categories: string[]) => void;
  onResetDefaults: () => void;
  onClose: () => void;
}

export const ExploreCustomizer: React.FC<ExploreCustomizerProps> = ({
  enabledCategories,
  onToggleCategory,
  onSelectAll,
  onResetDefaults,
  onClose
}) => {
  const enabledSet = new Set(enabledCategories);

  const categoriesByDomain = (domain: ExploreDomain) => {
    return EXPLORE_CATEGORIES.filter((c) => c.domain === domain);
  };

  const handleToggleDomain = (domain: ExploreDomain) => {
    const domainCats = categoriesByDomain(domain);
    const allDomainSelected = domainCats.every((c) => enabledSet.has(c.id));

    const next = new Set(enabledCategories);
    if (allDomainSelected) {
      // Unselect all in domain (if more than domain size remain)
      if (next.size > domainCats.length) {
        domainCats.forEach((c) => next.delete(c.id));
      }
    } else {
      // Select all in domain
      domainCats.forEach((c) => next.add(c.id));
    }
    onSelectAll(Array.from(next));
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden animate-in fade-in duration-150">
      {/* Customizer Subheader */}
      <div className="px-5 sm:px-6 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between bg-black/15">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back to Explore feed"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              Personalize Feed
            </h3>
            <p className="text-[11px] font-mono text-[var(--text-muted)]">
              {enabledCategories.length} of {EXPLORE_CATEGORIES.length} topics selected
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onResetDefaults}
            title="Reset to default topics"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono text-[var(--text-secondary)] hover:text-white hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 rounded-lg text-xs font-mono font-medium text-black transition-all cursor-pointer shadow-sm hover:brightness-105"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            Done
          </button>
        </div>
      </div>

      {/* Domain Groups Grid */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scrollbar-thin">
        {EXPLORE_DOMAINS.map((domain) => {
          const domainCats = categoriesByDomain(domain.id);
          const activeCount = domainCats.filter((c) => enabledSet.has(c.id)).length;
          const allSelected = activeCount === domainCats.length;

          return (
            <div
              key={domain.id}
              className="rounded-2xl border border-[var(--border-subtle)] p-4 sm:p-5 bg-white/[0.01]"
            >
              {/* Domain Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)] mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                    {domain.label}
                  </h4>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/5 border border-white/10 text-[var(--text-muted)]">
                    {activeCount}/{domainCats.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleDomain(domain.id)}
                  className="text-[11px] font-mono text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  {allSelected ? 'Clear All' : 'Select All'}
                </button>
              </div>

              {/* Categories Pills / Checkboxes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {domainCats.map((cat) => {
                  const isChecked = enabledSet.has(cat.id);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => onToggleCategory(cat.id)}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        isChecked
                          ? 'border-[var(--accent)]/60 bg-[var(--bg-hover)]'
                          : 'border-[var(--border-subtle)] bg-transparent hover:bg-white/5 hover:border-white/10'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded mt-0.5 flex-shrink-0 flex items-center justify-center transition-all ${
                          isChecked
                            ? 'bg-[var(--accent)] text-black font-bold'
                            : 'border border-[var(--border-subtle)] bg-transparent'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 text-black" strokeWidth={3} />}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-[var(--text-primary)] truncate">
                          {cat.name}
                        </div>
                        {cat.description && (
                          <div className="text-[10px] text-[var(--text-muted)] line-clamp-1 mt-0.5">
                            {cat.description}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
