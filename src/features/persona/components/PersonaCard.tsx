import React from 'react';
import { Check, Sparkles, Quote } from 'lucide-react';
import type { PersonaDefinition } from '../../../core/types/persona';
import { CharacterArtwork } from '../../dashboard/components/characterArtworks';

export interface PersonaCardProps {
  persona: PersonaDefinition;
  isActive: boolean;
  onSelect: (id: string) => void;
  tabIndex?: number;
  onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement>) => void;
}

export const PersonaCard = React.forwardRef<HTMLDivElement, PersonaCardProps>(
  ({ persona, isActive, onSelect, tabIndex = 0, onKeyDown }, ref) => {
    const { colors } = persona.theme;
    const quote = persona.quotes[0];

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (onKeyDown) {
        onKeyDown(e);
      }
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelect(persona.id);
      }
    };

    return (
      <div
        ref={ref}
        role="button"
        tabIndex={tabIndex}
        aria-pressed={isActive}
        aria-label={`Select ${persona.displayName} - ${persona.title || persona.archetype}`}
        onClick={() => onSelect(persona.id)}
        onKeyDown={handleKeyDown}
        className={`group relative flex flex-col justify-between p-5 md:p-6 rounded-3xl cursor-pointer transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] ${
          isActive
            ? 'ring-2 shadow-2xl scale-[1.01]'
            : 'hover:border-white/25 hover:scale-[1.01] hover:shadow-xl'
        }`}
        style={{
          backgroundColor: colors.bgSecondary,
          borderColor: isActive ? colors.accent : colors.border,
          borderWidth: '1px',
          borderStyle: 'solid',
          boxShadow: isActive ? `0 16px 40px -12px ${colors.accentGlow}` : undefined
        }}
      >
        {/* Top Identity Header with Emblem & Active Badge */}
        <div>
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              {/* Character Artwork Thumbnail Emblem */}
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center p-2 transition-transform group-hover:scale-105 overflow-hidden"
                style={{
                  backgroundColor: colors.bgHover,
                  border: `1px solid ${isActive ? colors.accent : 'rgba(255, 255, 255, 0.1)'}`,
                  boxShadow: `0 0 20px -5px ${colors.accentGlow}`
                }}
              >
                <CharacterArtwork
                  id={persona.id}
                  className="w-full h-full object-contain"
                  color={colors.accent}
                />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base md:text-lg font-bold tracking-wider uppercase text-[var(--text-primary)]">
                    {persona.name}
                  </span>
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: colors.accent }}
                  />
                </div>
                <p className="text-xs font-medium text-[var(--text-secondary)] line-clamp-1">
                  {persona.title || persona.archetype}
                </p>
              </div>
            </div>

            {/* Status Badge */}
            {isActive ? (
              <div
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider"
                style={{
                  backgroundColor: colors.accent,
                  color: colors.accentContrast || '#000'
                }}
              >
                <Check className="w-3 h-3 stroke-[3]" />
                <span>ACTIVE</span>
              </div>
            ) : (
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] px-2 py-0.5 rounded-full bg-white/5 border border-white/5">
                {persona.category === 'ORIGINAL_ARCHETYPE' ? 'ARCHETYPE' : 'CHARACTER'}
              </span>
            )}
          </div>

          {/* Tagline / Subtitle */}
          <p className="text-xs italic text-[var(--text-secondary)] mb-3 leading-relaxed">
            "{persona.tagline}"
          </p>

          {/* Preview Quote Wisdom */}
          {quote && (
            <div
              className="p-3 rounded-xl mb-4 text-xs text-[var(--text-secondary)] border border-white/5 flex items-start gap-2"
              style={{ backgroundColor: 'rgba(0, 0, 0, 0.25)' }}
            >
              <Quote className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-[var(--accent)]" />
              <p className="italic line-clamp-2 leading-relaxed">"{quote.quote}"</p>
            </div>
          )}

          {/* Telemetry Trait Meters */}
          <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)] mb-5">
            <div className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] flex items-center justify-between">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[var(--accent)]" /> Core Attributes
              </span>
              {persona.backgroundConfig?.atmosphereEffect && (
                <span className="text-[9px] uppercase tracking-wider text-[var(--text-muted)] opacity-70">
                  Atmosphere: {persona.backgroundConfig.atmosphereEffect}
                </span>
              )}
            </div>
            {persona.traits.map((trait) => (
              <div key={trait.name} className="space-y-0.5">
                <div className="flex justify-between text-[11px] font-mono text-[var(--text-secondary)]">
                  <span className="truncate pr-2">{trait.name}</span>
                  <span style={{ color: colors.accent }}>{trait.value}%</span>
                </div>
                <div className="w-full h-1 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${trait.value}%`,
                      backgroundColor: colors.accent
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Select CTA Button */}
        <div className="pt-2">
          <button
            type="button"
            tabIndex={-1} // Handled by outer card role="button" for cleaner single-tab stop navigation
            onClick={(e) => {
              e.stopPropagation();
              onSelect(persona.id);
            }}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${
              isActive
                ? 'opacity-90'
                : 'hover:brightness-110 active:scale-[0.98]'
            }`}
            style={{
              backgroundColor: isActive ? colors.accent : 'rgba(255, 255, 255, 0.08)',
              color: isActive ? colors.accentContrast || '#000' : 'var(--text-primary)',
              border: `1px solid ${isActive ? colors.accent : 'rgba(255, 255, 255, 0.12)'}`
            }}
          >
            {isActive ? 'Current Alter Ego' : 'Select Character & Mindset'}
          </button>
        </div>
      </div>
    );
  }
);

PersonaCard.displayName = 'PersonaCard';
