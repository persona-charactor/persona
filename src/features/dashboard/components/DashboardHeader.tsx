import React from 'react';
import { Settings, Bot, SlidersHorizontal, CheckSquare, Target } from 'lucide-react';
import { usePersona } from '../../persona/context/PersonaContext';
import { useMissions } from '../../missions/hooks/useMissions';

interface DashboardHeaderProps {
  onOpenPersonaSwitcher: () => void;
  onOpenSettings: () => void;
  onOpenAIAssistant?: () => void;
  onToggleMissions?: () => void;
  onOpenFocus?: () => void;
  isFocusActive?: boolean;
  focusRemainingFormatted?: string;
  isMissionsOpen?: boolean;
  missionsButtonRef?: React.RefObject<HTMLButtonElement | null>;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  onOpenPersonaSwitcher,
  onOpenSettings,
  onOpenAIAssistant,
  onToggleMissions,
  onOpenFocus,
  isFocusActive = false,
  focusRemainingFormatted,
  isMissionsOpen = false,
  missionsButtonRef
}) => {
  const { currentPersona } = usePersona();
  const { missions } = useMissions({ personaId: currentPersona.id });
  const activeMissionCount = missions.filter((m) => !m.completed).length;

  return (
    <header className="flex items-center justify-end w-full px-4 sm:px-6 md:px-8 py-2.5 select-none z-30 flex-shrink-0">
      {/* Action Controls Group: [ Characters ] [ ✓ Missions ] [ Intel ] [ ⚙ ] */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenPersonaSwitcher}
          title="Characters & Mindset Selection (C)"
          aria-label="Characters & Mindset Selection"
          className="group flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-white/20 transition-all border border-[var(--border-subtle)] cursor-pointer shadow-sm text-xs font-mono"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            backdropFilter: 'blur(20px)'
          }}
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--accent)] group-hover:rotate-90 transition-transform duration-300" />
          <span>Characters</span>
        </button>

        {onToggleMissions && (
          <button
            ref={missionsButtonRef}
            type="button"
            onClick={onToggleMissions}
            title="Missions & Objectives"
            aria-label="Missions & Objectives"
            className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono border transition-all cursor-pointer shadow-sm ${
              isMissionsOpen
                ? 'border-[var(--accent)] text-[var(--text-primary)]'
                : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-white/20'
            }`}
            style={{
              backgroundColor: isMissionsOpen ? 'var(--bg-hover)' : 'var(--bg-secondary)',
              backdropFilter: 'blur(20px)'
            }}
          >
            <CheckSquare className="w-3.5 h-3.5 text-[var(--accent)] group-hover:scale-110 transition-transform" />
            <span>Missions</span>
            {activeMissionCount > 0 && (
              <span
                className="text-[10px] font-mono px-1.5 py-0.2 rounded font-semibold leading-tight"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast, #000)'
                }}
              >
                {activeMissionCount}
              </span>
            )}
          </button>
        )}

        {onOpenFocus && (
          <button
            type="button"
            onClick={onOpenFocus}
            title="Focus Session Protocol (F)"
            aria-label="Focus Session Protocol"
            className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono border transition-all cursor-pointer shadow-sm ${
              isFocusActive
                ? 'border-[var(--accent)] text-[var(--text-primary)]'
                : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-white/20'
            }`}
            style={{
              backgroundColor: isFocusActive ? 'var(--accent-glow)' : 'var(--bg-secondary)',
              backdropFilter: 'blur(20px)'
            }}
          >
            <Target
              className={`w-3.5 h-3.5 text-[var(--accent)] transition-transform ${
                isFocusActive ? 'animate-pulse' : 'group-hover:scale-110'
              }`}
            />
            <span>Focus</span>
            {isFocusActive && focusRemainingFormatted && (
              <span
                className="text-[10px] font-mono px-1.5 py-0.5 rounded font-semibold leading-tight ml-0.5"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast, #000)'
                }}
              >
                {focusRemainingFormatted}
              </span>
            )}
          </button>
        )}

        {onOpenAIAssistant && (
          <button
            type="button"
            onClick={onOpenAIAssistant}
            title="Ask Persona Companion (Cmd+K / Ctrl+J)"
            aria-label="Ask Persona Companion"
            className="group flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-white/20 transition-all border border-[var(--border-subtle)] cursor-pointer shadow-sm text-xs font-mono"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              backdropFilter: 'blur(20px)'
            }}
          >
            <Bot className="w-3.5 h-3.5 text-[var(--accent)] group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">Intel</span>
          </button>
        )}

        <button
          type="button"
          onClick={onOpenSettings}
          title="Dashboard Settings (,)"
          aria-label="Dashboard Settings"
          className="w-8 h-8 rounded-xl flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-white/20 transition-all border border-[var(--border-subtle)] cursor-pointer shadow-sm"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            backdropFilter: 'blur(20px)'
          }}
        >
          <Settings className="w-3.5 h-3.5 hover:rotate-45 transition-transform duration-300" />
        </button>
      </div>
    </header>
  );
};
