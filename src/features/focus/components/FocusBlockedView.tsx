import React, { useState, useEffect } from 'react';
import { ShieldAlert, ArrowLeft, Square, Target, CheckCircle2, AlertTriangle, ExternalLink } from 'lucide-react';
import { usePersona } from '../../persona/context/PersonaContext';
import { useFocusSession } from '../hooks/useFocusSession';
import { formatTimeRemaining, getPersonaFocusMotivation } from '../utils/focusMotivations';
import { applyThemeTokens } from '../../theme/themeEngine';
import { usePreferences } from '../../settings/hooks/usePreferences';

export const FocusBlockedView: React.FC = () => {
  const { currentPersona } = usePersona();
  const { preferences } = usePreferences();
  const { session, status, remainingMs, endSession } = useFocusSession({
    activePersonaId: currentPersona.id
  });

  const [confirmEnd, setConfirmEnd] = useState(false);
  const [originalUrl, setOriginalUrl] = useState<string>('');
  const [blockedDomain, setBlockedDomain] = useState<string>('');

  // Extract blocked domain from query parameter, recent attempt cache, or focusSettings
  useEffect(() => {
    let isMounted = true;

    async function resolveBlockedDomain() {
      try {
        const params = new URLSearchParams(window.location.search);
        const urlParam = params.get('url');
        const domainParam = params.get('domain');

        if (domainParam) {
          if (isMounted) {
            setBlockedDomain(domainParam.replace(/^www\./, ''));
            setOriginalUrl(`https://${domainParam}`);
          }
          return;
        }

        if (urlParam) {
          if (isMounted) {
            setOriginalUrl(urlParam);
            const parsed = new URL(urlParam);
            setBlockedDomain(parsed.hostname.replace(/^www\./, ''));
          }
          return;
        }

        // If not in query params (e.g. declarativeNetRequest redirect to /blocked.html)
        if (typeof chrome !== 'undefined' && chrome.storage?.local) {
          chrome.storage.local.get(['lastBlockedAttempt', 'persona_newtab_state_v1'], (res) => {
            if (!isMounted) return;
            const attempt = res?.lastBlockedAttempt;
            if (attempt?.domain && Date.now() - attempt.timestamp < 10000) {
              setBlockedDomain(attempt.domain);
              setOriginalUrl(attempt.url || `https://${attempt.domain}`);
              return;
            }

            const state = res?.persona_newtab_state_v1;
            const blocked = state?.focusSettings?.blockedDomains;
            if (Array.isArray(blocked) && blocked.length > 0) {
              setBlockedDomain(blocked[0]);
              setOriginalUrl(`https://${blocked[0]}`);
            } else {
              setBlockedDomain('distraction site');
            }
          });
        }
      } catch {
        if (isMounted) setBlockedDomain('this website');
      }
    }

    resolveBlockedDomain();
    return () => {
      isMounted = false;
    };
  }, []);

  // Dynamic theme token application
  useEffect(() => {
    if (currentPersona) {
      applyThemeTokens(currentPersona.theme, preferences.appearance, preferences.accessibility);
    }
  }, [currentPersona, preferences.appearance, preferences.accessibility]);

  const motivation = getPersonaFocusMotivation(currentPersona, status, session?.goal);

  const handleGoBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else if (typeof chrome !== 'undefined' && chrome.runtime?.getURL) {
      window.location.href = chrome.runtime.getURL('index.html');
    } else {
      window.location.href = '/';
    }
  };

  const handleConfirmEnd = async () => {
    await endSession();
    setConfirmEnd(false);
  };

  const handleProceed = () => {
    if (originalUrl) {
      window.location.href = originalUrl;
    }
  };

  // If the focus session has ended or completed:
  const isSessionActive = status === 'running' || status === 'paused';

  return (
    <div
      className="min-h-screen w-screen flex flex-col items-center justify-between p-6 sm:p-10 select-none relative overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-primary, #0b0c10)',
        color: 'var(--text-primary, #ffffff)'
      }}
    >
      {/* Background Ambient Glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none opacity-20 blur-3xl"
        style={{ backgroundColor: 'var(--accent, #6366f1)' }}
      />

      {/* Top Header Identity */}
      <header className="w-full max-w-xl flex items-center justify-between z-10">
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono font-semibold"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--accent)'
          }}
        >
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--accent)' }} />
          <span>{currentPersona.displayName} Mode</span>
        </div>

        <div className="text-[11px] font-mono text-[var(--text-muted)] tracking-wider uppercase">
          Focus Protocol Active
        </div>
      </header>

      {/* Main Center Card (Cinematic, Apple-grade, focused) */}
      <main className="w-full max-w-md my-auto flex flex-col items-center text-center z-10">
        {isSessionActive ? (
          /* Active Session View */
          <div
            className="w-full p-8 sm:p-10 rounded-3xl border shadow-2xl flex flex-col items-center gap-6"
            style={{
              backgroundColor: 'var(--bg-secondary, rgba(20,20,25,0.9))',
              borderColor: 'var(--border-subtle)',
              backdropFilter: 'blur(30px)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 40px -15px var(--accent-glow)'
            }}
          >
            {/* Warning Shield Icon */}
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center border"
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                borderColor: 'rgba(239, 68, 68, 0.25)',
                color: '#f87171'
              }}
            >
              <ShieldAlert className="w-8 h-8" />
            </div>

            {/* Main Headline */}
            <div className="flex flex-col gap-1.5">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                Stay Focused.
              </h1>
              <p className="text-xs text-[var(--text-secondary)] max-w-xs">
                You blocked <span className="font-mono font-semibold text-[var(--text-primary)]">{blockedDomain || 'this site'}</span> during your active focus session.
              </p>
            </div>

            {/* Live Synchronized Timer from Single Source of Truth */}
            <div className="flex flex-col items-center my-1">
              <div
                className="text-5xl sm:text-6xl font-mono font-bold tracking-tight text-[var(--text-primary)] select-all"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {formatTimeRemaining(remainingMs)}
              </div>
              <div className="text-[11px] font-mono text-[var(--text-muted)] mt-1">
                {status === 'paused' ? 'Session Paused' : 'Time Remaining'}
              </div>
            </div>

            {/* Active Focus Goal (Only shown if goal exists) */}
            {session?.goal && (
              <div
                className="w-full px-4 py-2.5 rounded-xl border text-left flex items-center gap-2.5"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  borderColor: 'var(--border-subtle)'
                }}
              >
                <Target className="w-4 h-4 text-[var(--accent)] flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Focus Objective
                  </div>
                  <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                    {session.goal}
                  </div>
                </div>
              </div>
            )}

            {/* Character Motivational Voice */}
            <div
              className="w-full px-4 py-3 rounded-2xl border text-center flex flex-col items-center gap-1"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                borderColor: 'var(--border-subtle)'
              }}
            >
              <p className="text-xs italic text-[var(--text-secondary)] line-clamp-2">
                "{motivation.text}"
              </p>
              <p className="text-[10px] font-mono text-[var(--accent)] font-semibold mt-0.5">
                — {currentPersona.displayName}
              </p>
            </div>

            {/* Deliberate Confirmation Box for Ending Session */}
            {confirmEnd ? (
              <div
                className="w-full p-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 flex flex-col gap-3 animate-fade-in text-left"
              >
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-amber-200">
                      End focus session prematurely?
                    </div>
                    <div className="text-[11px] text-amber-300/80 mt-0.5">
                      Your blocked websites will become available again.
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-1">
                  <button
                    type="button"
                    onClick={() => setConfirmEnd(false)}
                    className="flex-1 py-2 px-3 rounded-xl font-mono text-xs font-semibold bg-white/10 hover:bg-white/15 text-[var(--text-primary)] transition-all cursor-pointer"
                  >
                    Keep Focusing
                  </button>

                  <button
                    type="button"
                    onClick={handleConfirmEnd}
                    className="py-2 px-3 rounded-xl font-mono text-xs font-semibold bg-red-500 hover:bg-red-600 text-white transition-all cursor-pointer"
                  >
                    End Session
                  </button>
                </div>
              </div>
            ) : (
              /* Primary & Secondary Actions */
              <div className="w-full flex flex-col gap-2.5 mt-2">
                {/* Primary Action: Go Back */}
                <button
                  type="button"
                  onClick={handleGoBack}
                  className="w-full py-3.5 px-6 rounded-2xl font-mono text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-lg transition-all hover:scale-[1.01] active:scale-[0.99]"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-contrast, #000)',
                    boxShadow: '0 4px 20px -2px var(--accent-glow)'
                  }}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Go Back & Keep Focusing</span>
                </button>

                {/* Secondary Action: End Focus (Requires Deliberate Action) */}
                <button
                  type="button"
                  onClick={() => setConfirmEnd(true)}
                  className="w-full py-2.5 px-4 rounded-xl font-mono text-xs text-[var(--text-muted)] hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Square className="w-3.5 h-3.5" />
                  <span>End Focus Session</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Session Inactive / Ended View */
          <div
            className="w-full p-8 sm:p-10 rounded-3xl border shadow-2xl flex flex-col items-center gap-6 animate-fade-in"
            style={{
              backgroundColor: 'var(--bg-secondary, rgba(20,20,25,0.9))',
              borderColor: 'var(--border-subtle)',
              backdropFilter: 'blur(30px)'
            }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center border"
              style={{
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                borderColor: 'rgba(16, 185, 129, 0.25)',
                color: '#34d399'
              }}
            >
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="flex flex-col gap-1.5">
              <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                Focus Session Inactive
              </h1>
              <p className="text-xs text-[var(--text-secondary)]">
                Website distraction blocking is disabled because no focus session is active.
              </p>
            </div>

            <div className="w-full flex flex-col gap-2.5 mt-2">
              {originalUrl && (
                <button
                  type="button"
                  onClick={handleProceed}
                  className="w-full py-3.5 px-6 rounded-2xl font-mono text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-lg transition-all"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-contrast, #000)'
                  }}
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Proceed to {blockedDomain}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleGoBack}
                className="w-full py-2.5 px-4 rounded-xl font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Dashboard</span>
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full max-w-xl text-center z-10">
        <p className="text-[11px] font-mono text-[var(--text-muted)]">
          Persona Focus Protocol • Distraction Shield
        </p>
      </footer>
    </div>
  );
};
