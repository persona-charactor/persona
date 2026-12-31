import { useState, useEffect, useRef } from 'react';
import { usePersona } from '../features/persona';
import { PersonaSwitcherModal } from '../features/persona';
import { usePreferences, SettingsDrawer } from '../features/settings';
import {
  SearchBar,
  DashboardHeader,
  CharacterEnvironmentBackground,
  CenterCharacterHero,
  TimeWeatherPanel,
  type SearchEngineId
} from '../features/dashboard';
import { QuickLinksDock } from '../features/quicklinks';
import { MissionPanel } from '../features/missions';
import { StickyNotesWorkspace } from '../features/stickyNotes';
import { FocusModeModal, useFocusSession, formatTimeRemaining } from '../features/focus';
import { ExplorePanel } from '../features/explore';
import { applyThemeTokens } from '../features/theme/themeEngine';
import { runStorageMigration } from '../core/profile/migration';

export function App() {
  const { currentPersona, isLoading: isPersonaLoading } = usePersona();
  const {
    preferences,
    updateSearch,
    isLoading: isPrefsLoading
  } = usePreferences();

  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isMissionsOpen, setIsMissionsOpen] = useState(false);
  const [isFocusOpen, setIsFocusOpen] = useState(false);
  const [isExploreOpen, setIsExploreOpen] = useState(false);
  const [activePortrayalId, setActivePortrayalId] = useState<string | undefined>(undefined);

  const focusSessionHook = useFocusSession({ activePersonaId: currentPersona.id });

  const charactersButtonRef = useRef<HTMLButtonElement>(null);
  const missionsButtonRef = useRef<HTMLButtonElement>(null);
  const focusButtonRef = useRef<HTMLButtonElement>(null);
  const exploreButtonRef = useRef<HTMLButtonElement>(null);
  const settingsButtonRef = useRef<HTMLButtonElement>(null);
  const workspaceRef = useRef<HTMLElement>(null);

  // Sync active portrayal when persona changes
  useEffect(() => {
    if (currentPersona) {
      setActivePortrayalId(currentPersona.activePortrayalId || currentPersona.portrayals?.[0]?.id);
    }
  }, [currentPersona]);

  const toggleCharacters = () => {
    setIsSwitcherOpen((prev) => {
      const next = !prev;
      if (next) {
        setIsMissionsOpen(false);
        setIsFocusOpen(false);
        setIsSettingsOpen(false);
        setIsExploreOpen(false);
      }
      return next;
    });
  };

  const toggleMissions = () => {
    setIsMissionsOpen((prev) => {
      const next = !prev;
      if (next) {
        setIsSwitcherOpen(false);
        setIsFocusOpen(false);
        setIsSettingsOpen(false);
        setIsExploreOpen(false);
      }
      return next;
    });
  };

  const toggleFocus = () => {
    setIsFocusOpen((prev) => {
      const next = !prev;
      if (next) {
        setIsSwitcherOpen(false);
        setIsMissionsOpen(false);
        setIsSettingsOpen(false);
        setIsExploreOpen(false);
      }
      return next;
    });
  };

  const toggleSettings = () => {
    setIsSettingsOpen((prev) => {
      const next = !prev;
      if (next) {
        setIsSwitcherOpen(false);
        setIsMissionsOpen(false);
        setIsFocusOpen(false);
        setIsExploreOpen(false);
      }
      return next;
    });
  };

  const toggleExplore = () => {
    setIsExploreOpen((prev) => {
      const next = !prev;
      if (next) {
        setIsSwitcherOpen(false);
        setIsMissionsOpen(false);
        setIsFocusOpen(false);
        setIsSettingsOpen(false);
      }
      return next;
    });
  };

  // Global hotkeys:
  // - C or P: Character Selection & Mindset Switcher
  // - M: Toggle Daily Missions & Objectives
  // - F: Toggle Focus Mode
  // - E: Toggle Explore Hub
  // - , (comma): Dashboard Settings
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'c' || e.key === 'C' || e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        toggleCharacters();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleMissions();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFocus();
      } else if (e.key === 'e' || e.key === 'E') {
        e.preventDefault();
        toggleExplore();
      } else if (e.key === ',') {
        e.preventDefault();
        toggleSettings();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Run storage migration on startup
  useEffect(() => {
    runStorageMigration().catch((err) => {
      console.error('Storage migration notice:', err);
    });
  }, []);

  // Dynamic theme application
  useEffect(() => {
    if (!currentPersona) return;
    applyThemeTokens(currentPersona.theme, preferences.appearance, preferences.accessibility);
  }, [currentPersona, preferences.appearance, preferences.accessibility]);

  if (isPersonaLoading || isPrefsLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-[#0b0c10] text-[#9ca3af] font-mono text-sm">
        Initializing Alter Ego Command Center...
      </div>
    );
  }

  const { dashboard, clock, search } = preferences;

  return (
    <div
      className="h-screen max-h-screen w-screen max-w-screen overflow-hidden flex flex-col justify-between select-none relative"
      style={{
        height: '100vh',
        minHeight: '100vh',
        maxHeight: '100vh',
        overflow: 'hidden',
        backgroundColor: 'var(--bg-primary)'
      }}
    >
      {/* Character-Specific Environmental Backdrop & Atmosphere */}
      <CharacterEnvironmentBackground
        focusActive={focusSessionHook.status === "running"}
        wallpaper={preferences.appearance.wallpaper}
        persona={currentPersona}
        activePortrayalId={activePortrayalId}
      />

      {/* Top Header — compact, full-width */}
      <DashboardHeader
        onTogglePersonaSwitcher={toggleCharacters}
        onOpenPersonaSwitcher={toggleCharacters}
        onToggleSettings={toggleSettings}
        onOpenSettings={toggleSettings}
        onToggleMissions={toggleMissions}
        onToggleFocus={toggleFocus}
        onOpenFocus={toggleFocus}
        onToggleExplore={toggleExplore}
        onOpenExplore={toggleExplore}
        isFocusActive={focusSessionHook.status === 'running' || focusSessionHook.status === 'paused'}
        focusRemainingFormatted={
          focusSessionHook.status === 'running' || focusSessionHook.status === 'paused'
            ? formatTimeRemaining(focusSessionHook.remainingMs)
            : undefined
        }
        isCharactersOpen={isSwitcherOpen}
        isMissionsOpen={isMissionsOpen}
        isFocusOpen={isFocusOpen}
        isExploreOpen={isExploreOpen}
        isSettingsOpen={isSettingsOpen}
        charactersButtonRef={charactersButtonRef}
        missionsButtonRef={missionsButtonRef}
        focusButtonRef={focusButtonRef}
        exploreButtonRef={exploreButtonRef}
        settingsButtonRef={settingsButtonRef}
      />

      {/*
        Main Command Center Workspace (100% Viewport-Contained)
        ┌───────────────────┬─────────────────────────────┬───────────────────┐
        │  SEARCH           │                             │                   │
        │  QUICK LINKS      │   LARGE CHARACTER HERO      │                   │
        │                   │   (Center of page)          │                   │
        │                   │                             ├───────────────────┤
        │  [DRAGGABLE NOTE] │                             │  TIME / WEATHER   │
        │                   │   [DRAGGABLE NOTE]          │  (Clock & Date)   │
        └───────────────────┴─────────────────────────────┴───────────────────┘
      */}
      <main
        ref={workspaceRef}
        className="relative flex-1 w-full min-h-0 overflow-hidden flex items-stretch px-4 sm:px-6 md:px-8 py-2 z-10 gap-4"
      >
        {/* LEFT COLUMN: Fixed Edge UI (Search + Quick Links) */}
        <div className="w-[240px] lg:w-[280px] xl:w-[310px] flex flex-col gap-3 flex-shrink-0 z-20 pointer-events-auto">
          {dashboard.showSearchBar && (
            <div className="w-full">
              <SearchBar
                currentEngineId={search.provider as SearchEngineId}
                onEngineChange={(engineId) => updateSearch({ provider: engineId })}
              />
            </div>
          )}

          {dashboard.showQuickLinks && (
            <div className="w-full">
              <QuickLinksDock />
            </div>
          )}
        </div>

        {/* CENTER COLUMN: Large Character Visual Hero */}
        <div className="flex-1 flex items-center justify-center min-w-0 h-full relative z-10 pointer-events-none">
          <CenterCharacterHero
            persona={currentPersona}
            activePortrayalId={activePortrayalId}
            onSelectPortrayal={setActivePortrayalId}
          />
        </div>

        {/* RIGHT COLUMN: Fixed Edge UI (Time / Weather / Date pinned cleanly at bottom right) */}
        <div className="w-[240px] lg:w-[280px] xl:w-[310px] flex flex-col justify-end gap-3 flex-shrink-0 z-20 pointer-events-auto h-full max-h-full">
          {dashboard.showClock && (
            <div className="w-full mt-auto flex-shrink-0">
              <TimeWeatherPanel
                persona={currentPersona}
                format={clock.format}
                showSeconds={clock.showSeconds}
                showDate={clock.showDate}
              />
            </div>
          )}
        </div>

        {/* DRAGGABLE STICKY NOTES CANVAS LAYER (Spans entire workspace!) */}
        <StickyNotesWorkspace persona={currentPersona} containerRef={workspaceRef} />
      </main>

      {/* Compact Minimal Footer */}
      <footer className="relative z-30 w-full px-6 md:px-8 py-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-[var(--text-muted)] border-t border-[var(--border-subtle)] flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
          <span>{currentPersona.displayName} Mode</span>
        </div>
        <div className="flex items-center gap-3">
          <span>
            Press <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 font-sans text-[10px]">C</kbd> for characters
          </span>
          <span className="opacity-40">•</span>
          <span>
            Press <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 font-sans text-[10px]">M</kbd> for missions
          </span>
          <span className="opacity-40">•</span>
          <span>
            Press <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 font-sans text-[10px]">F</kbd> for focus
          </span>
          <span className="opacity-40">•</span>
          <span>
            Press <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 font-sans text-[10px]">E</kbd> for explore
          </span>
          <span className="opacity-40">•</span>
          <span>
            Press <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 font-sans text-[10px]">/</kbd> to search
          </span>
        </div>
      </footer>

      {/* Floating Non-Intrusive Mission Panel */}
      {dashboard.showMissions && (
        <MissionPanel
          persona={currentPersona}
          isOpen={isMissionsOpen}
          onClose={() => setIsMissionsOpen(false)}
          triggerRef={missionsButtonRef}
        />
      )}

      {/* Floating Persona Switcher Panel */}
      <PersonaSwitcherModal
        isOpen={isSwitcherOpen}
        onClose={() => setIsSwitcherOpen(false)}
        triggerRef={charactersButtonRef}
      />

      {/* Floating Settings Panel */}
      <SettingsDrawer
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        triggerRef={settingsButtonRef}
      />

      {/* Floating Focus Mode Protocol Panel */}
      <FocusModeModal
        isOpen={isFocusOpen}
        onClose={() => setIsFocusOpen(false)}
        persona={currentPersona}
        focusSessionHook={focusSessionHook}
        triggerRef={focusButtonRef}
      />

      {/* Floating Explore News & Knowledge Hub Panel */}
      <ExplorePanel
        isOpen={isExploreOpen}
        onClose={() => setIsExploreOpen(false)}
        triggerRef={exploreButtonRef}
        persona={currentPersona}
      />
    </div>
  );
}
