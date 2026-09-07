import React, { useState, useEffect } from 'react';
import {
  X,
  Compass,
  Target,
  CheckCircle2,
  Sparkles,
  Flame,
  Clock,
  Layers,
  Award,
  BookOpen,
  TrendingUp,
  Plus,
  RefreshCw,
  Eye,
  Shield
} from 'lucide-react';
import type { PersonaDefinition } from '../../../core/types/persona';
import type { CommandCenterSnapshot } from '../../../core/types/lifeOS';
import { useLifeOS } from '../hooks/useLifeOS';

export interface LifeCommandCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  persona: PersonaDefinition;
  snapshot?: CommandCenterSnapshot | null;
  isLoading?: boolean;
  onRefresh?: () => void;
  onExecuteNextMoveAction?: (action: 'do_it' | 'snooze' | 'change' | 'dismiss', params?: any) => Promise<void>;
  onSaveVision?: (vision: any) => Promise<void>;
  onSaveReflection?: (reflection: any) => Promise<void>;
  onOpenAIWithPrompt?: (prompt: string) => void;
  onAskAIWhy?: (query: string) => void;
}

type TabId = 'today' | 'areas_goals' | 'habits' | 'vision' | 'journey' | 'scoreboard' | 'reflection';

export const LifeCommandCenterModal: React.FC<LifeCommandCenterModalProps> = ({
  isOpen,
  onClose,
  persona,
  snapshot: propSnapshot,
  isLoading: propIsLoading,
  onRefresh: propOnRefresh,
  onExecuteNextMoveAction: propOnExecuteNextMoveAction,
  onSaveVision: propOnSaveVision,
  onSaveReflection: propOnSaveReflection,
  onOpenAIWithPrompt,
  onAskAIWhy
}) => {
  const internalLifeOS = useLifeOS();
  const snapshot = propSnapshot !== undefined ? propSnapshot : internalLifeOS.snapshot;
  const isLoading = propIsLoading !== undefined ? propIsLoading : internalLifeOS.isLoading;
  const onRefresh = propOnRefresh || internalLifeOS.refresh;
  const onExecuteNextMoveAction = propOnExecuteNextMoveAction || internalLifeOS.executeNextMoveAction;
  const onSaveVision = propOnSaveVision || internalLifeOS.saveVision;
  const onSaveReflection = propOnSaveReflection || internalLifeOS.saveReflection;
  const handleAskAI = onAskAIWhy || onOpenAIWithPrompt;
  const [activeTab, setActiveTab] = useState<TabId>('today');

  // Vision editor state
  const [visionStatement, setVisionStatement] = useState('');
  const [visionPrinciples, setVisionPrinciples] = useState<string[]>([]);
  const [newPrinciple, setNewPrinciple] = useState('');
  const [isVisionSaving, setIsVisionSaving] = useState(false);

  // Reflection editor state
  const [reflectionWins, setReflectionWins] = useState('');
  const [reflectionChallenges, setReflectionChallenges] = useState('');
  const [reflectionLearnings, setReflectionLearnings] = useState('');
  const [reflectionNextFocus, setReflectionNextFocus] = useState('');
  const [isReflectionSaving, setIsReflectionSaving] = useState(false);

  // Sync vision editor state with snapshot
  useEffect(() => {
    if (snapshot?.vision) {
      setVisionStatement(snapshot.vision.statement || '');
      setVisionPrinciples(snapshot.vision.principles || []);
    }
  }, [snapshot?.vision]);

  // ESC to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const nextMove = snapshot?.nextMove;
  const scoreboard = snapshot?.scoreboard;
  const lifeAreas = snapshot?.lifeAreas || [];
  const journey = snapshot?.journey;
  const reflections = snapshot?.reflections || [];

  const handleSaveVision = async () => {
    setIsVisionSaving(true);
    try {
      await onSaveVision({
        statement: visionStatement.trim(),
        principles: visionPrinciples
      });
    } finally {
      setIsVisionSaving(false);
    }
  };

  const handleAddPrinciple = () => {
    if (newPrinciple.trim()) {
      setVisionPrinciples([...visionPrinciples, newPrinciple.trim()]);
      setNewPrinciple('');
    }
  };

  const handleRemovePrinciple = (index: number) => {
    setVisionPrinciples(visionPrinciples.filter((_, i) => i !== index));
  };

  const handleSaveReflection = async () => {
    setIsReflectionSaving(true);
    try {
      const weekKey = `${new Date().getFullYear()}-W${Math.ceil(new Date().getDate() / 7)}`;
      await onSaveReflection({
        period: 'weekly',
        periodKey: weekKey,
        wins: reflectionWins ? [reflectionWins] : [],
        challenges: reflectionChallenges ? [reflectionChallenges] : [],
        learnings: reflectionLearnings ? [reflectionLearnings] : [],
        nextFocus: reflectionNextFocus ? [reflectionNextFocus] : []
      });
      setReflectionWins('');
      setReflectionChallenges('');
      setReflectionLearnings('');
      setReflectionNextFocus('');
    } finally {
      setIsReflectionSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-[1120px] h-[86vh] max-h-[86vh] flex flex-col rounded-2xl border border-[var(--border-subtle)] shadow-2xl overflow-hidden relative"
        style={{
          backgroundColor: 'var(--bg-primary)',
          color: 'var(--text-primary)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <header className="px-6 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between flex-shrink-0 bg-[var(--bg-secondary)]/50">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center shadow-inner"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast, #000)'
              }}
            >
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-bold font-mono tracking-wide uppercase">
                  Personal Command Center
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[var(--text-muted)]">
                  {persona.displayName}
                </span>
              </div>
              <p className="text-[11px] text-[var(--text-muted)] font-mono">
                Identity • Vision • Goals • Execution • Growth
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRefresh}
              title="Refresh telemetry"
              disabled={isLoading}
              className="p-1.5 rounded-lg border border-[var(--border-subtle)] hover:border-white/20 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              title="Close (ESC)"
              className="p-1.5 rounded-lg border border-[var(--border-subtle)] hover:border-white/20 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all cursor-pointer flex items-center gap-1 text-xs font-mono"
            >
              <X className="w-4 h-4" />
              <span className="hidden sm:inline">ESC</span>
            </button>
          </div>
        </header>

        {/* Navigation Tabs Bar */}
        <div className="px-6 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/30 flex items-center gap-1.5 overflow-x-auto no-scrollbar flex-shrink-0 text-xs font-mono">
          {[
            { id: 'today', label: 'Today & Focus', icon: Target },
            { id: 'areas_goals', label: 'Life Areas & Goals', icon: Layers },
            { id: 'habits', label: 'Habits & Rhythms', icon: Flame },
            { id: 'vision', label: 'Vision & Principles', icon: Eye },
            { id: 'journey', label: 'My Journey', icon: BookOpen },
            { id: 'scoreboard', label: 'Scoreboard', icon: TrendingUp },
            { id: 'reflection', label: 'Reflections', icon: Award }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as TabId)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'border-[var(--accent)] text-[var(--text-primary)] font-semibold shadow-sm'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-white/5'
                }`}
                style={{
                  backgroundColor: isActive ? 'var(--bg-hover)' : 'transparent'
                }}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[var(--accent)]' : ''}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Main Scrollable Content (Self-Contained Scrolling!) */}
        <div className="flex-1 min-h-0 overflow-y-auto p-6 space-y-6">
          {/* TAB 1: TODAY & FOCUS */}
          {activeTab === 'today' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Next Move Hero Card */}
              {nextMove ? (
                <div
                  className="p-5 rounded-2xl border border-[var(--border-subtle)] relative overflow-hidden shadow-lg"
                  style={{ backgroundColor: 'var(--bg-secondary)' }}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider"
                        style={{
                          backgroundColor: 'var(--accent)',
                          color: 'var(--accent-contrast, #000)'
                        }}
                      >
                        HIGH IMPACT // NEXT MOVE
                      </span>
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[var(--text-muted)] uppercase">
                        {nextMove.category}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      Est. Effort: {nextMove.estimatedEffort}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">
                    {nextMove.milestoneTitle}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] font-mono mb-3">
                    Goal: {nextMove.goalTitle}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] mb-4 leading-relaxed">
                    {nextMove.reason}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-subtle)]">
                    <button
                      type="button"
                      onClick={() => onExecuteNextMoveAction('do_it', { milestoneId: nextMove.milestoneId })}
                      className="py-1.5 px-3.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Execute & Clear</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onExecuteNextMoveAction('snooze', { milestoneId: nextMove.milestoneId, snoozeMinutes: 60 })}
                      className="py-1.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>Snooze (1h)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onExecuteNextMoveAction('change')}
                      className="py-1.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Alternate Focus</span>
                    </button>
                    {handleAskAI && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          handleAskAI(`Why is "${nextMove.milestoneTitle}" recommended as my next move for ${nextMove.goalTitle}?`);
                        }}
                        className="py-1.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[var(--accent)] text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Ask AI Why</span>
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-center">
                  <Target className="w-8 h-8 text-[var(--accent)] mx-auto mb-2 opacity-80" />
                  <h3 className="text-sm font-bold text-[var(--text-primary)] mb-1">
                    No Active Next Move Pending
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] max-w-md mx-auto mb-4">
                    All queued milestones have been cleared or snoozed. Define new goals or activate directives to maintain forward momentum.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('areas_goals')}
                    className="py-1.5 px-4 rounded-xl border border-[var(--accent)] text-xs font-mono text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast,#000)] transition-all inline-flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Establish Goals</span>
                  </button>
                </div>
              )}

              {/* Today's High-Level Rhythms Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50">
                  <div className="text-[10px] font-mono text-[var(--text-muted)] uppercase mb-1">
                    Goal Completion Rate
                  </div>
                  <div className="text-xl font-bold font-mono text-[var(--text-primary)]">
                    {scoreboard ? Math.round(scoreboard.goalProgress.completionRate * 100) : 0}%
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-1">
                    {scoreboard?.goalProgress.label}
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50">
                  <div className="text-[10px] font-mono text-[var(--text-muted)] uppercase mb-1">
                    Habit Adherence
                  </div>
                  <div className="text-xl font-bold font-mono text-emerald-400">
                    {scoreboard ? Math.round(scoreboard.habitConsistency.consistencyRate * 100) : 0}%
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-1">
                    {scoreboard?.habitConsistency.label}
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50">
                  <div className="text-[10px] font-mono text-[var(--text-muted)] uppercase mb-1">
                    Momentum Cadence
                  </div>
                  <div className="text-xl font-bold font-mono text-[var(--accent)] capitalize">
                    {scoreboard?.momentum.trend || 'Steady'}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-1">
                    {scoreboard?.momentum.label}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: LIFE AREAS & GOALS */}
          {activeTab === 'areas_goals' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h3 className="text-sm font-bold font-mono text-[var(--text-primary)] mb-1 uppercase tracking-wide">
                  Life Areas Distribution
                </h3>
                <p className="text-xs text-[var(--text-muted)] mb-4">
                  Where you invest your operational focus across 12 distinct dimensions.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {lifeAreas.map((area) => (
                    <div
                      key={area.id}
                      className="p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 hover:border-white/20 transition-all flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold font-mono text-[var(--text-primary)]">
                          {area.name}
                        </span>
                        <span
                          className={`text-[9px] font-mono px-2 py-0.5 rounded-full uppercase ${
                            area.status === 'thriving'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : area.status === 'active'
                              ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                              : area.status === 'neglected'
                              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              : 'bg-white/5 text-[var(--text-muted)] border border-white/10'
                          }`}
                        >
                          {area.status}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono text-[var(--text-muted)] flex items-center justify-between mb-2">
                        <span>{area.activeGoals} active goals</span>
                        <span>{area.milestoneCount} milestones</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${Math.max(area.percentageAllocation, 4)}%`,
                            backgroundColor: 'var(--accent)'
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: HABITS & RHYTHMS */}
          {activeTab === 'habits' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-bold font-mono text-[var(--text-primary)] uppercase tracking-wide">
                      Active Habit Protocols
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      Daily and weekly routines building long-term identity stability.
                    </p>
                  </div>
                  <span className="text-xs font-mono text-emerald-400">
                    {scoreboard?.habitConsistency.label}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Habits synchronize directly with your chosen persona traits. Every checkoff contributes XP to your lifetime operative progression.
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: VISION & PRINCIPLES */}
          {activeTab === 'vision' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-4">
                <div>
                  <h3 className="text-sm font-bold font-mono text-[var(--text-primary)] uppercase tracking-wide mb-1">
                    Personal Vision Statement
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mb-3">
                    Define what you want, what matters most, and your long-term direction. Authored exclusively by you.
                  </p>
                  <textarea
                    rows={3}
                    value={visionStatement}
                    onChange={(e) => setVisionStatement(e.target.value)}
                    placeholder="e.g., Build resilient distributed systems, maintain tactical physical conditioning, and mentor the next generation of engineers."
                    className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] font-sans leading-relaxed resize-none"
                  />
                </div>

                <div>
                  <h4 className="text-xs font-bold font-mono text-[var(--text-primary)] uppercase mb-2">
                    Core Principles & Directives
                  </h4>
                  <div className="space-y-2 mb-3">
                    {visionPrinciples.map((principle, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-[var(--text-secondary)]"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-[var(--accent)] font-bold">#{index + 1}</span>
                          <span>{principle}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemovePrinciple(index)}
                          className="text-red-400 hover:text-red-300 text-[10px] cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={newPrinciple}
                      onChange={(e) => setNewPrinciple(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddPrinciple();
                        }
                      }}
                      placeholder="Add principle (e.g., Deep work over shallow distraction)..."
                      className="flex-1 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] font-mono"
                    />
                    <button
                      type="button"
                      onClick={handleAddPrinciple}
                      className="px-3 py-1.5 rounded-xl border border-white/20 hover:border-[var(--accent)] text-xs font-mono text-[var(--text-primary)] transition-all cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
                    <Shield className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>Aligned with {persona.displayName} Archetype</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveVision}
                    disabled={isVisionSaving}
                    className="px-4 py-1.5 rounded-xl font-mono text-xs font-semibold cursor-pointer shadow transition-all"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-contrast, #000)'
                    }}
                  >
                    {isVisionSaving ? 'Saving...' : 'Save Vision'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: MY JOURNEY */}
          {activeTab === 'journey' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h3 className="text-sm font-bold font-mono text-[var(--text-primary)] mb-1 uppercase tracking-wide">
                  My Journey // Chronological Highlights
                </h3>
                <p className="text-xs text-[var(--text-muted)] mb-4">
                  A curated record of meaningful milestones, streaks, and achievements across time horizons.
                </p>

                {journey && journey.timeframes.length > 0 ? (
                  <div className="space-y-5">
                    {journey.timeframes.map((tf) => (
                      <div key={tf.key} className="space-y-2">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-bold">
                          {tf.label}
                        </div>
                        <div className="space-y-2 border-l border-white/10 pl-4 ml-1.5">
                          {tf.items.map((item) => (
                            <div
                              key={item.id}
                              className="p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 hover:border-white/20 transition-all"
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-semibold text-[var(--text-primary)]">
                                  {item.title}
                                </span>
                                {item.badge && (
                                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-white/5 border border-white/10 text-[var(--text-muted)]">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              {item.subtitle && (
                                <p className="text-[11px] text-[var(--text-muted)] font-mono">
                                  {item.subtitle}
                                </p>
                              )}
                              {item.description && (
                                <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                                  {item.description}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-center text-xs text-[var(--text-muted)]">
                    No journey highlights recorded yet. Execute directives or complete milestones to start your chronological chronicle.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 6: SCOREBOARD */}
          {activeTab === 'scoreboard' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h3 className="text-sm font-bold font-mono text-[var(--text-primary)] mb-1 uppercase tracking-wide">
                  Multi-Dimensional Personal Scoreboard
                </h3>
                <p className="text-xs text-[var(--text-muted)] mb-4">
                  Deterministic metrics without synthetic single life scores. Pure operational pacing.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Dimension 1: Goal Progress */}
                  <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                    <div className="text-xs font-mono text-[var(--text-muted)] uppercase mb-1">
                      1. Goal Progress
                    </div>
                    <div className="text-2xl font-bold font-mono text-[var(--text-primary)] mb-1">
                      {scoreboard ? Math.round(scoreboard.goalProgress.completionRate * 100) : 0}%
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mb-2">
                      {scoreboard?.goalProgress.label}
                    </p>
                    <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-cyan-400 transition-all duration-500"
                        style={{ width: `${(scoreboard?.goalProgress.completionRate || 0) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Dimension 2: Habit Consistency */}
                  <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                    <div className="text-xs font-mono text-[var(--text-muted)] uppercase mb-1">
                      2. Habit Consistency
                    </div>
                    <div className="text-2xl font-bold font-mono text-emerald-400 mb-1">
                      {scoreboard ? Math.round(scoreboard.habitConsistency.consistencyRate * 100) : 0}%
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mb-2">
                      {scoreboard?.habitConsistency.label} (Avg Streak: {scoreboard?.habitConsistency.averageStreak}d)
                    </p>
                    <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                        style={{ width: `${(scoreboard?.habitConsistency.consistencyRate || 0) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Dimension 3: Execution Cadence */}
                  <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                    <div className="text-xs font-mono text-[var(--text-muted)] uppercase mb-1">
                      3. Execution Cadence
                    </div>
                    <div className="text-2xl font-bold font-mono text-[var(--accent)] mb-1">
                      {scoreboard?.executionCadence.weeklyMissionsCompleted} Missions
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mb-2">
                      Level {scoreboard?.executionCadence.level} Operative ({scoreboard?.executionCadence.totalXp} XP)
                    </p>
                    <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.min((scoreboard?.executionCadence.weeklyMissionsCompleted || 0) * 10, 100)}%`,
                          backgroundColor: 'var(--accent)'
                        }}
                      />
                    </div>
                  </div>

                  {/* Dimension 4: Life Area Balance */}
                  <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                    <div className="text-xs font-mono text-[var(--text-muted)] uppercase mb-1">
                      4. Focus & Balance
                    </div>
                    <div className="text-2xl font-bold font-mono text-violet-400 capitalize mb-1">
                      {scoreboard?.lifeAreaBalance.balanceRating}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mb-2">
                      {scoreboard?.lifeAreaBalance.label}
                    </p>
                    <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-violet-400 transition-all duration-500"
                        style={{ width: scoreboard?.lifeAreaBalance.balanceRating === 'well-distributed' ? '85%' : '50%' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: REFLECTIONS */}
          {activeTab === 'reflection' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] space-y-4">
                <div>
                  <h3 className="text-sm font-bold font-mono text-[var(--text-primary)] uppercase tracking-wide mb-1">
                    Structured Weekly Reflection
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mb-3">
                    Ground your progress through intentional introspection.
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-mono text-[var(--text-muted)] block mb-1">
                      What went well this week?
                    </label>
                    <input
                      type="text"
                      value={reflectionWins}
                      onChange={(e) => setReflectionWins(e.target.value)}
                      placeholder="e.g. Cleared distributed consensus protocol milestones..."
                      className="w-full px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-[var(--text-muted)] block mb-1">
                      What did you avoid or struggle with?
                    </label>
                    <input
                      type="text"
                      value={reflectionChallenges}
                      onChange={(e) => setReflectionChallenges(e.target.value)}
                      placeholder="e.g. Delayed physical conditioning benchmark due to late meetings..."
                      className="w-full px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-[var(--text-muted)] block mb-1">
                      What is your single highest focus for next week?
                    </label>
                    <input
                      type="text"
                      value={reflectionNextFocus}
                      onChange={(e) => setReflectionNextFocus(e.target.value)}
                      placeholder="e.g. Ship Phase 13 and finalize security audit..."
                      className="w-full px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
                  {onOpenAIWithPrompt && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenAIWithPrompt('Synthesize my recent reflections and suggest adjustments to my goals.');
                      }}
                      className="text-xs font-mono text-[var(--accent)] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>AI Reflection Coach</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleSaveReflection}
                    disabled={isReflectionSaving}
                    className="px-4 py-1.5 rounded-xl font-mono text-xs font-semibold cursor-pointer shadow transition-all ml-auto"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-contrast, #000)'
                    }}
                  >
                    {isReflectionSaving ? 'Saving...' : 'Record Reflection'}
                  </button>
                </div>
              </div>

              {/* Past Reflections Log */}
              {reflections.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold font-mono text-[var(--text-muted)] uppercase tracking-wide">
                    Historical Log
                  </h4>
                  {reflections.map((r) => (
                    <div
                      key={r.id}
                      className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/40 space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold font-mono text-[var(--accent)] uppercase">
                          {r.period}: {r.periodKey}
                        </span>
                        <span className="text-[10px] font-mono text-[var(--text-muted)]">
                          {new Date(r.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      {r.wins.length > 0 && (
                        <p className="text-xs text-[var(--text-secondary)]">
                          <strong className="text-emerald-400 font-mono text-[11px]">Win: </strong>
                          {r.wins[0]}
                        </p>
                      )}
                      {r.nextFocus.length > 0 && (
                        <p className="text-xs text-[var(--text-secondary)]">
                          <strong className="text-cyan-400 font-mono text-[11px]">Next: </strong>
                          {r.nextFocus[0]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
