import React, { useState } from 'react';
import { Shield, Plus, Trash2, Globe, AlertCircle, Check, Sparkles } from 'lucide-react';
import { useBlockedWebsites } from '../hooks/useBlockedWebsites';

const SUGGESTED_DISTRACTIONS = [
  'youtube.com',
  'instagram.com',
  'reddit.com',
  'x.com',
  'facebook.com',
  'netflix.com'
];

interface BlockedWebsitesManagerProps {
  compact?: boolean;
}

export const BlockedWebsitesManager: React.FC<BlockedWebsitesManagerProps> = ({ compact = false }) => {
  const {
    blockedDomains,
    blockingEnabled,
    addWebsite,
    removeWebsite,
    toggleBlocking,
    isLoading
  } = useBlockedWebsites();

  const [inputUrl, setInputUrl] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleAdd = async (domainToAdd?: string) => {
    const target = domainToAdd || inputUrl;
    if (!target.trim()) return;

    setErrorMessage(null);
    setSuccessMessage(null);

    const result = await addWebsite(target);
    if (result.success) {
      if (!domainToAdd) setInputUrl('');
      setSuccessMessage(`Added ${result.domain}`);
      setTimeout(() => setSuccessMessage(null), 2500);
    } else {
      setErrorMessage(result.error || 'Failed to add domain');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 text-center text-xs font-mono text-[var(--text-muted)]">
        Loading focus distraction list...
      </div>
    );
  }

  // Filter suggested domains that are not yet added
  const availableSuggestions = SUGGESTED_DISTRACTIONS.filter(
    (domain) => !blockedDomains.includes(domain)
  );

  return (
    <div className="w-full flex flex-col gap-4 text-left">
      {/* Master Toggle Bar */}
      <div
        className="flex items-center justify-between p-3.5 rounded-2xl border"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.02)',
          borderColor: 'var(--border-subtle)'
        }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-xl flex items-center justify-center"
            style={{
              backgroundColor: blockingEnabled ? 'var(--accent-glow)' : 'rgba(255,255,255,0.05)',
              color: blockingEnabled ? 'var(--accent)' : 'var(--text-muted)'
            }}
          >
            <Shield className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-xs font-semibold text-[var(--text-primary)]">
              Website Distraction Shield
            </div>
            <div className="text-[11px] text-[var(--text-muted)] font-mono">
              {blockingEnabled
                ? 'Blocks distractions when a focus session is running or paused'
                : 'Shield disabled — websites will not be intercepted'}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleBlocking()}
          className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
            blockingEnabled ? 'bg-[var(--accent)]' : 'bg-white/10'
          }`}
          role="switch"
          aria-checked={blockingEnabled}
          aria-label="Toggle website distraction shield"
        >
          <div
            className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
              blockingEnabled ? 'left-6' : 'left-1'
            }`}
          />
        </button>
      </div>

      {/* Domain Input Form */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/30">
              <Globe className="w-3.5 h-3.5" />
            </div>
            <input
              type="text"
              placeholder="e.g. youtube.com, reddit.com..."
              value={inputUrl}
              onChange={(e) => {
                setInputUrl(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              onKeyDown={handleKeyDown}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-[var(--text-primary)] placeholder:text-white/25 focus:outline-none focus:border-[var(--accent)] transition-all font-mono"
            />
          </div>

          <button
            type="button"
            onClick={() => handleAdd()}
            disabled={!inputUrl.trim()}
            className="px-4 py-2.5 rounded-xl text-xs font-mono font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast, #000)'
            }}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>

        {/* Validation & Feedback */}
        {errorMessage && (
          <div className="flex items-center gap-1.5 text-xs text-red-400 font-mono mt-0.5 animate-fade-in">
            <AlertCircle className="w-3 h-3 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono mt-0.5 animate-fade-in">
            <Check className="w-3 h-3 flex-shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}
      </div>

      {/* Suggested Distractions Chips */}
      {availableSuggestions.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[10px] font-mono text-[var(--text-muted)] flex items-center gap-1 mr-1">
            <Sparkles className="w-3 h-3 text-[var(--accent)]" /> Quick Add:
          </span>
          {availableSuggestions.map((domain) => (
            <button
              key={domain}
              type="button"
              onClick={() => handleAdd(domain)}
              className="text-[11px] font-mono px-2 py-0.5 rounded-lg border border-white/10 bg-white/[0.03] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--accent-glow)] transition-all cursor-pointer flex items-center gap-1"
            >
              <Plus className="w-2.5 h-2.5" />
              <span>{domain}</span>
            </button>
          ))}
        </div>
      )}

      {/* Blocked Websites List / Empty State */}
      <div className="flex flex-col gap-1.5 mt-1">
        <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-wider px-1">
          <span>Protected Distraction Sites</span>
          <span>{blockedDomains.length} blocked</span>
        </div>

        {blockedDomains.length === 0 ? (
          /* Empty State */
          <div
            className="flex flex-col items-center justify-center p-6 rounded-2xl border border-dashed text-center gap-2"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'rgba(255, 255, 255, 0.01)'
            }}
          >
            <Shield className="w-7 h-7 text-[var(--text-muted)] opacity-50" />
            <div className="text-xs font-semibold text-[var(--text-primary)]">
              No blocked websites yet.
            </div>
            <p className="text-[11px] text-[var(--text-muted)] max-w-xs">
              Add websites you want to avoid during Focus Mode. They will be strictly intercepted while you focus.
            </p>
          </div>
        ) : (
          /* Populated List */
          <div
            className={`flex flex-col gap-1.5 overflow-y-auto ${
              compact ? 'max-h-40' : 'max-h-56'
            } pr-1 custom-scrollbar`}
          >
            {blockedDomains.map((domain) => (
              <div
                key={domain}
                className="flex items-center justify-between px-3.5 py-2 rounded-xl border transition-all group"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  borderColor: 'var(--border-subtle)'
                }}
              >
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-primary)]">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  <span>{domain}</span>
                </div>

                <button
                  type="button"
                  onClick={() => removeWebsite(domain)}
                  className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                  title={`Remove ${domain}`}
                  aria-label={`Remove ${domain}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
