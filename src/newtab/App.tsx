import { useEffect, useState } from 'react';
import { Shield, Database, Cpu, Sparkles, CheckCircle2, RefreshCw } from 'lucide-react';
import { getStorageService } from '../core/storage/storageService';
import { getPlatformType } from '../core/utils/platform';
import { useTheme, BASE_VIGILANTE_COLORS } from '../features/theme/ThemeProvider';
import type { AppStorageSchema } from '../core/types/storage';
import type { PersonaTheme } from '../core/types/persona';

const STOIC_PRESET: PersonaTheme = {
  id: 'stoic-preview',
  name: 'The Stoic (Preview)',
  mode: 'dark',
  colors: {
    ...BASE_VIGILANTE_COLORS,
    bgPrimary: 'oklch(0.14 0.01 60)',
    bgSecondary: 'oklch(0.18 0.012 60 / 0.70)',
    bgHover: 'oklch(0.24 0.015 60 / 0.85)',
    accent: 'oklch(0.72 0.12 75)',
    accentGlow: 'oklch(0.72 0.12 75 / 0.20)'
  },
  typography: {
    fontFamilyHeading: 'Georgia, serif',
    fontFamilyBody: '-apple-system, BlinkMacSystemFont, sans-serif',
    fontFamilyMono: 'monospace'
  },
  borderRadius: 'md',
  ambientGlowIntensity: 0.15,
  grainOpacity: 0.03
};

const VIGILANTE_PRESET: PersonaTheme = {
  id: 'vigilante-preview',
  name: 'The Vigilante (Preview)',
  mode: 'dark',
  colors: BASE_VIGILANTE_COLORS,
  typography: {
    fontFamilyHeading: '-apple-system, BlinkMacSystemFont, sans-serif',
    fontFamilyBody: '-apple-system, BlinkMacSystemFont, sans-serif',
    fontFamilyMono: 'monospace'
  },
  borderRadius: 'lg',
  ambientGlowIntensity: 0.2,
  grainOpacity: 0.04
};

export function App() {
  const platform = getPlatformType();
  const { activeTheme, setTheme } = useTheme();
  const [storageData, setStorageData] = useState<AppStorageSchema | null>(null);
  const [storageStatus, setStorageStatus] = useState<'testing' | 'ready' | 'error'>('testing');
  const [testCount, setTestCount] = useState<number>(0);

  useEffect(() => {
    const storage = getStorageService();

    // Verify storage initialization and read
    storage
      .getAll()
      .then((data) => {
        setStorageData(data);
        setStorageStatus('ready');
      })
      .catch((err) => {
        console.error('Storage initialization failed:', err);
        setStorageStatus('error');
      });

    // Subscribe to reactive storage changes
    const unsubscribe = storage.subscribe((changes) => {
      setStorageData((prev) => (prev ? { ...prev, ...changes } : null));
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleTestWrite = async () => {
    const storage = getStorageService();
    const nextCount = testCount + 1;
    setTestCount(nextCount);

    try {
      if (storageData) {
        await storage.set('settings', {
          ...storageData.settings,
          clockFormat: storageData.settings.clockFormat === '24h' ? '12h' : '24h'
        });
      }
    } catch (err) {
      console.error('Test write failed:', err);
    }
  };

  const toggleThemePreset = () => {
    if (activeTheme?.id === 'stoic-preview') {
      setTheme(VIGILANTE_PRESET);
    } else {
      setTheme(STOIC_PRESET);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-8 select-none transition-colors duration-300">
      {/* Header telemetry HUD */}
      <header className="flex items-center justify-between max-w-5xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--accent)'
            }}
          >
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
              PERSONA NEW TAB
            </h1>
            <p className="text-[11px] font-mono text-[var(--text-secondary)]">
              PHASE 2 FOUNDATION • MV3 ACTIVE
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="glass-pill px-3 py-1.5 flex items-center gap-2 text-xs font-mono"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: 'var(--accent)' }}
            />
            {platform === 'chrome_extension' ? 'CHROME EXTENSION RUNTIME' : 'BROWSER DEV PREVIEW'}
          </div>
        </div>
      </header>

      {/* Center Foundation Readiness Matrix */}
      <main className="max-w-5xl mx-auto w-full my-12 space-y-6">
        <div className="text-center space-y-2 mb-8">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium tracking-wide"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--accent)'
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Core Extension Toolchain Operational
          </div>
          <h2 className="text-3xl font-light tracking-tight text-[var(--text-primary)]">
            Foundation Ready for Persona Engine
          </h2>
          <p className="text-sm max-w-lg mx-auto text-[var(--text-secondary)]">
            Chrome Manifest V3, React 19, strict TypeScript, Tailwind v4, and dual-mode local
            storage abstraction verified.
          </p>
        </div>

        {/* Verification Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Platform & Extension */}
          <div className="glass-panel glass-panel-hover p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'var(--bg-hover)', color: 'var(--accent)' }}
              >
                <Cpu className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Connected
              </span>
            </div>
            <div>
              <h3 className="text-sm font-medium text-[var(--text-primary)]">Runtime Engine</h3>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                Manifest V3 override with zero background worker memory overhead.
              </p>
            </div>
            <div className="pt-2 border-t border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-secondary)] flex items-center justify-between">
              <span>Platform</span>
              <span className="text-[var(--text-primary)]">{platform}</span>
            </div>
          </div>

          {/* Card 2: Storage Service */}
          <div className="glass-panel glass-panel-hover p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'var(--bg-hover)', color: 'var(--accent)' }}
              >
                <Database className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                {storageStatus.toUpperCase()}
              </span>
            </div>
            <div>
              <h3 className="text-sm font-medium text-[var(--text-primary)]">Storage Service</h3>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                Type-safe dual-mode storage with reactive subscription listeners.
              </p>
            </div>
            <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between">
              <button
                type="button"
                onClick={handleTestWrite}
                className="text-[11px] font-mono text-[var(--accent)] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                Trigger State Write ({testCount})
              </button>
              <span className="text-[11px] font-mono text-[var(--text-secondary)]">
                {storageData?.settings.clockFormat}
              </span>
            </div>
          </div>

          {/* Card 3: Dynamic Theme Engine */}
          <div className="glass-panel glass-panel-hover p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'var(--bg-hover)', color: 'var(--accent)' }}
              >
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                OKLCH Live
              </span>
            </div>
            <div>
              <h3 className="text-sm font-medium text-[var(--text-primary)]">Theme Engine</h3>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                Active: {activeTheme?.name}. Dynamic CSS variable injection.
              </p>
            </div>
            <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between">
              <button
                type="button"
                onClick={toggleThemePreset}
                className="text-[11px] font-mono text-[var(--accent)] hover:underline cursor-pointer"
              >
                Toggle Atmosphere
              </button>
              <span
                className="w-3.5 h-3.5 rounded-full border border-white/20"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer minimal info */}
      <footer className="max-w-5xl mx-auto w-full flex items-center justify-between text-xs text-[var(--text-muted)] border-t border-[var(--border-subtle)] pt-4">
        <span>Persona New Tab • Alter Ego Command Center</span>
        <span className="font-mono">v0.1.0 • Phase 2 Verified</span>
      </footer>
    </div>
  );
}
