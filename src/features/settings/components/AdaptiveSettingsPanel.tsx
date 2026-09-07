import React, { useState } from 'react';
import { Sparkles, Brain, CheckCircle, Flame, ShieldAlert, Trash2, Sliders, Activity, Info } from 'lucide-react';
import { usePreferences } from '../hooks/usePreferences';
import { SettingToggleRow } from './SettingToggleRow';
import { SegmentedControl } from './SegmentedControl';
import { getApiClient } from '../../../core/api/apiClient';

export const AdaptiveSettingsPanel: React.FC = () => {
  const { preferences, updateAdaptive } = usePreferences();
  const adaptive = preferences.adaptive;

  const [purgeStatus, setPurgeStatus] = useState<string | null>(null);
  const [isPurging, setIsPurging] = useState(false);
  const [confirmPurge, setConfirmPurge] = useState(false);

  const handlePurge = async () => {
    if (!confirmPurge) {
      setConfirmPurge(true);
      return;
    }

    setIsPurging(true);
    setPurgeStatus(null);
    try {
      const client = getApiClient();
      await client.purgeActivity('PURGE_ALL_ACTIVITY');
      setPurgeStatus('Activity history successfully cleared.');
      setConfirmPurge(false);
    } catch (err: any) {
      setPurgeStatus(err?.message || 'Failed to clear activity data.');
    } finally {
      setIsPurging(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="p-4 rounded-2xl bg-white/[0.02] border border-[var(--border-subtle)] space-y-2">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-[var(--accent)]/15 text-[var(--accent)]">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              Adaptive Intelligence & Growth Engine
            </h4>
            <p className="text-[11px] text-[var(--text-muted)]">
              Identity-aligned recommendations based on deterministic execution patterns.
            </p>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-2 text-[11px] text-[var(--text-muted)]">
          <Info className="w-3.5 h-3.5 text-[var(--accent)] shrink-0 mt-0.5" />
          <span>
            <strong>Precedence Guarantee:</strong> Your explicit settings always override inferred habits. Nothing is modified without your confirmation.
          </span>
        </div>
      </div>

      {/* Master Toggle */}
      <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-[var(--border-subtle)]">
        <SettingToggleRow
          title="Adaptive Growth Engine"
          description="Enable intelligent feedback loops, workload pacing, and progression insights."
          icon={<Brain className="w-4 h-4" />}
          checked={adaptive.enabled}
          onChange={(checked) => updateAdaptive({ enabled: checked })}
        />
      </div>

      {/* Sub Settings (Disabled if master is off) */}
      <div className={`space-y-3 transition-opacity ${adaptive.enabled ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
        <h5 className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] px-1">
          Behavior & Pacing Controls
        </h5>

        <div className="p-2 rounded-2xl bg-white/[0.02] border border-[var(--border-subtle)] divide-y divide-white/5">
          <SettingToggleRow
            title="Adaptive Recommendations"
            description="Surface actionable directives when high momentum or overcommitment is detected."
            icon={<CheckCircle className="w-4 h-4" />}
            checked={adaptive.recommendationsEnabled}
            onChange={(checked) => updateAdaptive({ recommendationsEnabled: checked })}
          />

          <SettingToggleRow
            title="Personalized Daily Directives"
            description="Dynamically scale daily mission recommendations to prevent fatigue."
            icon={<Sliders className="w-4 h-4" />}
            checked={adaptive.personalizedMissions}
            onChange={(checked) => updateAdaptive({ personalizedMissions: checked })}
          />

          <SettingToggleRow
            title="Habit Stabilization"
            description="Identify drop-offs (e.g. weekend slumps) and propose sustainable adjustments."
            icon={<Flame className="w-4 h-4" />}
            checked={adaptive.personalizedHabits}
            onChange={(checked) => updateAdaptive({ personalizedHabits: checked })}
          />

          <SettingToggleRow
            title="Explainable AI Insights"
            description="Provide structured Fact, Inference, and Suggestion logs with supporting evidence."
            icon={<Activity className="w-4 h-4" />}
            checked={adaptive.aiInsights}
            onChange={(checked) => updateAdaptive({ aiInsights: checked })}
          />

          <SettingToggleRow
            title="Pattern & Rhythm Analytics"
            description="Compute completion consistency across days of the week."
            icon={<Sparkles className="w-4 h-4" />}
            checked={adaptive.patternAnalysis}
            onChange={(checked) => updateAdaptive({ patternAnalysis: checked })}
          />
        </div>

        {/* Frequency */}
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-[var(--border-subtle)] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--text-primary)]">Recommendation Pacing</span>
            <span className="text-[11px] font-mono text-[var(--accent)] uppercase">{adaptive.recommendationFrequency}</span>
          </div>
          <SegmentedControl
            value={adaptive.recommendationFrequency}
            options={[
              { id: 'low', label: 'Restrained (1 max)' },
              { id: 'medium', label: 'Balanced (3 max)' },
              { id: 'high', label: 'Proactive (5 max)' }
            ]}
            onChange={(val) => updateAdaptive({ recommendationFrequency: val as 'low' | 'medium' | 'high' })}
          />
        </div>
      </div>

      {/* Privacy & Data Sovereignty */}
      <div className="p-4 rounded-2xl bg-red-500/5 border border-red-500/10 space-y-3">
        <div className="flex items-center gap-2 text-red-400">
          <ShieldAlert className="w-4 h-4" />
          <h5 className="text-xs font-semibold">Privacy & Activity History</h5>
        </div>
        <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
          Activity telemetry is used purely for local deterministic calculations. You can purge your logged event history at any time without resetting your character level or goals.
        </p>

        {purgeStatus && (
          <div className="p-2.5 rounded-xl bg-white/5 text-[11px] text-[var(--text-secondary)] font-mono">
            {purgeStatus}
          </div>
        )}

        <div className="flex items-center gap-3 pt-1">
          <button
            type="button"
            disabled={isPurging}
            onClick={handlePurge}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
              confirmPurge
                ? 'bg-red-600 hover:bg-red-500 text-white'
                : 'bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20'
            }`}
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{isPurging ? 'Purging...' : confirmPurge ? 'Confirm Purge All History' : 'Purge Activity Log'}</span>
          </button>
          {confirmPurge && (
            <button
              type="button"
              onClick={() => setConfirmPurge(false)}
              className="text-xs text-[var(--text-muted)] hover:text-white transition-colors cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
