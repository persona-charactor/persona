import { useState } from 'react';
import {
  Shield,
  Sparkles,
  Compass,
  ArrowRight,
  Quote,
  CheckCircle2,
  Terminal,
  Activity
} from 'lucide-react';
import { usePersona } from '../features/persona/context/PersonaContext';
import { PersonaSwitcherModal } from '../features/persona/components/PersonaSwitcherModal';
import { getPlatformType } from '../core/utils/platform';

export function App() {
  const platform = getPlatformType();
  const { currentPersona, isLoading } = usePersona();
  const [isSwitcherOpen, setIsSwitcherOpen] = useState<boolean>(false);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0b0c10] text-[#9ca3af] font-mono text-sm">
        Initializing Persona Engine...
      </div>
    );
  }

  const { theme, principles, quotes } = currentPersona;
  const primaryQuote = quotes[0] || {
    quote: 'Action defines the character.',
    authorOrSource: 'Unknown'
  };
  const primaryPrinciple = principles[0] || {
    id: 'fallback-p',
    statement: 'Master the internal. Dismiss the external.',
    category: 'discipline' as const,
    context: 'Focus on what is within your control.'
  };

  return (
    <div
      className="min-h-screen flex flex-col justify-between p-6 md:p-10 select-none transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      {/* Top Header Telemetry HUD */}
      <header className="flex items-center justify-between max-w-5xl mx-auto w-full">
        <div className="flex items-center gap-3.5">
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-sm"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--accent)'
            }}
          >
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                {currentPersona.displayName.toUpperCase()}
              </h1>
              <span
                className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full"
                style={{
                  backgroundColor: 'var(--bg-hover)',
                  color: 'var(--accent)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                {currentPersona.category.replace('_', ' ')}
              </span>
            </div>
            <p className="text-[11px] font-mono text-[var(--text-secondary)]">
              {currentPersona.archetype}
            </p>
          </div>
        </div>

        {/* Persona Switcher Trigger Button */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsSwitcherOpen(true)}
            className="glass-pill px-4 py-2 flex items-center gap-2 text-xs font-mono font-medium hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer shadow-sm"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)'
            }}
          >
            <Compass className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>Switch Mindset</span>
            <span
              className="w-2 h-2 rounded-full ml-1"
              style={{ backgroundColor: 'var(--accent)' }}
            />
          </button>
        </div>
      </header>

      {/* Central Command Center Demonstration */}
      <main className="max-w-5xl mx-auto w-full my-8 space-y-8">
        {/* Active Alter Ego Hero Banner */}
        <div
          className="glass-panel p-8 md:p-10 relative overflow-hidden transition-all duration-300"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'var(--border-subtle)',
            boxShadow: '0 20px 50px -15px var(--accent-glow)'
          }}
        >
          {/* Subtle Ambient Radial Glow */}
          <div
            className="absolute -right-20 -top-20 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-20"
            style={{ backgroundColor: 'var(--accent)' }}
          />

          <div className="relative z-10 space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono tracking-wide"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: 'var(--accent)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Dynamic Mindset Active
            </div>

            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-[var(--text-primary)]">
              {currentPersona.tagline}
            </h2>

            <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
              {currentPersona.description}
            </p>

            {/* Trait Meters */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {currentPersona.traits.map((trait) => (
                <div
                  key={trait.name}
                  className="p-3.5 rounded-xl border border-[var(--border-subtle)] space-y-1.5"
                  style={{ backgroundColor: 'var(--bg-hover)' }}
                >
                  <div className="flex justify-between items-center text-[11px] font-mono">
                    <span className="text-[var(--text-secondary)]">{trait.name}</span>
                    <span style={{ color: 'var(--accent)' }} className="font-semibold">
                      {trait.value}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${trait.value}%`,
                        backgroundColor: 'var(--accent)'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dual Insight Cards: Principles & Quotes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Core Guiding Principle Card */}
          <div
            className="glass-panel p-6 space-y-3 transition-all duration-300"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-subtle)'
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" /> Operating Principle
              </span>
              <span
                className="text-[10px] font-mono uppercase px-2 py-0.5 rounded"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  color: 'var(--accent)'
                }}
              >
                {primaryPrinciple.category}
              </span>
            </div>

            <p className="text-lg font-medium tracking-tight text-[var(--text-primary)]">
              "{primaryPrinciple.statement}"
            </p>
            {primaryPrinciple.context && (
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {primaryPrinciple.context}
              </p>
            )}
          </div>

          {/* Inspirational Quote Card */}
          <div
            className="glass-panel p-6 space-y-3 transition-all duration-300"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-subtle)'
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
                <Quote className="w-3.5 h-3.5 text-[var(--accent)]" /> Mindset Anchor
              </span>
              <span className="text-[11px] font-mono text-[var(--text-muted)]">
                {primaryQuote.authorOrSource}
              </span>
            </div>

            <p className="text-lg font-light italic tracking-tight text-[var(--text-primary)] leading-relaxed">
              "{primaryQuote.quote}"
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              Anchors mental discipline during focus sessions.
            </p>
          </div>
        </div>

        {/* Phase 3 Architecture Telemetry */}
        <div
          className="glass-panel p-5 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[var(--text-secondary)]"
          style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[var(--accent)]" />
            <span>THEME ENGINE:</span>
            <span className="text-[var(--text-primary)]">{theme.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>STORAGE SYNC:</span>
            <span className="text-[var(--text-primary)]">ACTIVE</span>
          </div>

          <button
            type="button"
            onClick={() => setIsSwitcherOpen(true)}
            className="text-[var(--accent)] hover:underline inline-flex items-center gap-1 cursor-pointer font-medium"
          >
            Browse All 4 Archetypes <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto w-full flex items-center justify-between text-xs text-[var(--text-muted)] border-t border-[var(--border-subtle)] pt-4">
        <span>Persona New Tab • Phase 3 Engine Verified</span>
        <span className="font-mono">{platform} • React 19 Strict</span>
      </footer>

      {/* Persona Switcher Modal */}
      <PersonaSwitcherModal
        isOpen={isSwitcherOpen}
        onClose={() => setIsSwitcherOpen(false)}
      />
    </div>
  );
}
