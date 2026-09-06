import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import type { PersonaDefinition } from '../../../core/types/persona';

interface PersonaCardProps {
  persona: PersonaDefinition;
  isActive: boolean;
  onSelect: (id: string) => void;
}

export const PersonaCard: React.FC<PersonaCardProps> = ({
  persona,
  isActive,
  onSelect
}) => {
  const { colors } = persona.theme;

  return (
    <div
      onClick={() => onSelect(persona.id)}
      className={`group relative flex flex-col justify-between p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
        isActive
          ? 'ring-2 shadow-xl'
          : 'hover:border-white/20 hover:scale-[1.01]'
      }`}
      style={{
        backgroundColor: colors.bgSecondary,
        borderColor: isActive ? colors.accent : colors.border,
        borderWidth: '1px',
        borderStyle: 'solid',
        boxShadow: isActive ? `0 12px 36px -12px ${colors.accentGlow}` : undefined
      }}
    >
      {/* Top Banner Swatch & Active Badge */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div
              className="w-4 h-4 rounded-full border border-white/20 shadow-inner"
              style={{ backgroundColor: colors.accent }}
            />
            <span
              className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: isActive ? colors.accent : 'rgba(255, 255, 255, 0.06)',
                color: isActive ? colors.accentContrast || '#000' : 'var(--text-secondary)'
              }}
            >
              {isActive ? 'ACTIVE MINDSET' : persona.category.replace('_', ' ')}
            </span>
          </div>

          {isActive && (
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center"
              style={{ backgroundColor: colors.accent, color: colors.accentContrast || '#000' }}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </div>
          )}
        </div>

        {/* Title & Tagline */}
        <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)] mb-1">
          {persona.name}
        </h3>
        <p className="text-xs font-mono text-[var(--text-secondary)] mb-3">
          {persona.archetype}
        </p>
        <p className="text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed mb-5">
          {persona.description}
        </p>

        {/* Telemetry Trait Meters (Subtle Retro RPG) */}
        <div className="space-y-2.5 pt-3 border-t border-[var(--border-subtle)] mb-6">
          <div className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-muted)] flex items-center gap-1.5 mb-2">
            <Sparkles className="w-3 h-3" /> Core Traits
          </div>
          {persona.traits.map((trait) => (
            <div key={trait.name} className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono text-[var(--text-secondary)]">
                <span>{trait.name}</span>
                <span style={{ color: colors.accent }}>{trait.value}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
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
          {isActive ? 'Current Alter Ego' : 'Embody Mindset'}
        </button>
      </div>
    </div>
  );
};
