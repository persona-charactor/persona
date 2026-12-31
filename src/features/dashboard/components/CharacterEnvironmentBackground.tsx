import React, { useMemo } from 'react';
import type { PersonaDefinition } from '../../../core/types/persona';
import { getAssetUrl } from '../../../core/utils/assetUrl';

import type { AppearancePreferences } from '../../../core/types/preferences';

const scenery = {
  aurora: 'radial-gradient(ellipse at 30% 0%, #38eac4, transparent 54%), radial-gradient(ellipse at 80% 40%, #8654ea, transparent 60%), linear-gradient(#07152f, #07152f)',
  sunset: 'radial-gradient(ellipse at 54% 69%, #ffcf85, transparent 22%), linear-gradient(170deg, #191342, #bd426b 48%, #ff865c 68%, #211535 71%)',
  midnight: 'radial-gradient(ellipse at 60% 15%, #446da6, transparent 53%), linear-gradient(155deg, #081229, #111d3c 53%, #040714)'
};

interface CharacterEnvironmentBackgroundProps {
  wallpaper?: AppearancePreferences['wallpaper'];
  persona: PersonaDefinition;
  activePortrayalId?: string;
  focusActive?: boolean;
}


/**
 * CharacterEnvironmentBackground
 *
 * Provides a rich, character-tailored atmospheric backdrop behind the center hero:
 * 1. Base dark theme background (bgPrimary)
 * 2. Character-specific environmental backdrop scene (background.svg)
 * 3. Directional color wash & lighting
 * 4. Atmospheric particle effects (rain, embers, scanlines, mist, aurora)
 * 5. Edge readability gradients (protecting search bar, quick links, missions, clock)
 * 6. Subtle cinematic vignette
 */
export const CharacterEnvironmentBackground: React.FC<CharacterEnvironmentBackgroundProps> = ({ 
  persona, 
  activePortrayalId, focusActive = false, wallpaper
}) => {
  const bgConfig = persona.backgroundConfig;
  const { colors } = persona.theme;

  const portrayals = persona.portrayals ?? [];
  const activePortrayal =
    portrayals.find((p) => p.id === activePortrayalId) ||
    portrayals.find((p) => p.id === persona.activePortrayalId) ||
    portrayals[0];

  const atmosphereEffect = focusActive ? "none" : bgConfig?.atmosphereEffect ?? 'none';
  const vignetteStrength = bgConfig?.vignetteStrength ?? 0.35;
  const bgAssetPath =
    activePortrayal?.backgroundImage ||
    persona.artwork?.background ||
    `characters/${persona.id}/background.svg`;
  const resolvedBgUrl = getAssetUrl(bgAssetPath);

  // Directional accent lighting
  const spotlightGradient = useMemo(() => {
    const color = bgConfig?.spotlightColor || colors.accentGlow || 'rgba(255,255,255,0.06)';
    const direction = bgConfig?.lightingDirection || 'center';

    switch (direction) {
      case 'top':
        return `radial-gradient(ellipse 80% 55% at 50% 0%, ${color} 0%, transparent 70%)`;
      case 'top-right':
        return `radial-gradient(ellipse 70% 70% at 80% 10%, ${color} 0%, transparent 68%)`;
      case 'radial':
        return `radial-gradient(circle 60% at 50% 50%, ${color} 0%, transparent 75%)`;
      case 'center':
      default:
        return `radial-gradient(ellipse 75% 65% at 50% 45%, ${color} 0%, transparent 70%)`;
    }
  }, [bgConfig?.spotlightColor, bgConfig?.lightingDirection, colors.accentGlow]);

  const bg = colors.bgPrimary;
  const scene = wallpaper === 'aurora' || wallpaper === 'sunset' || wallpaper === 'midnight'
    ? scenery[wallpaper] : undefined;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none transition-colors duration-700"
      style={{ backgroundColor: bg }}
    >
      {/* 1. Character-Specific Environmental Backdrop Scene */}
      <div
        className="absolute inset-0 transition-opacity duration-700 bg-cover bg-center"
        style={{
          backgroundImage: scene ?? `url("${resolvedBgUrl}")`,
          opacity: focusActive ? 0.16 : scene ? 0.85 : 0.45
        }}
      />

      {/* 2. Directional Accent Lighting & Backlight */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{ backgroundImage: spotlightGradient, opacity: focusActive ? 0.2 : 0.65 }}
      />

      {/* 3. Left-Side Readability Gradient (protects search bar & quick links) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(
            to right,
            ${bg} 0%,
            ${bg}e6 12%,
            ${bg}99 24%,
            transparent 42%
          )`
        }}
      />

      {/* 4. Right-Side Readability Gradient (protects mission panel) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(
            to left,
            ${bg} 0%,
            ${bg}d9 10%,
            ${bg}80 20%,
            transparent 35%
          )`
        }}
      />

      {/* 5. Header Zone Readability Protection */}
      <div
        className="absolute top-0 inset-x-0 h-28 pointer-events-none"
        style={{
          background: `linear-gradient(to bottom, ${bg}f0 0%, ${bg}80 60%, transparent 100%)`
        }}
      />

      {/* 6. Footer Zone Readability Protection */}
      <div
        className="absolute bottom-0 inset-x-0 h-24 pointer-events-none"
        style={{
          background: `linear-gradient(to top, ${bg}f0 0%, ${bg}80 60%, transparent 100%)`
        }}
      />

      {/* 7. Atmospheric Motifs */}
      {atmosphereEffect === 'rain' && (
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: 'linear-gradient(105deg, rgba(255,255,255,0.25) 1px, transparent 1px)',
            backgroundSize: '32px 56px'
          }}
        />
      )}

      {atmosphereEffect === 'scanlines' && (
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 4px)'
          }}
        />
      )}

      {atmosphereEffect === 'mist' && (
        <div
          className="absolute inset-0 pointer-events-none blur-3xl opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 70% 35% at 50% 92%, rgba(255,255,255,0.08) 0%, transparent 70%)'
          }}
        />
      )}

      {atmosphereEffect === 'embers' && (
        <div
          className="absolute inset-0 pointer-events-none opacity-35"
          style={{
            backgroundImage: `
              radial-gradient(circle 3px at 20% 70%, ${colors.accent} 0%, transparent 100%),
              radial-gradient(circle 2px at 80% 30%, ${colors.accent} 0%, transparent 100%),
              radial-gradient(circle 3px at 85% 75%, ${colors.accent} 0%, transparent 100%),
              radial-gradient(circle 2px at 40% 50%, ${colors.accent} 0%, transparent 100%),
              radial-gradient(circle 2px at 60% 20%, ${colors.accent} 0%, transparent 100%)
            `,
            backgroundSize: '220px 220px, 280px 280px, 180px 180px, 250px 250px, 300px 300px'
          }}
        />
      )}

      {atmosphereEffect === 'aurora' && (
        <div
          className="absolute top-0 inset-x-0 h-[50vh] pointer-events-none blur-3xl opacity-20"
          style={{
            backgroundImage: `linear-gradient(135deg, ${colors.accentGlow}, transparent 60%)`
          }}
        />
      )}

      {/* 8. Cinematic Edge Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          boxShadow: `inset 0 0 180px rgba(0,0,0,${vignetteStrength})`
        }}
      />
    </div>
  );
};
