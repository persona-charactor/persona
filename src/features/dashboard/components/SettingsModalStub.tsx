import React, { useEffect } from 'react';
import { X, Settings, Search, Clock, Volume2 } from 'lucide-react';
import type { AppSettings } from '../../../core/types/storage';
import { SEARCH_ENGINES } from '../types';

interface SettingsModalStubProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => Promise<void>;
}

export const SettingsModalStub: React.FC<SettingsModalStubProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings
}) => {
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-150 select-none">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Settings Dialog */}
      <div
        className="relative z-10 max-w-md w-full rounded-2xl p-6 space-y-6 shadow-2xl border border-[var(--border-subtle)] transition-all"
        style={{ backgroundColor: 'var(--bg-primary)' }}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-black"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Settings className="w-4 h-4" />
            </div>
            <h3 className="text-base font-semibold tracking-tight text-[var(--text-primary)]">
              Dashboard Settings
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-5 text-xs">
          {/* Search Engine Selection */}
          <div className="space-y-2">
            <label className="font-mono text-[var(--text-secondary)] flex items-center gap-1.5">
              <Search className="w-3.5 h-3.5 text-[var(--accent)]" /> Default Search Engine
            </label>
            <select
              value={settings.searchEngine}
              onChange={(e) =>
                onUpdateSettings({
                  ...settings,
                  searchEngine: e.target.value as AppSettings['searchEngine']
                })
              }
              className="w-full px-3 py-2 rounded-xl bg-white/5 border border-[var(--border-subtle)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-focus)] font-mono"
            >
              {Object.values(SEARCH_ENGINES).map((engine) => (
                <option key={engine.id} value={engine.id} className="bg-[#121318] text-white">
                  {engine.name}
                </option>
              ))}
            </select>
          </div>

          {/* Clock Format */}
          <div className="space-y-2">
            <label className="font-mono text-[var(--text-secondary)] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[var(--accent)]" /> Clock Configuration
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onUpdateSettings({ ...settings, clockFormat: '24h' })}
                className={`py-2 px-3 rounded-xl border font-mono transition-all cursor-pointer ${
                  settings.clockFormat === '24h'
                    ? 'border-[var(--border-focus)] bg-white/10 text-[var(--text-primary)] font-semibold'
                    : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-white/5'
                }`}
              >
                24-Hour (14:30)
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ ...settings, clockFormat: '12h' })}
                className={`py-2 px-3 rounded-xl border font-mono transition-all cursor-pointer ${
                  settings.clockFormat === '12h'
                    ? 'border-[var(--border-focus)] bg-white/10 text-[var(--text-primary)] font-semibold'
                    : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-white/5'
                }`}
              >
                12-Hour (2:30 PM)
              </button>
            </div>
          </div>

          {/* Seconds Toggle */}
          <div className="flex items-center justify-between pt-1">
            <span className="font-mono text-[var(--text-secondary)]">Show Seconds in Clock</span>
            <input
              type="checkbox"
              checked={settings.showSeconds}
              onChange={(e) => onUpdateSettings({ ...settings, showSeconds: e.target.checked })}
              className="w-4 h-4 rounded accent-[var(--accent)] cursor-pointer"
            />
          </div>

          {/* Sound Effects Toggle */}
          <div className="flex items-center justify-between pt-1">
            <span className="font-mono text-[var(--text-secondary)] flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5 text-[var(--accent)]" /> Audio Feedback
            </span>
            <input
              type="checkbox"
              checked={settings.soundEffectsEnabled}
              onChange={(e) =>
                onUpdateSettings({ ...settings, soundEffectsEnabled: e.target.checked })
              }
              className="w-4 h-4 rounded accent-[var(--accent)] cursor-pointer"
            />
          </div>
        </div>

        <div className="pt-2 border-t border-[var(--border-subtle)] text-right">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-mono font-medium text-black transition-all cursor-pointer"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
