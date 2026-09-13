import React from 'react';
import { Sparkles, Compass } from 'lucide-react';

interface TabItem {
  id: string;
  name: string;
}

interface ExploreCategoryBarProps {
  tabs: TabItem[];
  activeTabId: string;
  onSelectTab: (tabId: string) => void;
  onOpenCustomize: () => void;
}

export const ExploreCategoryBar: React.FC<ExploreCategoryBarProps> = ({
  tabs,
  activeTabId,
  onSelectTab,
  onOpenCustomize
}) => {
  return (
    <div className="flex items-center gap-1.5 px-4 sm:px-6 py-2 border-b border-[var(--border-subtle)] overflow-x-auto scrollbar-none bg-black/10">
      {tabs.map((tab) => {
        const isActive = activeTabId === tab.id;
        const isForYou = tab.id === 'for-you';
        const isAll = tab.id === 'all';

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-all whitespace-nowrap cursor-pointer select-none flex-shrink-0 border ${
              isActive
                ? 'border-[var(--accent)] text-[var(--text-primary)] font-semibold shadow-sm'
                : 'border-transparent text-[var(--text-secondary)] hover:text-white hover:bg-white/5 hover:border-white/10'
            }`}
            style={{
              backgroundColor: isActive ? 'var(--bg-hover)' : 'transparent'
            }}
          >
            {isForYou && <Sparkles className="w-3 h-3 text-[var(--accent)]" />}
            {isAll && <Compass className="w-3 h-3 opacity-60" />}
            <span>{tab.name}</span>
          </button>
        );
      })}

      <button
        type="button"
        onClick={onOpenCustomize}
        className="ml-auto px-2.5 py-1 rounded-lg text-[11px] font-mono text-[var(--text-muted)] hover:text-[var(--accent)] hover:bg-white/5 transition-colors cursor-pointer flex-shrink-0 border border-dashed border-white/10"
      >
        + Edit
      </button>
    </div>
  );
};
