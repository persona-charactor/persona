import React, { useState, useRef, useEffect } from 'react';
import { Plus, Check, Trash2, Target, X, Sparkles } from 'lucide-react';
import type { PersonaDefinition } from '../../../core/types/persona';
import type { Mission } from '../../../core/types/mission';
import { useMissions } from '../hooks/useMissions';
import { AdaptiveGrowthView } from '../../adaptive/components/AdaptiveGrowthView';

interface MissionPanelProps {
  persona: PersonaDefinition;
  isOpen?: boolean;
  onClose?: () => void;
  triggerRef?: React.RefObject<HTMLElement | null>;
}

function MissionItem({
  mission,
  onComplete,
  onDelete
}: {
  mission: Mission;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <li
      className={`group flex items-start gap-2.5 py-2 transition-opacity duration-200 ${
        mission.completed ? 'opacity-50' : 'opacity-100'
      }`}
    >
      {/* Checkbox */}
      <button
        type="button"
        onClick={() => onComplete(mission.id)}
        aria-label={mission.completed ? 'Mark incomplete' : 'Mark complete'}
        className={`
          mt-0.5 flex-shrink-0 w-4 h-4 rounded border transition-all duration-150 cursor-pointer
          flex items-center justify-center
          ${
            mission.completed
              ? 'border-[var(--accent)] bg-[var(--accent)]'
              : 'border-[var(--border-subtle)] hover:border-[var(--accent)] bg-transparent'
          }
        `}
      >
        {mission.completed && <Check className="w-2.5 h-2.5 text-[var(--accent-contrast,#000)]" strokeWidth={3} />}
      </button>

      {/* Title */}
      <span
        className={`flex-1 text-[13px] leading-relaxed transition-colors ${
          mission.completed
            ? 'line-through text-[var(--text-muted)]'
            : 'text-[var(--text-secondary)]'
        }`}
        style={{ fontFamily: 'var(--font-body)' }}
      >
        {mission.title}
      </span>

      {/* Delete — visible on hover */}
      <button
        type="button"
        onClick={() => onDelete(mission.id)}
        aria-label="Delete mission"
        className="flex-shrink-0 opacity-0 group-hover:opacity-60 hover:!opacity-100 transition-opacity cursor-pointer text-[var(--text-muted)] hover:text-red-400"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </li>
  );
}

export const MissionPanel: React.FC<MissionPanelProps> = ({
  persona,
  isOpen = true,
  onClose,
  triggerRef
}) => {
  const { missions, addMission, completeMission, deleteMission, clearCompleted, isLoading } =
    useMissions({ personaId: persona.id });

  const [inputValue, setInputValue] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [panelTab, setPanelTab] = useState<'directives' | 'growth'>('directives');
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const label = persona.missionLabel ?? 'MISSIONS';
  const active = missions.filter((m) => !m.completed);
  const completed = missions.filter((m) => m.completed);

  // Click outside and Esc key listener for non-intrusive closing
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (panelRef.current && !panelRef.current.contains(target)) {
        if (triggerRef?.current && triggerRef.current.contains(target)) {
          return;
        }
        onClose?.();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose?.();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, triggerRef]);

  useEffect(() => {
    if (isAdding) {
      inputRef.current?.focus();
    }
  }, [isAdding]);

  const handleAdd = async () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    await addMission(trimmed);
    setInputValue('');
    setIsAdding(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      void handleAdd();
    } else if (e.key === 'Escape') {
      setInputValue('');
      setIsAdding(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-label={`${label} Panel`}
      className="fixed top-12 sm:top-14 right-4 sm:right-6 md:right-8 z-50 w-80 sm:w-88 max-h-[calc(100vh-80px)] flex flex-col rounded-2xl border border-[var(--border-subtle)] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        backdropFilter: 'blur(28px)',
        boxShadow: '0 20px 50px -10px rgba(0, 0, 0, 0.7), 0 0 35px -10px var(--accent-glow)'
      }}
    >
      {/* Panel Header */}
      <div
        className="flex items-center justify-between px-3 py-2.5 border-b border-[var(--border-subtle)]"
      >
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPanelTab('directives')}
            className={`flex items-center gap-1.5 px-2 py-1 rounded-lg text-[11px] font-mono font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
              panelTab === 'directives'
                ? 'bg-white/10 text-[var(--accent)]'
                : 'text-[var(--text-muted)] hover:text-white'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>{label}</span>
            {active.length > 0 && (
              <span
                className="text-[10px] font-mono px-1 py-0.2 rounded font-semibold"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast, #000)'
                }}
              >
                {active.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setPanelTab('growth')}
            className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-mono font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
              panelTab === 'growth'
                ? 'bg-white/10 text-[var(--accent)]'
                : 'text-[var(--text-muted)] hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Growth</span>
          </button>
        </div>

        <div className="flex items-center gap-1">
          {panelTab === 'directives' && (
            <button
              type="button"
              onClick={() => setIsAdding((v) => !v)}
              aria-label="Add objective"
              title="Add objective"
              className="w-6 h-6 rounded flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent)] hover:bg-white/5 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Objectives panel (Escape)"
              title="Close (Escape)"
              className="w-6 h-6 rounded flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {panelTab === 'growth' ? (
        <div className="flex-1 overflow-y-auto px-3.5 py-3 max-h-[calc(100vh-140px)] scrollbar-thin">
          <AdaptiveGrowthView />
        </div>
      ) : (
        <>
          {/* Add input */}
          {isAdding && (
            <div className="px-4 py-2.5 border-b border-[var(--border-subtle)]">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={() => {
                  if (!inputValue.trim()) setIsAdding(false);
                }}
                placeholder="New objective..."
                className="w-full bg-transparent text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
                style={{ fontFamily: 'var(--font-body)' }}
                maxLength={120}
              />
              <p className="text-[10px] font-mono text-[var(--text-muted)] mt-1">
                Enter to add · Esc to cancel
              </p>
            </div>
          )}

          {/* Mission list */}
          <div className="flex-1 overflow-y-auto px-4 py-2 max-h-[calc(100vh-220px)] scrollbar-thin">
            {isLoading ? (
              <p className="text-[12px] text-[var(--text-muted)] font-mono py-3 text-center">
                Loading...
              </p>
            ) : missions.length === 0 ? (
              <div className="py-4 text-center">
                <p className="text-[12px] text-[var(--text-muted)] font-mono">No objectives set.</p>
                <button
                  type="button"
                  onClick={() => setIsAdding(true)}
                  className="mt-1.5 text-[11px] text-[var(--accent)] font-mono hover:underline cursor-pointer"
                >
                  + Add first objective
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-[var(--border-subtle)]">
                {active.map((m) => (
                  <MissionItem
                    key={m.id}
                    mission={m}
                    onComplete={completeMission}
                    onDelete={deleteMission}
                  />
                ))}
                {completed.map((m) => (
                  <MissionItem
                    key={m.id}
                    mission={m}
                    onComplete={completeMission}
                    onDelete={deleteMission}
                  />
                ))}
              </ul>
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-2 border-t border-[var(--border-subtle)] flex items-center justify-between">
            {completed.length > 0 ? (
              <button
                type="button"
                onClick={clearCompleted}
                className="text-[10px] font-mono text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                Clear {completed.length} completed
              </button>
            ) : (
              <span className="text-[10px] font-mono text-[var(--text-muted)]">
                {active.length} active
              </span>
            )}
            <span className="text-[10px] font-mono text-[var(--text-muted)]">
              Esc to close
            </span>
          </div>
        </>
      )}
    </div>
  );
};
