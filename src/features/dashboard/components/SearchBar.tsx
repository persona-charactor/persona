import React, { useState, useRef, useEffect } from 'react';
import { Globe, ArrowRight } from 'lucide-react';
import { SEARCH_ENGINES, type SearchEngineId } from '../types';

interface SearchBarProps {
  currentEngineId?: SearchEngineId;
  onEngineChange?: (engine: SearchEngineId) => void;
}

export function isDirectUrl(query: string): boolean {
  const trimmed = query.trim();
  if (/^https?:\/\//i.test(trimmed)) return true;
  // Domain pattern with at least one dot and no spaces
  if (/^[a-z0-9-]+(\.[a-z0-9-]+)+([/?#].*)?$/i.test(trimmed)) return true;
  return false;
}

export function buildSearchUrl(query: string, engineId: SearchEngineId = 'google'): string {
  const trimmed = query.trim();
  if (!trimmed) return '';

  if (isDirectUrl(trimmed)) {
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  }

  const engine = SEARCH_ENGINES[engineId] || SEARCH_ENGINES.google;
  return `${engine.url}${encodeURIComponent(trimmed)}`;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  currentEngineId = 'google',
  onEngineChange
}) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [showEngineMenu, setShowEngineMenu] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeEngine = SEARCH_ENGINES[currentEngineId] || SEARCH_ENGINES.google;

  // Global keyboard shortcut: `/` to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid focusing if typing in an input, textarea, or contentEditable
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return;
      }

      if (e.key === '/') {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const destination = buildSearchUrl(query, currentEngineId);
    if (destination) {
      window.location.href = destination;
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto relative select-none">
      <form
        onSubmit={handleSubmit}
        className={`relative flex items-center w-full h-12 px-4 rounded-full transition-all duration-300 ${
          isFocused ? 'ring-2 shadow-2xl scale-[1.01]' : 'hover:border-white/20'
        }`}
        style={{
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-subtle)',
          borderColor: isFocused ? 'var(--border-focus)' : 'var(--border-subtle)',
          boxShadow: isFocused ? '0 12px 32px -8px var(--accent-glow)' : '0 4px 20px -4px rgba(0,0,0,0.3)',
          backdropFilter: 'blur(24px)'
        }}
      >
        {/* Search Engine Selector Trigger */}
        <div className="relative mr-2.5">
          <button
            type="button"
            onClick={() => setShowEngineMenu((prev) => !prev)}
            aria-label={`Current search engine: ${activeEngine.name}. Click to change.`}
            className="flex items-center gap-1.5 px-2 py-1 rounded-full text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span className="hidden sm:inline">{activeEngine.name}</span>
          </button>

          {/* Engine Dropdown Popover */}
          {showEngineMenu && (
            <div
              className="absolute left-0 top-10 z-30 min-w-[150px] p-1.5 rounded-xl border border-[var(--border-subtle)] shadow-xl space-y-1 animate-in fade-in zoom-in-95 duration-150"
              style={{ backgroundColor: 'var(--bg-primary)' }}
            >
              {Object.values(SEARCH_ENGINES).map((engine) => (
                <button
                  key={engine.id}
                  type="button"
                  onClick={() => {
                    onEngineChange?.(engine.id);
                    setShowEngineMenu(false);
                    inputRef.current?.focus();
                  }}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-mono transition-colors flex items-center justify-between cursor-pointer ${
                    engine.id === currentEngineId
                      ? 'bg-white/10 text-[var(--accent)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{engine.name}</span>
                  {engine.id === currentEngineId && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search Input */}
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            setIsFocused(false);
            // Delay closing menu so clicks inside popover work
            setTimeout(() => setShowEngineMenu(false), 200);
          }}
          placeholder={activeEngine.placeholder}
          aria-label="Search or enter URL"
          className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none tracking-wide"
        />

        {/* Submit / Action Indicator */}
        <div className="flex items-center ml-2">
          {query.trim() ? (
            <button
              type="submit"
              aria-label="Submit search"
              className="w-7 h-7 rounded-full flex items-center justify-center text-black transition-all transform active:scale-90 cursor-pointer shadow"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          ) : (
            <kbd
              onClick={() => inputRef.current?.focus()}
              className="hidden sm:inline-flex items-center justify-center w-5 h-5 text-[10px] font-mono text-[var(--text-muted)] border border-white/10 rounded bg-white/5 cursor-pointer hover:border-white/20 transition-colors"
              title="Press / to focus search"
            >
              /
            </kbd>
          )}
        </div>
      </form>
    </div>
  );
};
