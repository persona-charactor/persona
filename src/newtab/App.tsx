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
import { AIAssistantDrawer } from '../features/ai';
import { useLifeOS, NextMoveHUDCard, LifeCommandCenterModal } from '../features/lifeOS';
import { getStorageService } from '../core/storage/storageService';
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
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  const [isMissionsOpen, setIsMissionsOpen] = useState(false);
  const [isCommandCenterOpen, setIsCommandCenterOpen] = useState(false);
  const [aiInitialQuery, setAiInitialQuery] = useState<string | undefined>(undefined);
  const [activePortrayalId, setActivePortrayalId] = useState<string | undefined>(undefined);

  const { nextMove, executeAction } = useLifeOS();

  const missionsButtonRef = useRef<HTMLButtonElement>(null);
  const workspaceRef = useRef<HTMLElement>(null);

  // Sync active portrayal when persona changes
  useEffect(() => {
    if (currentPersona) {
      setActivePortrayalId(currentPersona.activePortrayalId || currentPersona.portrayals?.[0]?.id);
    }
  }, [currentPersona]);

  // Global hotkeys:
  // - Cmd+K / Ctrl+J: AI Companion
  // - C or P: Character Selection & Mindset Switcher
  // - M: Toggle Daily Missions & Objectives
  // - , (comma): Dashboard Settings
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey && e.key.toLowerCase() === 'k') || (e.ctrlKey && e.key.toLowerCase() === 'j')) {
        e.preventDefault();
        setIsAIAssistantOpen((prev) => !prev);
        return;
      }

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
        if (!isSwitcherOpen && !isSettingsOpen && !isAIAssistantOpen && !isCommandCenterOpen) {
          e.preventDefault();
          setIsSwitcherOpen(true);
        }
      } else if (e.key === 'm' || e.key === 'M') {
        if (!isSwitcherOpen && !isSettingsOpen && !isAIAssistantOpen && !isCommandCenterOpen) {
          e.preventDefault();
          setIsMissionsOpen((prev) => !prev);
        }
      } else if (e.key === 'o' || e.key === 'O') {
        if (!isSwitcherOpen && !isSettingsOpen && !isAIAssistantOpen) {
          e.preventDefault();
          setIsCommandCenterOpen((prev) => !prev);
        }
      } else if (e.key === ',') {
        if (!isSwitcherOpen && !isSettingsOpen && !isAIAssistantOpen && !isCommandCenterOpen) {
          e.preventDefault();
          setIsSettingsOpen(true);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSwitcherOpen, isSettingsOpen, isAIAssistantOpen, isCommandCenterOpen]);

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
        persona={currentPersona}
        activePortrayalId={activePortrayalId}
      />

      {/* Top Header — compact, full-width */}
      <DashboardHeader
        onOpenPersonaSwitcher={() => setIsSwitcherOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenAIAssistant={() => {
          setAiInitialQuery(undefined);
          setIsAIAssistantOpen(true);
        }}
        onOpenCommandCenter={() => setIsCommandCenterOpen(true)}
        onToggleMissions={() => setIsMissionsOpen((prev) => !prev)}
        isMissionsOpen={isMissionsOpen}
        missionsButtonRef={missionsButtonRef}
      />

      {/*
        Main Command Center Workspace (100% Viewport-Contained)
        ┌───────────────────┬─────────────────────────────┬───────────────────┐
        │  SEARCH           │                             │                   │
        │  QUICK LINKS      │   LARGE CHARACTER HERO      │                   │
        │  NEXT MOVE HUD    │   (Center of page)          │                   │
        │                   │                             ├───────────────────┤
        │  [DRAGGABLE NOTE] │                             │  TIME / WEATHER   │
        │                   │   [DRAGGABLE NOTE]          │  (Clock & Date)   │
        └───────────────────┴─────────────────────────────┴───────────────────┘
      */}
      <main
        ref={workspaceRef}
        className="relative flex-1 w-full min-h-0 overflow-hidden flex items-stretch px-4 sm:px-6 md:px-8 py-2 z-10 gap-4"
      >
        {/* LEFT COLUMN: Fixed Edge UI (Search + Quick Links + Next Move HUD) */}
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

          {/* Next Move HUD Card: Personal OS Micro-Anchor */}
          <div className="w-full">
            <NextMoveHUDCard
              nextMove={nextMove}
              onDoIt={(milestoneId) => executeAction('do_it', { milestoneId })}
              onSnooze={(milestoneId) => executeAction('snooze', { milestoneId, snoozeMinutes: 60 })}
              onOpenCommandCenter={() => setIsCommandCenterOpen(true)}
              onAskAIWhy={(move) => {
                setAiInitialQuery(
                  `Why is "${move.milestoneTitle}" recommended as my Next Move right now? Explain the strategic connection to my vision and current context.`
                );
                setIsAIAssistantOpen(true);
              }}
            />
          </div>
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
            Press <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 font-sans text-[10px]">O</kbd> for life OS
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

      {/* Persona Switcher Modal */}
      <PersonaSwitcherModal
        isOpen={isSwitcherOpen}
        onClose={() => setIsSwitcherOpen(false)}
      />

      {/* Settings Drawer */}
      <SettingsDrawer
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {/* Life Command Center Modal (Phase 12) */}
      <LifeCommandCenterModal
        isOpen={isCommandCenterOpen}
        onClose={() => setIsCommandCenterOpen(false)}
        persona={currentPersona}
        onAskAIWhy={(query: string) => {
          setAiInitialQuery(query);
          setIsAIAssistantOpen(true);
        }}
      />

      {/* Persona AI Intelligence Assistant Drawer */}
      <AIAssistantDrawer
        isOpen={isAIAssistantOpen}
        onClose={() => setIsAIAssistantOpen(false)}
        storageService={getStorageService()}
        activePersonaId={currentPersona.id}
        initialQuery={aiInitialQuery}
      />
    </div>
  );
}
