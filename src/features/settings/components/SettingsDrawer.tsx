import React, { useState, useEffect } from 'react';
import {
  X,
  Compass,
  Layout,
  Target,
  Search,
  Eye,
  Database,
  Cloud,
  Volume2,
  Clock,
  Sparkles,
  Layers,
  Zap,
  CheckCircle2,
  Sliders,
  Brain,
  Shield
} from 'lucide-react';
import { usePreferences } from '../hooks/usePreferences';
import { usePersona } from '../../persona';
import { BlockedWebsitesManager } from '../../focus';
import { SegmentedControl } from './SegmentedControl';
import { SettingToggleRow } from './SettingToggleRow';
import { DataManagementPanel } from './DataManagementPanel';
import { AccountSettingsPanel } from './AccountSettingsPanel';
import { AdaptiveSettingsPanel } from './AdaptiveSettingsPanel';
import { AIMemorySettingsPanel } from '../../ai';
import { getStorageService } from '../../../core/storage/storageService';
import { SEARCH_ENGINES } from '../../dashboard/types';
import type {
  ThemeModeOption,
  EnvironmentIntensity,
  SurfaceOpacity,
  VignetteStrength,
  AccentIntensity,
  DashboardDensity,
  PresentationPreset,
  RetroIntensity,
  MotionMode,
  SearchPreferences
} from '../../../core/types/preferences';

interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

type SettingsSection = 'environment' | 'dashboard' | 'quests' | 'focus' | 'search' | 'accessibility' | 'account' | 'ai' | 'adaptive' | 'data';

export const SettingsDrawer: React.FC<SettingsDrawerProps> = ({ isOpen, onClose }) => {
  const {
    preferences,
    updateAppearance,
    updateDashboard,
    updateSearch,
    updateClock,
    updateMissions,
    updateProgression,
    updateAccessibility,
    applyPreset
  } = usePreferences();

  const { currentPersona } = usePersona();
  const [activeSection, setActiveSection] = useState<SettingsSection>('environment');

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200 select-none">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Main Apple-Grade Modal Container */}
      <div
        className="relative z-10 w-full max-w-2xl max-h-[85vh] rounded-3xl border border-[var(--border-subtle)] shadow-2xl flex flex-col overflow-hidden transition-all"
        style={{
          backgroundColor: 'var(--bg-primary)',
          backdropFilter: 'blur(30px)'
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center text-black"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                Customize My World
              </h3>
              <p className="text-[11px] font-mono text-[var(--text-muted)] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                <span>{currentPersona.displayName} Environment</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Settings"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body: Sidebar + Main Settings Pane */}
        <div className="flex-1 flex flex-col sm:flex-row overflow-hidden">
          {/* Navigation Sidebar */}
          <nav className="w-full sm:w-48 p-3 border-b sm:border-b-0 sm:border-r border-[var(--border-subtle)] bg-white/[0.02] flex sm:flex-col gap-1 overflow-x-auto sm:overflow-x-visible shrink-0">
            <button
              type="button"
              onClick={() => setActiveSection('environment')}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeSection === 'environment'
                  ? 'bg-white/10 text-[var(--text-primary)] font-semibold border border-white/10'
                  : 'text-[var(--text-secondary)] hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Compass className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Environment</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('dashboard')}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeSection === 'dashboard'
                  ? 'bg-white/10 text-[var(--text-primary)] font-semibold border border-white/10'
                  : 'text-[var(--text-secondary)] hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Layout className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Dashboard</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('quests')}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeSection === 'quests'
                  ? 'bg-white/10 text-[var(--text-primary)] font-semibold border border-white/10'
                  : 'text-[var(--text-secondary)] hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Target className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Directives & RPG</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('focus')}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeSection === 'focus'
                  ? 'bg-white/10 text-[var(--text-primary)] font-semibold border border-white/10'
                  : 'text-[var(--text-secondary)] hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Shield className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Focus & Shield</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('search')}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeSection === 'search'
                  ? 'bg-white/10 text-[var(--text-primary)] font-semibold border border-white/10'
                  : 'text-[var(--text-secondary)] hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Search className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Search & Clock</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('accessibility')}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeSection === 'accessibility'
                  ? 'bg-white/10 text-[var(--text-primary)] font-semibold border border-white/10'
                  : 'text-[var(--text-secondary)] hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Eye className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Accessibility</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('account')}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeSection === 'account'
                  ? 'bg-white/10 text-[var(--text-primary)] font-semibold border border-white/10'
                  : 'text-[var(--text-secondary)] hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Cloud className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Cloud & Sync</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('ai')}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeSection === 'ai'
                  ? 'bg-white/10 text-[var(--text-primary)] font-semibold border border-white/10'
                  : 'text-[var(--text-secondary)] hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Brain className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>AI & Memory</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('adaptive')}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeSection === 'adaptive'
                  ? 'bg-white/10 text-[var(--text-primary)] font-semibold border border-white/10'
                  : 'text-[var(--text-secondary)] hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Adaptive & Growth</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('data')}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeSection === 'data'
                  ? 'bg-white/10 text-[var(--text-primary)] font-semibold border border-white/10'
                  : 'text-[var(--text-secondary)] hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Database className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Data & Identity</span>
            </button>
          </nav>

          {/* Configuration Pane */}
          <div className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-6">
            {/* 1. ENVIRONMENT SECTION */}
            {activeSection === 'environment' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                {/* Presentation Presets */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-[var(--text-secondary)] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" /> Presentation Presets
                  </label>
                  <SegmentedControl<PresentationPreset>
                    value={preferences.appearance.preset}
                    onChange={(val) => applyPreset(val)}
                    options={[
                      { id: 'cinematic', label: 'Cinematic' },
                      { id: 'pure', label: 'Pure' },
                      { id: 'focus', label: 'Focus' },
                      { id: 'retro', label: 'Retro' }
                    ]}
                  />
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Curated aesthetic presets coordinating lighting, density, and focus.
                  </p>
                </div>

                {/* Theme Mode */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-[var(--text-secondary)]">Theme Mode</label>
                  <SegmentedControl<ThemeModeOption>
                    value={preferences.appearance.themeMode}
                    onChange={(val) => updateAppearance({ themeMode: val, preset: 'custom' })}
                    options={[
                      { id: 'persona_default', label: 'Default' },
                      { id: 'dark', label: 'Dark' },
                      { id: 'light', label: 'Light' },
                      { id: 'system', label: 'System' }
                    ]}
                  />
                </div>

                {/* Atmosphere Intensity */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-[var(--text-secondary)]">Environment Lighting</label>
                  <SegmentedControl<EnvironmentIntensity>
                    value={preferences.appearance.environmentIntensity}
                    onChange={(val) => updateAppearance({ environmentIntensity: val, preset: 'custom' })}
                    options={[
                      { id: 'subtle', label: 'Subtle' },
                      { id: 'balanced', label: 'Balanced' },
                      { id: 'immersive', label: 'Immersive' }
                    ]}
                  />
                </div>

                {/* Surface Glass Opacity */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-[var(--text-secondary)] flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[var(--accent)]" /> Glass Surface Opacity
                  </label>
                  <SegmentedControl<SurfaceOpacity>
                    value={preferences.appearance.surfaceOpacity}
                    onChange={(val) => updateAppearance({ surfaceOpacity: val, preset: 'custom' })}
                    options={[
                      { id: 'translucent', label: 'Translucent' },
                      { id: 'medium', label: 'Medium' },
                      { id: 'solid', label: 'Solid' }
                    ]}
                  />
                </div>

                {/* Vignette Strength */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-[var(--text-secondary)]">Vignette Depth</label>
                  <SegmentedControl<VignetteStrength>
                    value={preferences.appearance.vignetteStrength}
                    onChange={(val) => updateAppearance({ vignetteStrength: val, preset: 'custom' })}
                    options={[
                      { id: 'none', label: 'None' },
                      { id: 'subtle', label: 'Subtle' },
                      { id: 'cinematic', label: 'Cinematic' }
                    ]}
                  />
                </div>

                {/* Accent Chroma */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-[var(--text-secondary)] flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[var(--accent)]" /> Persona Accent Chroma
                  </label>
                  <SegmentedControl<AccentIntensity>
                    value={preferences.appearance.accentIntensity}
                    onChange={(val) => updateAppearance({ accentIntensity: val, preset: 'custom' })}
                    options={[
                      { id: 'subtle', label: 'Subtle' },
                      { id: 'vibrant', label: 'Vibrant' }
                    ]}
                  />
                </div>
              </div>
            )}

            {/* 2. DASHBOARD SECTION */}
            {activeSection === 'dashboard' && (
              <div className="space-y-5 animate-in fade-in duration-150">
                {/* Density Selection */}
                <div className="space-y-2 pb-2 border-b border-[var(--border-subtle)]">
                  <label className="text-xs font-mono text-[var(--text-secondary)]">Dashboard Density</label>
                  <SegmentedControl<DashboardDensity>
                    value={preferences.appearance.density}
                    onChange={(val) => updateAppearance({ density: val })}
                    options={[
                      { id: 'comfortable', label: 'Comfortable (Default)' },
                      { id: 'compact', label: 'Compact' }
                    ]}
                  />
                </div>

                {/* Section Visibility Toggles */}
                <div className="space-y-1">
                  <h4 className="text-xs font-mono font-semibold tracking-wider uppercase text-[var(--text-secondary)] pb-1">
                    Visible Sections
                  </h4>

                  <SettingToggleRow
                    title="Digital Clock"
                    description="Show high-precision ultralight time display"
                    checked={preferences.dashboard.showClock}
                    onChange={(val) => updateDashboard({ showClock: val })}
                  />

                  <SettingToggleRow
                    title="Mindset Greeting"
                    description="Contextual archetype directive dynamic to time of day"
                    checked={preferences.dashboard.showGreeting}
                    onChange={(val) => updateDashboard({ showGreeting: val })}
                  />

                  <SettingToggleRow
                    title="Omnibox Search Bar"
                    description="Centered floating search bar with hotkey navigation"
                    checked={preferences.dashboard.showSearchBar}
                    onChange={(val) => updateDashboard({ showSearchBar: val })}
                  />

                  <SettingToggleRow
                    title="Quick Links Dock"
                    description="Minimalist shortcut launcher with custom links"
                    checked={preferences.dashboard.showQuickLinks}
                    onChange={(val) => updateDashboard({ showQuickLinks: val })}
                  />

                  <SettingToggleRow
                    title="Persona Principle Card"
                    description="Daily operating principles and quote reflection"
                    checked={preferences.dashboard.showPrinciples}
                    onChange={(val) => updateDashboard({ showPrinciples: val })}
                  />

                  <SettingToggleRow
                    title="Directives & Quests"
                    description="Daily mission checklist and custom objectives"
                    checked={preferences.dashboard.showMissions}
                    onChange={(val) => updateDashboard({ showMissions: val })}
                  />

                  <SettingToggleRow
                    title="Progression Telemetry"
                    description="Header level badge, XP, rank, and streak flame"
                    checked={preferences.dashboard.showProgression}
                    onChange={(val) => updateDashboard({ showProgression: val })}
                  />
                </div>
              </div>
            )}

            {/* 3. QUESTS & RPG SECTION */}
            {activeSection === 'quests' && (
              <div className="space-y-5 animate-in fade-in duration-150">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-[var(--text-secondary)] flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-[var(--accent)]" /> Daily Directives Count
                  </label>
                  <SegmentedControl<string>
                    value={String(preferences.missions.missionsPerDay)}
                    onChange={(val) => updateMissions({ missionsPerDay: Number(val) as 3 | 4 | 5 })}
                    options={[
                      { id: '3', label: '3 Directives' },
                      { id: '4', label: '4 Directives' },
                      { id: '5', label: '5 Directives' }
                    ]}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-[var(--text-secondary)]">Retro Progression Telemetry</label>
                  <SegmentedControl<RetroIntensity>
                    value={preferences.progression.retroIntensity}
                    onChange={(val) => updateProgression({ retroIntensity: val })}
                    options={[
                      { id: 'off', label: 'Off' },
                      { id: 'subtle', label: 'Subtle' },
                      { id: 'immersive', label: 'Immersive' }
                    ]}
                  />
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Controls tactile monospace telemetry, segmented meters, and quest badges.
                  </p>
                </div>

                <div className="space-y-1 pt-2 border-t border-[var(--border-subtle)]">
                  <SettingToggleRow
                    icon={<CheckCircle2 className="w-3.5 h-3.5" />}
                    title="Show Completed Directives"
                    description="Keep finished tasks visible with strike-through"
                    checked={preferences.missions.showCompletedMissions}
                    onChange={(val) => updateMissions({ showCompletedMissions: val })}
                  />

                  <SettingToggleRow
                    icon={<Volume2 className="w-3.5 h-3.5" />}
                    title="Audio Cues"
                    description="Synthesized retro chime upon completing directives"
                    checked={preferences.accessibility.soundEffects}
                    onChange={(val) => updateAccessibility({ soundEffects: val })}
                  />
                </div>
              </div>
            )}

            {/* FOCUS & DISTRACTION SHIELD SECTION */}
            {activeSection === 'focus' && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <div>
                  <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                    Focus Mode & Distraction Shield
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    Prevent accessing distracting websites during active Focus Sessions.
                  </p>
                </div>
                <BlockedWebsitesManager />
              </div>
            )}

            {/* 4. SEARCH & CLOCK SECTION */}
            {activeSection === 'search' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                {/* Search Provider */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-[var(--text-secondary)] flex items-center gap-1.5">
                    <Search className="w-3.5 h-3.5 text-[var(--accent)]" /> Default Search Provider
                  </label>
                  <select
                    value={preferences.search.provider}
                    onChange={(e) =>
                      updateSearch({ provider: e.target.value as SearchPreferences['provider'] })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-[var(--border-subtle)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-focus)] font-mono text-xs"
                  >
                    {Object.values(SEARCH_ENGINES).map((engine) => (
                      <option key={engine.id} value={engine.id} className="bg-[#121318] text-white">
                        {engine.name}
                      </option>
                    ))}
                  </select>
                </div>

                <SettingToggleRow
                  title="Open Search in New Tab"
                  description="When pressing enter in search, open in new background tab"
                  checked={preferences.search.openInNewTab}
                  onChange={(val) => updateSearch({ openInNewTab: val })}
                />

                {/* Clock Configuration */}
                <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                  <label className="text-xs font-mono text-[var(--text-secondary)] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[var(--accent)]" /> Clock Format
                  </label>
                  <SegmentedControl<'12h' | '24h'>
                    value={preferences.clock.format}
                    onChange={(val) => updateClock({ format: val })}
                    options={[
                      { id: '24h', label: '24-Hour (14:30)' },
                      { id: '12h', label: '12-Hour (2:30 PM)' }
                    ]}
                  />
                </div>

                <SettingToggleRow
                  title="Show Seconds"
                  description="Display running seconds alongside digital clock"
                  checked={preferences.clock.showSeconds}
                  onChange={(val) => updateClock({ showSeconds: val })}
                />

                <SettingToggleRow
                  title="Show Date"
                  description="Render active calendar day below clock"
                  checked={preferences.clock.showDate}
                  onChange={(val) => updateClock({ showDate: val })}
                />
              </div>
            )}

            {/* 5. ACCESSIBILITY SECTION */}
            {activeSection === 'accessibility' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                {/* Motion Mode */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-[var(--text-secondary)]">Motion & Transitions</label>
                  <SegmentedControl<MotionMode>
                    value={preferences.accessibility.motion}
                    onChange={(val) => updateAccessibility({ motion: val })}
                    options={[
                      { id: 'system', label: 'System' },
                      { id: 'reduced', label: 'Reduced' },
                      { id: 'normal', label: 'Normal' },
                      { id: 'expressive', label: 'Expressive' }
                    ]}
                  />
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Respects OS reduced-motion settings or enables instant transitions.
                  </p>
                </div>

                <div className="space-y-1 pt-2 border-t border-[var(--border-subtle)]">
                  <SettingToggleRow
                    title="High Contrast Mode"
                    description="Sharpen borders and raise text brightness across surfaces"
                    checked={preferences.accessibility.highContrast}
                    onChange={(val) => updateAccessibility({ highContrast: val })}
                  />

                  <SettingToggleRow
                    title="Readable Font Override"
                    description="Use clean neutral sans-serif typography across all personas"
                    checked={preferences.accessibility.readableFont}
                    onChange={(val) => updateAccessibility({ readableFont: val })}
                  />
                </div>
              </div>
            )}

            {/* 6. CLOUD & SYNC SECTION */}
            {activeSection === 'account' && (
              <div className="animate-in fade-in duration-150">
                <AccountSettingsPanel />
              </div>
            )}

            {/* 7. AI & MEMORY SECTION */}
            {activeSection === 'ai' && (
              <div className="animate-in fade-in duration-150">
                <AIMemorySettingsPanel storageService={getStorageService()} />
              </div>
            )}

            {/* 8. ADAPTIVE & GROWTH SECTION */}
            {activeSection === 'adaptive' && (
              <div className="animate-in fade-in duration-150">
                <AdaptiveSettingsPanel />
              </div>
            )}

            {/* 9. DATA & IDENTITY SECTION */}
            {activeSection === 'data' && (
              <div className="animate-in fade-in duration-150">
                <DataManagementPanel />
              </div>
            )}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-[var(--border-subtle)] bg-white/[0.01]">
          <span className="text-[11px] font-mono text-[var(--text-muted)]">
            Changes save automatically
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl text-xs font-mono font-medium text-black transition-all cursor-pointer shadow-sm hover:brightness-105"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
