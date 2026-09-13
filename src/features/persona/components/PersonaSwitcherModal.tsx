import React, { useEffect, useState, useMemo, useRef } from 'react';
import { X, SlidersHorizontal, Search, Sparkles } from 'lucide-react';
import { usePersona } from '../context/PersonaContext';
import { PersonaCard } from './PersonaCard';
import { useFloatingPanel } from '../../../core/hooks/useFloatingPanel';

interface PersonaSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLElement | null>;
}

type CategoryTab = 'all' | 'heroes' | 'cinema' | 'anime';

export const PersonaSwitcherModal: React.FC<PersonaSwitcherModalProps> = ({
  isOpen,
  onClose,
  triggerRef
}) => {
  const { currentPersona, availablePersonas, setPersonaId } = usePersona();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<CategoryTab>('all');

  const panelRef = useFloatingPanel({ isOpen, onClose, triggerRef });
  const searchInputRef = useRef<HTMLInputElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Filter out legacy original archetypes completely from the UI
  const nonArchetypePersonas = useMemo(() => {
    return availablePersonas.filter((p) => p.category !== 'ORIGINAL_ARCHETYPE');
  }, [availablePersonas]);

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
    return nonArchetypePersonas.filter((p) => {
      // 1. Category Tab Filter
      if (activeTab === 'heroes') {
        const heroIds = ['batman', 'iron-man', 'tony-stark', 'spider-man', 'superman', 'steve-rogers'];
        if (!heroIds.includes(p.id)) return false;
      } else if (activeTab === 'cinema') {
        const cinemaIds = [
          'sherlock',
          'thomas-shelby',
          'john-wick',
          'walter-white',
          'tyler-durden',
          'michael-corleone',
          'rust-cohle',
          'arthur-morgan',
          'geralt'
        ];
        if (!cinemaIds.includes(p.id)) return false;
      } else if (activeTab === 'anime') {
        const animeIds = [
          'naruto',
          'goku',
          'guts',
          'thorfinn',
          'eren-yeager',
          'levi-ackerman',
          'itachi',
          'sasuke',
          'lelouch',
          'light-yagami',
          'spike-spiegel',
          'musashi',
          'gojo',
          'vegeta'
        ];
        if (p.category === 'ANIME_CHARACTER' || animeIds.includes(p.id)) return true;
        return false;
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
  }, [nonArchetypePersonas, activeTab, searchQuery]);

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
    { id: 'all', label: 'All Characters', count: nonArchetypePersonas.length },
    {
      id: 'cinema',
      label: 'Cinema & TV',
      count: nonArchetypePersonas.filter((p) =>
        ['sherlock', 'thomas-shelby', 'john-wick', 'walter-white', 'tyler-durden', 'michael-corleone', 'rust-cohle', 'arthur-morgan', 'geralt'].includes(p.id)
      ).length
    },
    {
      id: 'anime',
      label: 'Anime & Manga',
      count: nonArchetypePersonas.filter((p) =>
        p.category === 'ANIME_CHARACTER' ||
        ['naruto', 'goku', 'guts', 'thorfinn', 'eren-yeager', 'levi-ackerman', 'itachi', 'sasuke', 'lelouch', 'light-yagami', 'spike-spiegel', 'musashi', 'gojo', 'vegeta'].includes(p.id)
      ).length
    },
    {
      id: 'heroes',
      label: 'Comics & Heroes',
      count: nonArchetypePersonas.filter((p) =>
        ['batman', 'iron-man', 'tony-stark', 'spider-man', 'superman', 'steve-rogers'].includes(p.id)
      ).length
    }
  ];

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label="Character Settings & Selection"
      className="fixed top-12 sm:top-14 right-4 sm:right-6 md:right-8 z-50 w-[calc(100vw-32px)] sm:w-[560px] md:w-[680px] lg:w-[780px] max-h-[calc(100vh-80px)] flex flex-col rounded-2xl border border-[var(--border-subtle)] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 select-none"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        backdropFilter: 'blur(28px)',
        boxShadow: '0 20px 50px -10px rgba(0, 0, 0, 0.7), 0 0 35px -10px var(--accent-glow)'
      }}
    >
      {/* Modal Header */}
      <div className="p-4 sm:p-5 border-b border-[var(--border-subtle)] space-y-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)] uppercase tracking-wider">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Character Settings & Mindset Selection
            </div>
            <h2 className="text-xl sm:text-2xl font-light tracking-tight text-[var(--text-primary)]">
              Select Your Active Character
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Character Settings (Escape)"
            title="Close (Escape)"
            className="w-6 h-6 rounded flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:bg-white/10 transition-all cursor-pointer flex-shrink-0"
          >
            <X className="w-4 h-4" />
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
  );
};
