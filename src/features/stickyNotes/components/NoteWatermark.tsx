import React from 'react';
import type { NoteWatermarkType } from '../utils/noteThemeDeriver';

interface NoteWatermarkProps {
  type: NoteWatermarkType;
  accentColor: string;
  initial?: string;
}

export const NoteWatermark: React.FC<NoteWatermarkProps> = ({ type, accentColor, initial = 'P' }) => {
  return (
    <div
      aria-hidden="true"
      className="absolute bottom-1.5 right-1.5 pointer-events-none select-none z-0 overflow-hidden flex items-center justify-center w-14 h-14 opacity-[0.06] transition-opacity duration-300"
      style={{ color: accentColor }}
    >
      {type === 'bat' && (
        <svg viewBox="0 0 100 50" className="w-full h-full fill-current">
          <path d="M50 15 C40 0, 25 10, 0 12 C10 24, 25 28, 30 45 C38 35, 45 42, 50 35 C55 42, 62 35, 70 45 C75 28, 90 24, 100 12 C75 10, 60 0, 50 15 Z" />
        </svg>
      )}

      {type === 'shield' && (
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="6">
          <polygon points="50,10 90,30 75,85 50,98 25,85 10,30" />
          <path d="M30 40 Q50 20 70 40 Q50 75 50 85" strokeWidth="5" />
        </svg>
      )}

      {type === 'razor' && (
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="5">
          {/* Vintage Straight Razor Outline */}
          <rect x="15" y="42" width="70" height="16" rx="4" />
          <circle cx="25" cy="50" r="3" fill="currentColor" />
          <line x1="38" y1="42" x2="38" y2="58" />
          <line x1="62" y1="42" x2="62" y2="58" />
          <path d="M85 50 Q95 65 75 80 L35 80" strokeWidth="4" />
        </svg>
      )}

      {type === 'continental' && (
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="4">
          {/* Continental Coin Medallion */}
          <circle cx="50" cy="50" r="42" />
          <circle cx="50" cy="50" r="34" strokeDasharray="4 3" />
          <polygon points="50,22 58,40 78,40 62,52 68,72 50,60 32,72 38,52 22,40 42,40" />
        </svg>
      )}

      {type === 'leaf' && (
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="5">
          {/* Hidden Leaf Swirl */}
          <path d="M50 20 C70 20 85 38 80 60 C75 80 50 85 35 75 C20 65 22 45 38 35 C50 28 65 38 60 52 C55 62 42 62 40 50" />
          <polygon points="80,55 92,62 82,72" fill="currentColor" />
        </svg>
      )}

      {type === 'dragon' && (
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="5">
          {/* Turtle Hermit Kanji / Star Disc */}
          <circle cx="50" cy="50" r="42" />
          <path d="M30 35 L70 35 M50 35 L50 75 M32 52 L68 52 M35 72 L65 72" strokeWidth="6" />
        </svg>
      )}

      {type === 'arc' && (
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="4">
          {/* Arc Reactor Schematic */}
          <circle cx="50" cy="50" r="44" />
          <circle cx="50" cy="50" r="32" strokeDasharray="6 4" />
          <polygon points="50,26 70,62 30,62" strokeWidth="4" />
          <circle cx="50" cy="50" r="8" fill="currentColor" />
        </svg>
      )}

      {type === 'spider' && (
        <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
          {/* Spider Silhouette */}
          <ellipse cx="50" cy="50" rx="9" ry="15" />
          <circle cx="50" cy="30" r="6" />
          <path d="M44 38 Q25 25 15 35 M56 38 Q75 25 85 35 M44 48 Q20 48 10 58 M56 48 Q80 48 90 58 M44 58 Q22 68 18 82 M56 58 Q78 68 82 82 M46 64 Q32 80 28 92 M54 64 Q68 80 72 92" fill="none" stroke="currentColor" strokeWidth="4" />
        </svg>
      )}

      {type === 'detective' && (
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="5">
          {/* Magnifying Glass Silhouette */}
          <circle cx="42" cy="42" r="28" />
          <line x1="62" y1="62" x2="88" y2="88" strokeWidth="9" strokeLinecap="round" />
        </svg>
      )}

      {type === 'stoic' && (
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="4">
          {/* Roman Pillar & Laurel Branch */}
          <line x1="30" y1="20" x2="70" y2="20" strokeWidth="6" />
          <line x1="35" y1="26" x2="35" y2="78" strokeWidth="4" />
          <line x1="50" y1="26" x2="50" y2="78" strokeWidth="4" />
          <line x1="65" y1="26" x2="65" y2="78" strokeWidth="4" />
          <line x1="26" y1="84" x2="74" y2="84" strokeWidth="7" />
        </svg>
      )}

      {type === 'ronin' && (
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="4">
          {/* Crossed Katanas */}
          <line x1="18" y1="18" x2="82" y2="82" strokeWidth="5" strokeLinecap="round" />
          <line x1="82" y1="18" x2="18" y2="82" strokeWidth="5" strokeLinecap="round" />
          <circle cx="50" cy="50" r="10" />
        </svg>
      )}

      {type === 'strategist' && (
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="3">
          {/* Tactical Compass / Coordinate Grid */}
          <circle cx="50" cy="50" r="42" />
          <line x1="50" y1="8" x2="50" y2="92" strokeDasharray="3 3" />
          <line x1="8" y1="50" x2="92" y2="50" strokeDasharray="3 3" />
          <polygon points="50,15 54,46 85,50 54,54 50,85 46,54 15,50 46,46" fill="currentColor" />
        </svg>
      )}

      {type === 'monogram' && (
        <div className="w-full h-full flex items-center justify-center font-mono font-bold text-3xl select-none">
          {initial.slice(0, 1).toUpperCase()}
        </div>
      )}
    </div>
  );
};
