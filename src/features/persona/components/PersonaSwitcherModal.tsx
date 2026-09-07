import React, { useEffect, useState, useMemo, useRef } from 'react';
import { X, SlidersHorizontal, Search, Sparkles } from 'lucide-react';
import { usePersona } from '../context/PersonaContext';
import { PersonaCard } from './PersonaCard';

interface PersonaSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type CategoryTab = 'all' | 'heroes' | 'cinema' | 'anime' | 'archetypes';

export const PersonaSwitcherModal: React.FC<PersonaSwitcherModalProps> = ({
  isOpen,
  onClose
}) => {
  const { currentPersona, availablePersonas, setPersonaId } = usePersona();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<CategoryTab>('all');

  const searchInputRef = useRef<HTMLInputElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Keyboard accessibility: Close on Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Reset filters and auto-focus search input on modal open
  useEffect(() => {
    if (isOpen) {
      setSearchQuery('');
      setActiveTab('all');
      // Gentle microtask delay to allow DOM transition to render
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  // Filter personas based on tab and search query
  const filteredPersonas = useMemo(() => {
    return availablePersonas.filter((p) => {
      // 1. Category Tab Filter
      if (activeTab === 'heroes') {
        const heroIds = ['batman', 'iron-man', 'tony-stark', 'spider-man', 'superman'];
        if (!heroIds.includes(p.id)) return false;
      } else if (activeTab === 'cinema') {
        const cinemaIds = ['sherlock', 'thomas-shelby', 'john-wick'];
        if (!cinemaIds.includes(p.id)) return false;
      } else if (activeTab === 'anime') {
        if (p.category !== 'ANIME_CHARACTER') return false;
      } else if (activeTab === 'archetypes') {
        if (p.category !== 'ORIGINAL_ARCHETYPE') return false;
      }

      // 2. Search Query Filter
      if (!searchQuery.trim()) return true;
      const query = searchQuery.toLowerCase().trim();
      return (
        p.name.toLowerCase().includes(query) ||
        p.displayName.toLowerCase().includes(query) ||
        (p.title && p.title.toLowerCase().includes(query)) ||
        (p.subtitle && p.subtitle.toLowerCase().includes(query)) ||
        p.archetype.toLowerCase().includes(query) ||
        p.tagline.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    });
  }, [availablePersonas, activeTab, searchQuery]);

  // Clear or resize card refs when filtered list changes
  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, filteredPersonas.length);
  }, [filteredPersonas.length]);

  if (!isOpen) return null;

  const handleSelectPersona = async (id: string) => {
    await setPersonaId(id);
    // Smooth transition before closing
    setTimeout(() => {
      onClose();
    }, 180);
  };

  const focusCard = (index: number) => {
    if (index >= 0 && index < filteredPersonas.length) {
      const el = cardRefs.current[index];
      if (el) {
        el.focus();
        el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
  };

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLDivElement>, index: number) => {
    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        focusCard((index + 1) % filteredPersonas.length);
        break;
      case 'ArrowLeft':
        e.preventDefault();
        focusCard((index - 1 + filteredPersonas.length) % filteredPersonas.length);
        break;
      case 'ArrowDown':
        e.preventDefault();
        if (index + 2 < filteredPersonas.length) {
          focusCard(index + 2);
        } else if (index + 1 < filteredPersonas.length) {
          focusCard(index + 1);
        }
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (index >= 2) {
          focusCard(index - 2);
        } else {
          // Jump back up to search input
          searchInputRef.current?.focus();
        }
        break;
      case 'Home':
        e.preventDefault();
        focusCard(0);
        break;
      case 'End':
        e.preventDefault();
        focusCard(filteredPersonas.length - 1);
        break;
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusCard(0);
    } else if (e.key === 'Enter') {
      const first = filteredPersonas[0];
      if (first) {
        e.preventDefault();
        handleSelectPersona(first.id);
      }
    }
  };

  const tabs: { id: CategoryTab; label: string; count?: number }[] = [
    { id: 'all', label: 'All Characters', count: availablePersonas.length },
    {
      id: 'heroes',
      label: 'Comics & Heroes',
      count: availablePersonas.filter((p) =>
        ['batman', 'iron-man', 'tony-stark', 'spider-man', 'superman'].includes(p.id)
      ).length
    },
    {
      id: 'cinema',
      label: 'Cinema & TV',
      count: availablePersonas.filter((p) =>
        ['sherlock', 'thomas-shelby', 'john-wick'].includes(p.id)
      ).length
    },
    {
      id: 'anime',
      label: 'Anime & Shonen',
      count: availablePersonas.filter((p) => p.category === 'ANIME_CHARACTER').length
    },
    {
      id: 'archetypes',
      label: 'Original Archetypes',
      count: availablePersonas.filter((p) => p.category === 'ORIGINAL_ARCHETYPE').length
    }
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Character Settings & Selection"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 animate-in fade-in duration-200"
    >
      {/* Backdrop Scrim */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Window */}
      <div
        className="relative z-10 max-w-5xl w-full max-h-[92vh] flex flex-col rounded-3xl overflow-hidden transition-all duration-300 shadow-2xl border border-[var(--border-subtle)]"
        style={{
          backgroundColor: 'var(--bg-primary)',
          boxShadow: '0 25px 70px -15px var(--accent-glow)'
        }}
      >
        {/* Modal Header */}
        <div className="p-6 md:p-8 border-b border-[var(--border-subtle)] space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)] uppercase tracking-wider">
                <SlidersHorizontal className="w-3.5 h-3.5" /> Character Settings & Mindset Selection
              </div>
              <h2 className="text-2xl md:text-3xl font-light tracking-tight text-[var(--text-primary)]">
                Select Your Active Character
              </h2>
              <p className="text-xs text-[var(--text-secondary)] max-w-xl">
                Choosing a character immediately updates your full-screen environment background,
                visual identity, accent theme, and daily mindset directives.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Character Settings (Escape)"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10 transition-colors cursor-pointer flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Bar & Category Tabs */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pt-2">
            {/* Search Input with Keyboard Arrow Navigation Cue */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search characters (Press ↓ to browse cards)..."
                className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-white/5 border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[var(--text-muted)] hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Character categories"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none"
            >
              {tabs.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isSelected}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      isSelected
                        ? 'bg-[var(--accent)] text-black font-semibold shadow-sm'
                        : 'bg-white/5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {tab.count !== undefined && (
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                          isSelected ? 'bg-black/20 text-black' : 'bg-white/10 text-[var(--text-muted)]'
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Persona Cards Grid (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          {filteredPersonas.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <Sparkles className="w-8 h-8 text-[var(--text-muted)] mx-auto opacity-50" />
              <p className="text-sm text-[var(--text-secondary)]">
                No characters found matching "{searchQuery}".
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveTab('all');
                  searchInputRef.current?.focus();
                }}
                className="text-xs font-mono text-[var(--accent)] hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div
              role="grid"
              aria-label="Available characters"
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {filteredPersonas.map((persona, idx) => (
                <PersonaCard
                  key={persona.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  persona={persona}
                  isActive={persona.id === currentPersona.id}
                  onSelect={handleSelectPersona}
                  onKeyDown={(e) => handleCardKeyDown(e, idx)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Modal Footer with Keyboard Navigation Guidance */}
        <div className="p-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-[var(--text-muted)] bg-black/20">
          <div className="flex items-center gap-2">
            <span>Keys:</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">↑ ↓ ← →</kbd>
            <span>Navigate</span>
            <span className="opacity-40">•</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">Enter</kbd>
            <span>Select</span>
            <span className="opacity-40">•</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">Esc</kbd>
            <span>Exit</span>
          </div>

          <div className="text-[10px] text-[var(--text-secondary)]">
            Instant background, palette, & mindset synchronization
          </div>
        </div>
      </div>
    </div>
  );
};
