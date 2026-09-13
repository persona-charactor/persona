import React, { useState, useEffect } from 'react';
import type { PersonaDefinition, CharacterPortrayal } from '../../../core/types/persona';
import { getAssetUrl } from '../../../core/utils/assetUrl';
import { CharacterArtwork } from './characterArtworks';

interface CenterCharacterHeroProps {
  persona: PersonaDefinition;
  activePortrayalId?: string;
  onSelectPortrayal?: (portrayalId: string) => void;
}

/**
 * CenterCharacterHero — The Primary Visual Hero of Persona New Tab.
 *
 * Implements the Character -> Portrayal -> Artwork architecture:
 * - Dynamic resolution of active actor/version portrayal
 * - Multi-portrayal selector pills when available (e.g. Robert Pattinson vs Christian Bale)
 * - Viewport-bounded responsive sizing (max-h-[calc(100vh-140px)]) preventing vertical overflow
 * - Character-reactive ambient backlighting
 * - Graceful high-fidelity SVG fallback when local asset is missing
 */
export const CenterCharacterHero: React.FC<CenterCharacterHeroProps> = ({
  persona,
  activePortrayalId,
  onSelectPortrayal
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Resolve active portrayal
  const portrayals = persona.portrayals ?? [];
  const activePortrayal: CharacterPortrayal | undefined =
    portrayals.find((p) => p.id === activePortrayalId) ||
    portrayals.find((p) => p.id === persona.activePortrayalId) ||
    portrayals[0];

  const assetPath = activePortrayal?.mainImage || persona.artwork?.main || `characters/${persona.id}/character.svg`;
  const resolvedUrl = getAssetUrl(assetPath);
  const objectPosition = activePortrayal?.objectPosition || persona.artwork?.objectPosition || 'center 20%';
  const accentColor = activePortrayal?.accentOverride || persona.theme.colors.accent;
  const accentGlow = persona.theme.colors.accentGlow || `${accentColor}40`;

  // Trigger smooth cross-fade when persona or portrayal changes
  useEffect(() => {
    setIsTransitioning(true);
    setImageLoaded(false);
    setImageError(false);
    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 60);
    return () => clearTimeout(timer);
  }, [persona.id, activePortrayal?.id]);

  return (
    <div
      className="
        relative flex flex-col items-center justify-center
        pointer-events-none select-none
        w-full max-w-[500px] h-full max-h-[calc(100vh-140px)]
        transition-all duration-400 ease-out
      "
      style={{
        opacity: isTransitioning ? 0.35 : 1,
        transform: isTransitioning ? 'scale(0.97)' : 'scale(1)'
      }}
    >
      {/* Dynamic Ambient Character Backlight / Spotlight */}
      <div
        className="absolute inset-0 rounded-full blur-3xl pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 65% 65% at 50% 45%, ${accentGlow} 0%, transparent 75%)`,
          opacity: 0.55
        }}
      />

      {/* Primary High-Resolution Character Artwork / Vector Silhouette Fallback */}
      <div className="relative z-10 w-full h-full flex items-center justify-center overflow-hidden">
        {imageError ? (
          <div className="w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center p-4 transition-all duration-500">
            <CharacterArtwork
              id={persona.id}
              className="w-full h-full object-contain filter drop-shadow-2xl"
              color={accentColor}
            />
          </div>
        ) : (
          <img
            src={resolvedUrl}
            alt={activePortrayal ? `${persona.displayName} - ${activePortrayal.name}` : persona.displayName}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`
              w-full h-full object-contain filter transition-all duration-500 ease-out
              ${imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
            `}
            style={{
              objectPosition,
              filter: `drop-shadow(0 12px 32px rgba(0, 0, 0, 0.75)) drop-shadow(0 0 45px ${accentGlow})`
            }}
          />
        )}
      </div>

      {/* Multi-Portrayal Selector (e.g. Robert Pattinson vs Christian Bale) */}
      {portrayals.length > 1 && onSelectPortrayal && (
        <div className="absolute top-2 z-30 pointer-events-auto flex items-center gap-1.5 p-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 shadow-lg">
          {portrayals.map((p) => {
            const isSelected = p.id === activePortrayal?.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectPortrayal(p.id)}
                className={`
                  px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider uppercase transition-all cursor-pointer
                  ${
                    isSelected
                      ? 'font-bold shadow-xs'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }
                `}
                style={{
                  backgroundColor: isSelected ? accentColor : 'transparent',
                  color: isSelected ? '#000000' : undefined
                }}
                title={`Switch portrayal to ${p.name} (${p.actor || ''})`}
              >
                {p.actor ? p.actor.split(' ').pop() : p.name}
              </button>
            );
          })}
        </div>
      )}

      {/* Grounding Floor Shadow */}
      <div
        className="absolute -bottom-2 w-2/3 h-6 rounded-full blur-xl pointer-events-none"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.85)' }}
      />
    </div>
  );
};
