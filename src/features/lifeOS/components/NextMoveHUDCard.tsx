import React from 'react';
import { Target, CheckCircle2, Clock, Sparkles, Compass, ChevronRight } from 'lucide-react';
import type { NextMove } from '../../../core/types/adaptive';

interface NextMoveHUDCardProps {
  nextMove: NextMove | null;
  onDoIt: (milestoneId: string) => void;
  onSnooze: (milestoneId: string) => void;
  onAskAIWhy: (nextMove: NextMove) => void;
  onOpenCommandCenter: () => void;
}

export const NextMoveHUDCard: React.FC<NextMoveHUDCardProps> = ({
  nextMove,
  onDoIt,
  onSnooze,
  onAskAIWhy,
  onOpenCommandCenter
}) => {
  if (!nextMove) {
    return (
      <div
        className="w-full p-3 rounded-2xl border border-[var(--border-subtle)] transition-all duration-300 shadow-md group"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          backdropFilter: 'blur(20px)'
        }}
      >
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-wider uppercase text-[var(--text-muted)]">
            <Compass className="w-3 h-3 text-[var(--accent)]" />
            <span>Command Center</span>
          </div>
          <button
            type="button"
            onClick={onOpenCommandCenter}
            className="text-[10px] font-mono text-[var(--accent)] hover:underline flex items-center gap-0.5"
          >
            <span>Open</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <p className="text-xs text-[var(--text-secondary)] mb-2 leading-relaxed">
          Tactical deck cleared. Review Life Areas or establish next horizons.
        </p>
        <button
          type="button"
          onClick={onOpenCommandCenter}
          className="w-full py-1.5 px-2.5 rounded-xl border border-[var(--border-subtle)] hover:border-[var(--accent)] hover:bg-[var(--bg-hover)] text-xs font-mono text-[var(--text-primary)] transition-all flex items-center justify-center gap-1.5"
        >
          <Target className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span>Plan Next Focus</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className="w-full p-3.5 rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-all duration-300 shadow-lg group relative overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        backdropFilter: 'blur(24px)'
      }}
    >
      {/* Accent glow bar */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-75 group-hover:opacity-100 transition-opacity"
        style={{ backgroundColor: 'var(--accent)' }}
      />

      {/* Header telemetry: [NEXT MOVE] [Category] */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <span
            className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold tracking-wider uppercase"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast, #000)'
            }}
          >
            NEXT MOVE
          </span>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[var(--text-muted)] uppercase">
            {nextMove.category}
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenCommandCenter}
          title="Open Life Command Center (O)"
          className="text-[10px] font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] flex items-center gap-0.5 transition-colors"
        >
          <span>OS</span>
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>

      {/* Target Title & Context */}
      <div className="mb-3">
        <h4 className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-tight mb-1 line-clamp-2">
          {nextMove.milestoneTitle}
        </h4>
        <div className="flex items-center gap-1 text-[11px] font-mono text-[var(--text-muted)] truncate">
          <span className="text-[var(--accent)] opacity-80">Under:</span>
          <span className="truncate">{nextMove.goalTitle}</span>
        </div>
      </div>

      {/* Quick Action Toolbar */}
      <div className="flex items-center gap-1.5 pt-1 border-t border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={() => onDoIt(nextMove.milestoneId)}
          title="Mark complete / executed"
          className="flex-1 py-1 px-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-medium transition-all flex items-center justify-center gap-1 cursor-pointer"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Do It</span>
        </button>

        <button
          type="button"
          onClick={() => onSnooze(nextMove.milestoneId)}
          title="Snooze for 1 hour"
          className="py-1 px-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-mono transition-all flex items-center gap-1 cursor-pointer"
        >
          <Clock className="w-3 h-3" />
          <span>Snooze</span>
        </button>

        <button
          type="button"
          onClick={() => onAskAIWhy(nextMove)}
          title="Ask AI Why this is your next move"
          className="py-1 px-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[var(--accent)] hover:border-[var(--accent)] text-xs font-mono transition-all flex items-center gap-1 cursor-pointer"
        >
          <Sparkles className="w-3 h-3" />
          <span className="hidden sm:inline">Why?</span>
        </button>
      </div>
    </div>
  );
};
