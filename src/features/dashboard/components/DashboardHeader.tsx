import { Settings, SlidersHorizontal, CheckSquare, Target, Compass } from 'lucide-react';
import { usePersona } from '../../persona/context/PersonaContext';
import { useMissions } from '../../missions/hooks/useMissions';

interface DashboardHeaderProps {
  onOpenPersonaSwitcher?: () => void;
  onTogglePersonaSwitcher?: () => void;
  onOpenSettings?: () => void;
  onToggleSettings?: () => void;
  onToggleMissions?: () => void;
  onOpenFocus?: () => void;
  onToggleFocus?: () => void;
  onOpenExplore?: () => void;
  onToggleExplore?: () => void;
  isFocusActive?: boolean;
  focusRemainingFormatted?: string;
  isCharactersOpen?: boolean;
  isMissionsOpen?: boolean;
  isFocusOpen?: boolean;
  isExploreOpen?: boolean;
  isSettingsOpen?: boolean;
  charactersButtonRef?: React.RefObject<HTMLButtonElement | null>;
  missionsButtonRef?: React.RefObject<HTMLButtonElement | null>;
  focusButtonRef?: React.RefObject<HTMLButtonElement | null>;
  exploreButtonRef?: React.RefObject<HTMLButtonElement | null>;
  settingsButtonRef?: React.RefObject<HTMLButtonElement | null>;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  onOpenPersonaSwitcher,
  onTogglePersonaSwitcher,
  onOpenSettings,
  onToggleSettings,
  onToggleMissions,
  onOpenFocus,
  onToggleFocus,
  onOpenExplore,
  onToggleExplore,
  isFocusActive = false,
  focusRemainingFormatted,
  isCharactersOpen = false,
  isMissionsOpen = false,
  isFocusOpen = false,
  isExploreOpen = false,
  isSettingsOpen = false,
  charactersButtonRef,
  missionsButtonRef,
  focusButtonRef,
  exploreButtonRef,
  settingsButtonRef
}) => {
  const { currentPersona } = usePersona();
  const { missions } = useMissions({ personaId: currentPersona.id });
  const activeMissionCount = missions.filter((m) => !m.completed).length;

  return (
    <header className="flex items-center justify-end w-full px-4 sm:px-6 md:px-8 py-2.5 select-none z-30 flex-shrink-0">
      {/* Action Controls Group: [ Characters ] [ ✓ Missions ] [ Focus ] [ ⚙ ] */}
      <div className="flex items-center gap-2">
        <button
          ref={charactersButtonRef}
          type="button"
          onClick={onTogglePersonaSwitcher || onOpenPersonaSwitcher}
          title="Characters & Mindset Selection (C)"
          aria-label="Characters & Mindset Selection"
          className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono border transition-all cursor-pointer shadow-sm ${
            isCharactersOpen
              ? 'border-[var(--accent)] text-[var(--text-primary)]'
              : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-white/20'
          }`}
          style={{
            backgroundColor: isCharactersOpen ? 'var(--bg-hover)' : 'var(--bg-secondary)',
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

        {(onToggleFocus || onOpenFocus) && (
          <button
            ref={focusButtonRef}
            type="button"
            onClick={onToggleFocus || onOpenFocus}
            title="Focus Session Protocol (F)"
            aria-label="Focus Session Protocol"
            className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono border transition-all cursor-pointer shadow-sm ${
              isFocusOpen || isFocusActive
                ? 'border-[var(--accent)] text-[var(--text-primary)]'
                : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-white/20'
            }`}
            style={{
              backgroundColor: isFocusOpen
                ? 'var(--bg-hover)'
                : isFocusActive
                ? 'var(--accent-glow)'
                : 'var(--bg-secondary)',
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

        {(onToggleExplore || onOpenExplore) && (
          <button
            ref={exploreButtonRef}
            type="button"
            onClick={onToggleExplore || onOpenExplore}
            title="Explore News & Telemetry (E)"
            aria-label="Explore News & Telemetry"
            className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono border transition-all cursor-pointer shadow-sm ${
              isExploreOpen
                ? 'border-[var(--accent)] text-[var(--text-primary)]'
                : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-white/20'
            }`}
            style={{
              backgroundColor: isExploreOpen ? 'var(--bg-hover)' : 'var(--bg-secondary)',
              backdropFilter: 'blur(20px)'
            }}
          >
            <Compass
              className={`w-3.5 h-3.5 text-[var(--accent)] transition-transform duration-300 ${
                isExploreOpen ? 'rotate-90' : 'group-hover:rotate-45'
              }`}
            />
            <span>Explore</span>
          </button>
        )}

        <button
          ref={settingsButtonRef}
          type="button"
          onClick={onToggleSettings || onOpenSettings}
          title="Dashboard Settings (,)"
          aria-label="Dashboard Settings"
          className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all border cursor-pointer shadow-sm ${
            isSettingsOpen
              ? 'border-[var(--accent)] text-[var(--text-primary)]'
              : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-white/20'
          }`}
          style={{
            backgroundColor: isSettingsOpen ? 'var(--bg-hover)' : 'var(--bg-secondary)',
            backdropFilter: 'blur(20px)'
          }}
        >
          <Settings
            className={`w-3.5 h-3.5 transition-transform duration-300 ${
              isSettingsOpen ? 'rotate-90 text-[var(--accent)]' : 'hover:rotate-45'
            }`}
          />
        </button>
      </div>
    </header>
  );
};
