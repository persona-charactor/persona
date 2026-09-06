import React, { useState } from 'react';
import { Plus, X, Globe } from 'lucide-react';
import { useQuickLinks } from '../hooks/useQuickLinks';
import { getFaviconUrl } from '../utils/favicon';
import { AddQuickLinkModal } from './AddQuickLinkModal';
import type { QuickLinkItem } from '../../../core/types/storage';

export const QuickLinksDock: React.FC = () => {
  const { quickLinks, addQuickLink, deleteQuickLink } = useQuickLinks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleOpenLink = (url: string) => {
    window.location.href = url;
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center select-none">
      {/* Dock Container */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 p-2 rounded-2xl">
        {quickLinks.map((item: QuickLinkItem) => (
          <div
            key={item.id}
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="group relative flex items-center"
          >
            <button
              type="button"
              onClick={() => handleOpenLink(item.url)}
              title={item.url}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95 border border-[var(--border-subtle)] shadow-sm"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-primary)'
              }}
            >
              {/* Favicon / Icon */}
              <img
                src={getFaviconUrl(item.url)}
                alt=""
                className="w-4 h-4 rounded-sm object-contain"
                onError={(e) => {
                  // Fallback to generic globe icon if image fails
                  e.currentTarget.style.display = 'none';
                  const nextSibling = e.currentTarget.nextElementSibling as HTMLElement;
                  if (nextSibling) nextSibling.style.display = 'inline-block';
                }}
              />
              <Globe className="w-4 h-4 text-[var(--accent)] hidden" />
              <span className="tracking-wide text-xs">{item.title}</span>
            </button>

            {/* Quick Delete Trigger */}
            {hoveredId === item.id && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteQuickLink(item.id);
                }}
                title="Remove shortcut"
                className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-500/80 hover:bg-red-500 text-white flex items-center justify-center text-[10px] shadow transition-all cursor-pointer animate-in fade-in zoom-in-75 duration-100"
              >
                <X className="w-2.5 h-2.5" />
              </button>
            )}
          </div>
        ))}

        {/* Add Shortcut Action Pill */}
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-white/20 transition-all border border-dashed border-[var(--border-subtle)] cursor-pointer hover:scale-105 active:scale-95"
          style={{ backgroundColor: 'transparent' }}
          title="Add shortcut"
        >
          <Plus className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span>Add</span>
        </button>
      </div>

      {/* Add Shortcut Modal */}
      <AddQuickLinkModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addQuickLink}
      />
    </div>
  );
};
