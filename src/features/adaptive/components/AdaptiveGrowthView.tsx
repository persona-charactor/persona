import React, { useState, useEffect, useCallback } from 'react';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  XCircle,
  EyeOff,
  AlertTriangle,
  RefreshCw,
  HelpCircle,
  Calendar,
  Check
} from 'lucide-react';
import { getApiClient } from '../../../core/api/apiClient';
import { usePreferences } from '../../settings/hooks/usePreferences';
import type {
  NextMove,
  DailyPlan,
  Recommendation,
  Insight,
  AnalyticsReport
} from '../../../core/types/adaptive';

export const AdaptiveGrowthView: React.FC = () => {
  const { preferences } = usePreferences();
  const adaptiveConfig = preferences.adaptive;

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [nextMove, setNextMove] = useState<NextMove | null>(null);
  const [dailyPlan, setDailyPlan] = useState<DailyPlan | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [insights, setInsights] = useState<Insight[]>([]);
  const [report, setReport] = useState<AnalyticsReport | null>(null);
  const [activeTab, setActiveTab] = useState<'today' | 'insights' | 'patterns'>('today');
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  // Daily plan editing
  const [topPriorityText, setTopPriorityText] = useState('');
  const [isSavingPlan, setIsSavingPlan] = useState(false);

  const loadAdaptiveData = useCallback(async () => {
    try {
      const client = getApiClient();
      const [nmRes, planRes, recRes, insRes, repRes] = await Promise.allSettled([
        client.getNextMove(),
        client.getDailyPlan(),
        client.getRecommendations(),
        client.getInsights(),
        client.getAnalyticsReport(7)
      ]);

      if (nmRes.status === 'fulfilled') setNextMove(nmRes.value.nextMove);
      if (planRes.status === 'fulfilled') {
        setDailyPlan(planRes.value.plan);
        if (planRes.value.plan?.topPriorityTitle) {
          setTopPriorityText(planRes.value.plan.topPriorityTitle);
        }
      }
      if (recRes.status === 'fulfilled') {
        setRecommendations(recRes.value.recommendations.filter((r) => r.status === 'PENDING'));
      }
      if (insRes.status === 'fulfilled') {
        setInsights(insRes.value.insights.filter((i) => !i.dismissed));
      }
      if (repRes.status === 'fulfilled') setReport(repRes.value.report);
    } catch (err) {
      console.error('Failed loading adaptive data:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadAdaptiveData();
  }, [loadAdaptiveData]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadAdaptiveData();
  };

  const handleAcceptRec = async (id: string) => {
    try {
      const client = getApiClient();
      await client.acceptRecommendation(id);
      setRecommendations((prev) => prev.filter((r) => r.id !== id));
      setActionFeedback('Recommendation accepted & applied.');
      setTimeout(() => setActionFeedback(null), 3000);
    } catch (err: any) {
      setActionFeedback(err?.message || 'Failed to apply recommendation');
    }
  };

  const handleRejectRec = async (id: string) => {
    try {
      const client = getApiClient();
      await client.rejectRecommendation(id);
      setRecommendations((prev) => prev.filter((r) => r.id !== id));
      setActionFeedback('Recommendation rejected.');
      setTimeout(() => setActionFeedback(null), 3000);
    } catch (err: any) {
      setActionFeedback(err?.message || 'Failed to reject');
    }
  };

  const handleDismissRec = async (id: string) => {
    try {
      const client = getApiClient();
      await client.dismissRecommendation(id);
      setRecommendations((prev) => prev.filter((r) => r.id !== id));
    } catch (err: any) {
      console.error(err);
    }
  };

  const handleDismissInsight = async (id: string) => {
    try {
      const client = getApiClient();
      await client.dismissInsight(id);
      setInsights((prev) => prev.filter((i) => i.id !== id));
    } catch (err: any) {
      console.error(err);
    }
  };

  const handleSaveTopPriority = async () => {
    if (!topPriorityText.trim()) return;
    setIsSavingPlan(true);
    try {
      const client = getApiClient();
      const res = await client.saveDailyPlan({
        topPriorityTitle: topPriorityText.trim(),
        status: dailyPlan?.status || 'active'
      });
      setDailyPlan(res.plan);
      setActionFeedback('Top priority locked in.');
      setTimeout(() => setActionFeedback(null), 3000);
    } catch (err: any) {
      setActionFeedback(err?.message || 'Failed to update plan');
    } finally {
      setIsSavingPlan(false);
    }
  };

  if (!adaptiveConfig.enabled) {
    return (
      <div className="py-8 px-4 text-center space-y-2 font-mono">
        <Sparkles className="w-6 h-6 mx-auto text-[var(--text-muted)] opacity-60" />
        <p className="text-xs text-[var(--text-secondary)] font-medium">Adaptive Growth is Inactive</p>
        <p className="text-[11px] text-[var(--text-muted)] max-w-xs mx-auto">
          Enable the Adaptive Growth Engine in Settings to unlock Next Move, Workload Pacing, and Growth Insights.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="py-8 text-center text-[12px] font-mono text-[var(--text-muted)]">
        Computing growth patterns...
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Subnavigation: Today / Insights / Patterns */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2 px-1">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('today')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all cursor-pointer ${
              activeTab === 'today'
                ? 'bg-white/10 text-[var(--accent)] font-semibold'
                : 'text-[var(--text-muted)] hover:text-white'
            }`}
          >
            Today's Focus
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('insights')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all cursor-pointer flex items-center gap-1 ${
              activeTab === 'insights'
                ? 'bg-white/10 text-[var(--accent)] font-semibold'
                : 'text-[var(--text-muted)] hover:text-white'
            }`}
          >
            <span>Insights</span>
            {insights.length > 0 && (
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('patterns')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all cursor-pointer ${
              activeTab === 'patterns'
                ? 'bg-white/10 text-[var(--accent)] font-semibold'
                : 'text-[var(--text-muted)] hover:text-white'
            }`}
          >
            Rhythm
          </button>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          title="Refresh Analysis"
          disabled={refreshing}
          className="p-1 rounded text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-3 h-3 ${refreshing ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {actionFeedback && (
        <div className="p-2 rounded-xl bg-[var(--accent)]/15 border border-[var(--accent)]/30 text-[11px] font-mono text-[var(--accent)] animate-in fade-in">
          {actionFeedback}
        </div>
      )}

      {/* TAB 1: TODAY'S FOCUS (Next Move + Daily Plan + Active Recommendations) */}
      {activeTab === 'today' && (
        <div className="space-y-3.5">
          {/* Next Move Card */}
          {nextMove ? (
            <div className="p-3 rounded-xl bg-white/[0.03] border border-[var(--border-subtle)] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-wider uppercase text-[var(--accent)] flex items-center gap-1">
                  <ArrowRight className="w-3 h-3" /> Next Move
                </span>
                <span className="text-[10px] font-mono text-[var(--text-muted)]">
                  {nextMove.estimatedEffort}
                </span>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[var(--text-primary)]">
                  {nextMove.milestoneTitle}
                </h4>
                <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                  Goal: <span className="text-[var(--text-secondary)]">{nextMove.goalTitle}</span>
                </p>
              </div>
              <p className="text-[10px] text-[var(--text-muted)] italic">
                "{nextMove.reason}"
              </p>
            </div>
          ) : (
            <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 text-[11px] font-mono text-[var(--text-muted)]">
              No active goals with pending milestones. Create a goal to unlock Next Move sequencing.
            </div>
          )}

          {/* Daily Top Priority */}
          <div className="p-3 rounded-xl bg-white/[0.02] border border-[var(--border-subtle)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-wider uppercase text-[var(--text-muted)] flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[var(--accent)]" /> Top Priority Today
              </span>
              {dailyPlan?.status && (
                <span className="text-[10px] font-mono text-[var(--accent)] uppercase">
                  {dailyPlan.status}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={topPriorityText}
                onChange={(e) => setTopPriorityText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSaveTopPriority()}
                placeholder="Lock in 1 non-negotiable objective..."
                className="flex-1 bg-white/[0.03] border border-white/10 rounded-lg px-2.5 py-1 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent)]"
              />
              <button
                type="button"
                onClick={handleSaveTopPriority}
                disabled={isSavingPlan}
                className="p-1.5 rounded-lg bg-[var(--accent)] text-black font-semibold hover:brightness-110 transition-all cursor-pointer"
                title="Lock Priority"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Recommendations Stream */}
          {recommendations.length > 0 && (
            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-wider uppercase text-[var(--text-muted)] px-1 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[var(--accent)]" /> Directives & Pacing
              </span>

              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="p-2.5 rounded-xl bg-white/[0.02] border border-[var(--border-subtle)] space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="text-xs font-semibold text-[var(--text-primary)]">
                      {rec.title}
                    </h5>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-[var(--text-muted)] uppercase">
                      {rec.confidence}
                    </span>
                  </div>

                  <p className="text-[11px] text-[var(--text-secondary)]">
                    {rec.suggestedAction.action || rec.reason}
                  </p>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] font-mono text-[var(--text-muted)] flex items-center gap-1">
                      <HelpCircle className="w-3 h-3 text-[var(--accent)]" /> {rec.reason}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleAcceptRec(rec.id)}
                        className="px-2 py-0.5 rounded bg-[var(--accent)]/20 hover:bg-[var(--accent)]/30 text-[var(--accent)] text-[10px] font-mono flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Accept</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleRejectRec(rec.id)}
                        className="px-2 py-0.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 text-[10px] font-mono flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <XCircle className="w-3 h-3" />
                        <span>Reject</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDismissRec(rec.id)}
                        className="p-1 text-[var(--text-muted)] hover:text-white transition-colors cursor-pointer"
                        title="Dismiss"
                      >
                        <EyeOff className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: EXPLAINABLE INSIGHTS */}
      {activeTab === 'insights' && (
        <div className="space-y-2.5">
          {insights.length === 0 ? (
            <div className="py-6 text-center font-mono text-[11px] text-[var(--text-muted)]">
              No active signals or anomalies detected. Your rhythm is well-balanced.
            </div>
          ) : (
            insights.map((ins) => (
              <div
                key={ins.id}
                className="p-3 rounded-xl bg-white/[0.02] border border-[var(--border-subtle)] space-y-2 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-white/10 uppercase text-[var(--accent)]">
                      {ins.category}
                    </span>
                    <h5 className="font-semibold text-[var(--text-primary)]">{ins.title}</h5>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDismissInsight(ins.id)}
                    title="Dismiss insight"
                    className="text-[var(--text-muted)] hover:text-white transition-colors cursor-pointer"
                  >
                    <EyeOff className="w-3 h-3" />
                  </button>
                </div>

                {/* Strictly Distinct Fact / Inference / Suggestion */}
                <div className="space-y-1 text-[11px] font-sans">
                  <p className="text-[var(--text-secondary)]">
                    <strong className="font-mono text-[10px] uppercase text-[var(--accent)]">Fact: </strong>
                    {ins.fact}
                  </p>
                  <p className="text-[var(--text-muted)]">
                    <strong className="font-mono text-[10px] uppercase text-sky-400">Inference: </strong>
                    {ins.inference}
                  </p>
                  <p className="text-[var(--text-primary)]">
                    <strong className="font-mono text-[10px] uppercase text-emerald-400">Suggestion: </strong>
                    {ins.suggestion}
                  </p>
                </div>

                <div className="pt-1 text-[9px] font-mono text-[var(--text-muted)] border-t border-white/5">
                  Basis: {ins.explanation}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 3: YOUR PATTERNS & RHYTHM */}
      {activeTab === 'patterns' && report && (
        <div className="space-y-3 font-mono text-xs">
          {/* Workload Warning if Overcommitted */}
          {report.workload.overcommitmentRisk && (
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="text-[11px]">
                Overcommitment detected. Recent completion dropped below 50%. Recommended daily cap: {report.workload.recommendedDailyLimit} directives.
              </p>
            </div>
          )}

          {/* Mission Execution Rate */}
          <div className="p-3 rounded-xl bg-white/[0.02] border border-[var(--border-subtle)] space-y-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[var(--text-muted)]">7-Day Completion Rate</span>
              <span className="font-semibold text-[var(--accent)]">
                {Math.round(report.missions.completionRate * 100)}% ({report.missions.completed}/{report.missions.total})
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.round(report.missions.completionRate * 100)}%`,
                  backgroundColor: 'var(--accent)'
                }}
              />
            </div>
          </div>

          {/* Weekday vs Weekend Rhythm */}
          <div className="p-3 rounded-xl bg-white/[0.02] border border-[var(--border-subtle)] space-y-2">
            <span className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              Habit Rhythm Adherence
            </span>
            <div className="grid grid-cols-2 gap-2 text-center text-[11px]">
              <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5">
                <span className="text-[10px] text-[var(--text-muted)] block">Weekday</span>
                <span className="font-semibold text-[var(--text-primary)]">
                  {Math.round(report.habits.weekdayRate * 100)}%
                </span>
              </div>
              <div className="p-2 rounded-lg bg-white/[0.02] border border-white/5">
                <span className="text-[10px] text-[var(--text-muted)] block">Weekend</span>
                <span className="font-semibold text-[var(--text-primary)]">
                  {Math.round(report.habits.weekendRate * 100)}%
                </span>
              </div>
            </div>
          </div>

          {/* Goal Momentum */}
          <div className="p-3 rounded-xl bg-white/[0.02] border border-[var(--border-subtle)] space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-muted)]">Active Goals</span>
              <span className="font-semibold text-[var(--text-primary)]">{report.goals.activeGoals}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-muted)]">Milestones Hit (7d)</span>
              <span className="font-semibold text-[var(--accent)]">{report.goals.milestonesCompleted}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-muted)]">Momentum Index</span>
              <span className="font-semibold text-emerald-400">{report.goals.momentum}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
