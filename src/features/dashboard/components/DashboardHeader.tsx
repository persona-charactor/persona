import React from 'react';
import { Compass, Settings, Shield } from 'lucide-react';
import { usePersona } from '../../persona/context/PersonaContext';

interface DashboardHeaderProps {
  onOpenPersonaSwitcher: () => void;
  onOpenSettings: () => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  onOpenPersonaSwitcher,
  onOpenSettings
}) => {
  const { currentPersona } = usePersona();

  return (
    <header className="flex items-center justify-between w-full max-w-5xl mx-auto py-4 select-none">
      {/* Active Persona Pill / Trigger */}
      <button
        type="button"
        onClick={onOpenPersonaSwitcher}
        title="Switch Mindset Persona"
        className="group flex items-center gap-3 px-3.5 py-2 rounded-2xl transition-all duration-200 border border-[var(--border-subtle)] hover:border-white/20 cursor-pointer shadow-sm"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          backdropFilter: 'blur(20px)'
        }}
      >
        <div
          className="w-7 h-7 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105"
          style={{
            backgroundColor: 'var(--bg-hover)',
            color: 'var(--accent)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <Shield className="w-3.5 h-3.5" />
        </div>

        <div className="text-left">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold tracking-tight text-[var(--text-primary)]">
              {currentPersona.displayName}
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: 'var(--accent)' }}
            />
          </div>
          <p className="text-[10px] font-mono text-[var(--text-muted)] tracking-wider">
            {currentPersona.archetype}
          </p>
        </div>

        <Compass className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)] ml-1 transition-colors" />
      </button>

      {/* Settings Action Button */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenSettings}
          title="Dashboard Settings"
          aria-label="Dashboard Settings"
          className="w-9 h-9 rounded-2xl flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-white/20 transition-all border border-[var(--border-subtle)] cursor-pointer shadow-sm"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            backdropFilter: 'blur(20px)'
          }}
        >
          <Settings className="w-4 h-4 hover:rotate-45 transition-transform duration-300" />
        </button>
      </div>
    </header>
  );
};
