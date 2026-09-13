import React from 'react';
import { GripHorizontal } from 'lucide-react';
import type { NoteFastenerType } from '../utils/noteThemeDeriver';

interface NoteFastenerProps {
  type: NoteFastenerType;
  accentColor: string;
}

export const NoteFastener: React.FC<NoteFastenerProps> = ({ type, accentColor }) => {
  if (type === 'vintage_brass_clip') {
    return (
      <div
        aria-hidden="true"
        className="absolute -top-3 left-1/2 -translate-x-1/2 pointer-events-none flex flex-col items-center select-none z-10"
        style={{ transform: 'rotate(-0.5deg)' }}
      >
        {/* Wire Loop */}
        <div
          className="w-5 h-2 rounded-t-full border-t border-x"
          style={{ borderColor: 'rgba(212, 163, 115, 0.7)' }}
        />
        {/* Brass Clamp Body */}
        <div
          className="w-10 h-3.5 rounded-xs shadow-md flex items-center justify-center border"
          style={{
            backgroundColor: 'rgba(180, 130, 75, 0.92)',
            borderColor: 'rgba(240, 200, 140, 0.6)',
            boxShadow: '0 2px 5px rgba(0, 0, 0, 0.4)'
          }}
        >
          <div className="w-6 h-0.5 rounded-full bg-black/40" />
        </div>
      </div>
    );
  }

  if (type === 'continental_seal') {
    return (
      <div
        aria-hidden="true"
        className="absolute -top-2.5 left-1/2 -translate-x-1/2 pointer-events-none flex items-center justify-center select-none z-10"
        style={{ transform: 'rotate(0deg)' }}
      >
        <div
          className="px-3 py-0.5 rounded-xs shadow-md flex items-center gap-1 border"
          style={{
            background: 'linear-gradient(180deg, rgba(223, 177, 91, 0.95) 0%, rgba(180, 135, 55, 0.95) 100%)',
            borderColor: 'rgba(255, 225, 160, 0.7)',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.5)'
          }}
        >
          <span className="text-[7px] font-mono font-bold tracking-widest text-black/80">
            CONTINENTAL
          </span>
        </div>
      </div>
    );
  }

  if (type === 'heroic_clip') {
    return (
      <div
        aria-hidden="true"
        className="absolute -top-2 left-1/2 -translate-x-1/2 pointer-events-none select-none z-10"
        style={{ transform: 'rotate(0deg)' }}
      >
        <div
          className="w-12 h-3 rounded-xs shadow-sm flex items-center justify-center border backdrop-blur-xs"
          style={{
            background: 'linear-gradient(180deg, rgba(70, 85, 110, 0.85) 0%, rgba(30, 40, 60, 0.9) 100%)',
            borderColor: 'rgba(234, 179, 8, 0.45)',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
          }}
        >
          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
        </div>
      </div>
    );
  }

  if (type === 'shinobi_cloth_tape') {
    return (
      <div
        aria-hidden="true"
        className="absolute -top-2 left-1/2 -translate-x-1/2 pointer-events-none select-none z-10"
        style={{ transform: 'rotate(-1.2deg)' }}
      >
        <div
          className="w-12 h-3 rounded-xs shadow-sm flex items-center justify-center border-t border-b border-orange-500/40"
          style={{
            backgroundColor: 'rgba(35, 30, 25, 0.9)',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.4)'
          }}
        >
          <div className="w-8 h-px bg-orange-400/50" />
        </div>
      </div>
    );
  }

  if (type === 'gi_woven_strip') {
    return (
      <div
        aria-hidden="true"
        className="absolute -top-2 left-1/2 -translate-x-1/2 pointer-events-none select-none z-10"
        style={{ transform: 'rotate(1deg)' }}
      >
        <div
          className="w-12 h-3 rounded-xs shadow-sm flex items-center justify-center border border-amber-500/30"
          style={{
            backgroundColor: 'rgba(30, 25, 35, 0.9)',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.4)'
          }}
        >
          <div className="w-7 h-0.5 rounded-full bg-red-500/60" />
        </div>
      </div>
    );
  }

  if (type === 'tech_hud_strip') {
    return (
      <div
        aria-hidden="true"
        className="absolute -top-2 left-1/2 -translate-x-1/2 pointer-events-none select-none z-10"
        style={{ transform: 'rotate(0deg)' }}
      >
        <div
          className="w-12 h-3 rounded-xs flex items-center justify-between px-1.5 border border-cyan-400/40 bg-cyan-950/70 backdrop-blur-xs"
          style={{ boxShadow: '0 0 8px rgba(6, 182, 212, 0.25)' }}
        >
          <span className="text-[6px] font-mono text-cyan-400">SYS</span>
          <div className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
        </div>
      </div>
    );
  }

  if (type === 'industrial_tape') {
    return (
      <div
        aria-hidden="true"
        className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3.5 rounded-xs pointer-events-none flex items-center justify-center border border-white/10"
        style={{
          transform: 'rotate(-0.8deg)',
          backgroundColor: 'rgba(32, 35, 42, 0.85)',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.4)'
        }}
      >
        <GripHorizontal className="w-3 h-3 text-white/40" />
      </div>
    );
  }

  // Fallback: minimal_satin_strip
  return (
    <div
      aria-hidden="true"
      className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3 rounded-xs bg-white/20 shadow-xs pointer-events-none flex items-center justify-center border border-white/20"
      style={{ transform: 'rotate(-0.8deg)' }}
    >
      <GripHorizontal className="w-3 h-3 text-white/40" />
    </div>
  );
};
