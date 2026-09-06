import { useState, useEffect, useCallback } from 'react';
import { usePersona } from '../features/persona';
import { PersonaSwitcherModal } from '../features/persona';
import {
  Clock,
  Greeting,
  SearchBar,
  PersonaPrincipleCard,
  DashboardHeader,
  SettingsModalStub,
  type SearchEngineId
} from '../features/dashboard';
import { QuickLinksDock } from '../features/quicklinks';
import { getStorageService } from '../core/storage/storageService';
import type { AppSettings } from '../core/types/storage';
import { DEFAULT_STORAGE_DATA } from '../core/constants/defaults';

export function App() {
  const { currentPersona, isLoading } = usePersona();
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_STORAGE_DATA.settings);

  const storage = getStorageService();

  // Load and subscribe to app settings
  useEffect(() => {
    let isMounted = true;

    storage
      .get('settings')
      .then((loadedSettings) => {
        if (isMounted && loadedSettings) {
          setSettings(loadedSettings);
        }
      })
      .catch((err) => {
        console.error('Failed to load settings:', err);
      });

    const unsubscribe = storage.subscribe((changes) => {
      if (changes.settings) {
        setSettings(changes.settings);
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [storage]);

  const handleUpdateSettings = useCallback(
    async (newSettings: AppSettings) => {
      setSettings(newSettings);
      await storage.set('settings', newSettings);
    },
    [storage]
  );

  const handleSearchEngineChange = useCallback(
    async (engineId: SearchEngineId) => {
      const updated: AppSettings = { ...settings, searchEngine: engineId };
      setSettings(updated);
      await storage.set('settings', updated);
    },
    [settings, storage]
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0b0c10] text-[#9ca3af] font-mono text-sm">
        Initializing Alter Ego Command Center...
      </div>
    );
  }

  return (
    <div
      className="relative min-h-screen flex flex-col justify-between p-4 sm:p-6 md:p-8 select-none transition-colors duration-300 overflow-x-hidden"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      {/* Ambient Lighting Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] md:w-[700px] md:h-[450px] rounded-full blur-[140px] opacity-15 transition-all duration-700"
        style={{ backgroundColor: 'var(--accent)' }}
      />

      {/* Top Telemetry Header */}
      <DashboardHeader
        onOpenPersonaSwitcher={() => setIsSwitcherOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Center Command Stack */}
      <main className="relative z-10 w-full max-w-4xl mx-auto my-auto py-6 flex flex-col items-center space-y-6 md:space-y-8">
        {/* Time and Contextual Mindset Greeting */}
        <div className="space-y-2 text-center">
          <Clock
            format={settings.clockFormat}
            showSeconds={settings.showSeconds}
            persona={currentPersona}
          />
          <Greeting persona={currentPersona} />
        </div>

        {/* Command Search Bar */}
        <SearchBar
          currentEngineId={settings.searchEngine}
          onEngineChange={handleSearchEngineChange}
        />

        {/* Quick Links Dock */}
        <QuickLinksDock />

        {/* Persona Operating Principle & Quote Wisdom */}
        <PersonaPrincipleCard />
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 w-full max-w-5xl mx-auto pt-4 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] border-t border-[var(--border-subtle)]">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
          <span>{currentPersona.displayName} Mode</span>
        </div>
        <span>Press <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">/</kbd> to search</span>
      </footer>

      {/* Persona Switcher Modal */}
      <PersonaSwitcherModal
        isOpen={isSwitcherOpen}
        onClose={() => setIsSwitcherOpen(false)}
      />

      {/* Dashboard Settings Modal */}
      <SettingsModalStub
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
      />
    </div>
  );
}
