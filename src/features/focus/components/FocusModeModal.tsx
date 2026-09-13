import React, { useState, useEffect } from 'react';
import { X, Play, Pause, Square, Sparkles, CheckCircle2, RotateCcw, Target, Shield } from 'lucide-react';
import type { PersonaDefinition } from '../../../core/types/persona';
import type { FocusPreset } from '../../../core/types/focus';
import {
  useFocusSession,
  type UseFocusSessionReturn
} from '../hooks/useFocusSession';
import { useBlockedWebsites } from '../hooks/useBlockedWebsites';
import { BlockedWebsitesManager } from './BlockedWebsitesManager';
import {
  getPersonaFocusMotivation,
  formatTimeRemaining,
  calculateFocusProgress
} from '../utils/focusMotivations';

interface FocusModeModalProps {
  isOpen: boolean;
  onClose: () => void;
  persona: PersonaDefinition;
  focusSessionHook?: UseFocusSessionReturn;
}

export const FocusModeModal: React.FC<FocusModeModalProps> = ({
  isOpen,
  onClose,
  persona,
  focusSessionHook: externalHook
}) => {
  // Use provided hook instance or create one bound to the persona
  const internalHook = useFocusSession({ activePersonaId: persona.id });
  const {
    session,
    status,
    remainingMs,
    startSession,
    pauseSession,
    resumeSession,
    endSession,
    resetSession
  } = externalHook || internalHook;

  // Local form state for IDLE configuration
  const [selectedPreset, setSelectedPreset] = useState<FocusPreset>(25);
  const [customMinutes, setCustomMinutes] = useState<number>(30);
  const [goal, setGoal] = useState<string>('');
  const [showDistractionManager, setShowDistractionManager] = useState<boolean>(false);

  const { blockedDomains, blockingEnabled } = useBlockedWebsites();

  // Handle ESC key to close modal (without terminating running focus session)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const effectiveMinutes = selectedPreset === 'custom' ? customMinutes : selectedPreset;
  const currentGoal = session?.goal || goal;
  const motivation = getPersonaFocusMotivation(persona, status, currentGoal);
  const progressPercent = session
    ? calculateFocusProgress(session.durationMinutes, remainingMs)
    : 0;

  const handleStart = async () => {
    await startSession(effectiveMinutes, goal);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 select-none animate-fade-in"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.78)',
        backdropFilter: 'blur(24px)'
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="focus-mode-title"
    >
      {/* Viewport-contained glassmorphic modal container */}
      <div
        className="relative w-full max-w-lg rounded-3xl border border-white/10 p-6 sm:p-8 flex flex-col items-center justify-between text-center shadow-2xl transition-all overflow-hidden"
        style={{
          maxHeight: '90vh',
          backgroundColor: 'var(--bg-secondary)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 40px -10px var(--accent-glow)'
        }}
      >
        {/* Subtle Ambient Radial Glow */}
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full pointer-events-none opacity-20 blur-3xl"
          style={{ backgroundColor: 'var(--accent)' }}
        />

        {/* Top Header Bar */}
        <div className="w-full flex items-center justify-between mb-4 z-10">
          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider font-semibold border"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--accent)'
              }}
            >
              <Target className="w-3 h-3" />
              <span>{persona.displayName} Protocol</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10 transition-all cursor-pointer border border-transparent hover:border-white/10"
            title="Close modal (Esc)"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ========================================================================= */}
        {/* 1. IDLE STATE: Configuration & Initiation */}
        {/* ========================================================================= */}
        {status === 'idle' && (
          <div className="w-full flex flex-col items-center gap-5 z-10">
            <div>
              <h2
                id="focus-mode-title"
                className="text-2xl font-bold tracking-tight text-[var(--text-primary)]"
              >
                Deep Focus Session
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-1 max-w-sm">
                Lock in your environment and harness {persona.displayName}'s mindset for uninterrupted deep work.
              </p>
            </div>

            {/* Presets Grid */}
            <div className="w-full flex flex-col gap-2">
              <label className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] text-left">
                Duration
              </label>
              <div className="grid grid-cols-4 gap-2 w-full">
                {([25, 45, 60] as const).map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setSelectedPreset(mins)}
                    className={`py-2 px-3 rounded-xl font-mono text-xs font-semibold transition-all border cursor-pointer ${
                      selectedPreset === mins
                        ? 'border-[var(--accent)] text-[var(--text-primary)] shadow-sm'
                        : 'border-white/5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-white/20'
                    }`}
                    style={{
                      backgroundColor:
                        selectedPreset === mins
                          ? 'var(--accent-glow)'
                          : 'rgba(255, 255, 255, 0.03)'
                    }}
                  >
                    {mins}m
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => setSelectedPreset('custom')}
                  className={`py-2 px-3 rounded-xl font-mono text-xs font-semibold transition-all border cursor-pointer ${
                    selectedPreset === 'custom'
                      ? 'border-[var(--accent)] text-[var(--text-primary)] shadow-sm'
                      : 'border-white/5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-white/20'
                  }`}
                  style={{
                    backgroundColor:
                      selectedPreset === 'custom'
                        ? 'var(--accent-glow)'
                        : 'rgba(255, 255, 255, 0.03)'
                  }}
                >
                  Custom
                </button>
              </div>

              {/* Custom Duration Input */}
              {selectedPreset === 'custom' && (
                <div className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl bg-white/5 border border-white/10 mt-1">
                  <span className="text-xs text-[var(--text-secondary)] font-mono">
                    Minutes (1 - 180):
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={180}
                    value={customMinutes}
                    onChange={(e) =>
                      setCustomMinutes(Math.max(1, Math.min(180, parseInt(e.target.value) || 1)))
                    }
                    className="w-20 px-2 py-1 rounded bg-black/40 border border-white/20 text-center font-mono text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
              )}
            </div>

            {/* Optional Goal Input */}
            <div className="w-full flex flex-col gap-1.5 text-left">
              <label
                htmlFor="focus-goal-input"
                className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]"
              >
                Prime Objective <span className="opacity-50">(Optional)</span>
              </label>
              <input
                id="focus-goal-input"
                type="text"
                placeholder="e.g. Architect state machine, Finish review..."
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                maxLength={80}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleStart();
                  }
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-[var(--text-primary)] placeholder:text-white/25 focus:outline-none focus:border-[var(--accent)] transition-all font-sans"
              />
            </div>

            {/* Persona Callout */}
            <div
              className="w-full px-4 py-3 rounded-2xl border text-left flex items-start gap-2.5"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                borderColor: 'var(--border-subtle)'
              }}
            >
              <Sparkles className="w-4 h-4 text-[var(--accent)] flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-xs italic text-[var(--text-secondary)] line-clamp-2">
                  "{motivation.text}"
                </p>
                <p className="text-[10px] font-mono text-[var(--accent)] mt-1 font-semibold">
                  — {persona.displayName}
                </p>
              </div>
            </div>

            {/* Distraction Shield Bar */}
            <div className="w-full flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setShowDistractionManager((prev) => !prev)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/5 hover:border-white/15 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-between transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Shield
                    className="w-3.5 h-3.5"
                    style={{ color: blockingEnabled ? 'var(--accent)' : 'var(--text-muted)' }}
                  />
                  <span>Distraction Shield</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-[var(--text-muted)]">
                    {blockingEnabled ? `${blockedDomains.length} blocked` : 'Disabled'}
                  </span>
                </div>
                <span className="text-[11px] text-[var(--accent)] font-sans">
                  {showDistractionManager ? 'Done' : 'Manage'}
                </span>
              </button>

              {showDistractionManager && (
                <div className="w-full p-3.5 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-md animate-fade-in text-left">
                  <BlockedWebsitesManager compact={true} />
                </div>
              )}
            </div>

            {/* Start Action Button */}
            <button
              type="button"
              onClick={handleStart}
              className="w-full py-3 px-6 rounded-2xl font-mono text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-lg transition-all hover:scale-[1.01] active:scale-[0.99]"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast, #000)',
                boxShadow: '0 4px 20px -2px var(--accent-glow)'
              }}
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Initiate Focus ({effectiveMinutes}m)</span>
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 2. RUNNING STATE */}
        {/* ========================================================================= */}
        {status === 'running' && session && (
          <div className="w-full flex flex-col items-center gap-6 z-10 py-2">
            {/* Optional Goal Header */}
            {session.goal ? (
              <div
                className="px-3.5 py-1.5 rounded-full border text-xs font-mono text-[var(--text-primary)] flex items-center gap-2 max-w-sm truncate"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  borderColor: 'var(--border-subtle)'
                }}
              >
                <Target className="w-3.5 h-3.5 text-[var(--accent)] flex-shrink-0" />
                <span className="truncate">{session.goal}</span>
              </div>
            ) : (
              <div className="text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
                Session Active
              </div>
            )}

            {blockingEnabled && blockedDomains.length > 0 && (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[10px] font-mono text-[var(--text-muted)]">
                <Shield className="w-3 h-3 text-[var(--accent)]" />
                <span>Distraction Shield Active • {blockedDomains.length} sites protected</span>
              </div>
            )}

            {/* Giant Legible Countdown Timer */}
            <div className="flex flex-col items-center my-1">
              <div
                className="text-6xl sm:text-7xl font-mono font-bold tracking-tight text-[var(--text-primary)] drop-shadow-sm select-all"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {formatTimeRemaining(remainingMs)}
              </div>
              <div className="text-[11px] font-mono text-[var(--text-muted)] mt-1">
                {session.durationMinutes}m Targeted Duration
              </div>
            </div>

            {/* Sleek Progress Bar */}
            <div className="w-full max-w-xs flex flex-col gap-1.5">
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${progressPercent}%`,
                    backgroundColor: 'var(--accent)',
                    boxShadow: '0 0 10px var(--accent)'
                  }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-[var(--text-muted)]">
                <span>{Math.round(progressPercent)}% elapsed</span>
                <span>{session.durationMinutes}m total</span>
              </div>
            </div>

            {/* Motivational Quote */}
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
              <p className="text-[10px] font-mono text-[var(--accent)] font-semibold">
                — {motivation.authorOrSource || persona.displayName}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 w-full mt-2">
              <button
                type="button"
                onClick={() => pauseSession()}
                className="flex-1 py-3 px-4 rounded-2xl font-mono text-xs font-semibold border flex items-center justify-center gap-2 cursor-pointer transition-all hover:bg-white/10 active:scale-[0.98]"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)'
                }}
              >
                <Pause className="w-3.5 h-3.5" />
                <span>Pause</span>
              </button>

              <button
                type="button"
                onClick={() => endSession()}
                className="py-3 px-4 rounded-2xl font-mono text-xs text-[var(--text-muted)] hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                title="Abandon current session"
              >
                <Square className="w-3.5 h-3.5" />
                <span>End</span>
              </button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 3. PAUSED STATE */}
        {/* ========================================================================= */}
        {status === 'paused' && session && (
          <div className="w-full flex flex-col items-center gap-6 z-10 py-2">
            {/* Paused Badge */}
            <div
              className="px-3.5 py-1 rounded-full border text-[11px] font-mono font-semibold uppercase tracking-wider text-amber-300 flex items-center gap-2"
              style={{
                backgroundColor: 'rgba(245, 158, 11, 0.1)',
                borderColor: 'rgba(245, 158, 11, 0.25)'
              }}
            >
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>Session Paused</span>
            </div>

            {/* Large Frozen Timer */}
            <div className="flex flex-col items-center my-1 opacity-85">
              <div
                className="text-6xl sm:text-7xl font-mono font-bold tracking-tight text-[var(--text-primary)]"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {formatTimeRemaining(remainingMs)}
              </div>
              <div className="text-[11px] font-mono text-[var(--text-muted)] mt-1">
                Time Remaining
              </div>
            </div>

            {/* Realign Message */}
            <div
              className="w-full px-4 py-3 rounded-2xl border text-center flex flex-col items-center gap-1"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                borderColor: 'var(--border-subtle)'
              }}
            >
              <p className="text-xs italic text-[var(--text-secondary)]">
                "{motivation.text}"
              </p>
              <p className="text-[10px] font-mono text-[var(--accent)] font-semibold">
                — {persona.displayName}
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 w-full mt-2">
              <button
                type="button"
                onClick={() => resumeSession()}
                className="flex-1 py-3 px-4 rounded-2xl font-mono text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-lg transition-all hover:scale-[1.01] active:scale-[0.98]"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast, #000)',
                  boxShadow: '0 4px 20px -2px var(--accent-glow)'
                }}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Resume Focus</span>
              </button>

              <button
                type="button"
                onClick={() => endSession()}
                className="py-3 px-4 rounded-2xl font-mono text-xs text-[var(--text-muted)] hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Square className="w-3.5 h-3.5" />
                <span>End</span>
              </button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 4. COMPLETED STATE */}
        {/* ========================================================================= */}
        {status === 'completed' && (
          <div className="w-full flex flex-col items-center gap-5 z-10 py-2">
            {/* Completion Icon */}
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center border"
              style={{
                backgroundColor: 'var(--accent-glow)',
                borderColor: 'var(--accent)'
              }}
            >
              <CheckCircle2
                className="w-8 h-8"
                style={{ color: 'var(--accent)' }}
              />
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                Mission Accomplished
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                {session?.durationMinutes ?? 25} minutes of deep focus executed.
              </p>
              {session?.goal && (
                <p className="text-xs font-mono text-[var(--accent)] mt-1 font-semibold">
                  Objective: "{session.goal}"
                </p>
              )}
            </div>

            {/* Victory Quote */}
            <div
              className="w-full px-4 py-3.5 rounded-2xl border text-center flex flex-col items-center gap-1"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.02)',
                borderColor: 'var(--border-subtle)'
              }}
            >
              <p className="text-xs italic text-[var(--text-secondary)]">
                "{motivation.text}"
              </p>
              <p className="text-[10px] font-mono text-[var(--accent)] font-semibold mt-1">
                — {motivation.authorOrSource || persona.displayName}
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 w-full mt-2">
              <button
                type="button"
                onClick={() => resetSession()}
                className="flex-1 py-3 px-4 rounded-2xl font-mono text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-lg transition-all hover:scale-[1.01] active:scale-[0.98]"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast, #000)',
                  boxShadow: '0 4px 20px -2px var(--accent-glow)'
                }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>New Session</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  resetSession();
                  onClose();
                }}
                className="py-3 px-5 rounded-2xl font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
