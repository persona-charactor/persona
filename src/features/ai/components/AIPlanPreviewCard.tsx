import React, { useState } from 'react';
import type { ProposedPlan } from '../../../core/types/ai';
import { CheckCircle2, Target, Calendar, Sparkles, PlusCircle } from 'lucide-react';

interface AIPlanPreviewCardProps {
  plan: ProposedPlan;
  onApprove: (plan: ProposedPlan) => Promise<void>;
  onReject?: () => void;
}

export const AIPlanPreviewCard: React.FC<AIPlanPreviewCardProps> = ({
  plan,
  onApprove,
  onReject
}) => {
  const [isApplying, setIsApplying] = useState(false);
  const [isApplied, setIsApplied] = useState(plan.status === 'accepted');

  const handleApprove = async () => {
    setIsApplying(true);
    try {
      await onApprove(plan);
      setIsApplied(true);
    } finally {
      setIsApplying(false);
    }
  };

  return (
    <div className="mt-3 p-4 rounded-xl border border-primary/25 bg-black/40 backdrop-blur-md text-foreground shadow-lg space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-xs uppercase tracking-wider font-semibold text-primary">Proposed Strategic Plan</span>
        </div>
        {isApplied ? (
          <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-mono">
            <CheckCircle2 className="w-3 h-3" /> Initialized
          </span>
        ) : (
          <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary font-mono">
            Pending Confirmation
          </span>
        )}
      </div>

      <div>
        <h4 className="text-base font-semibold tracking-tight">{plan.title}</h4>
        {plan.description && (
          <p className="text-xs text-muted-foreground mt-0.5">{plan.description}</p>
        )}
      </div>

      {plan.milestones && plan.milestones.length > 0 && (
        <div className="space-y-1">
          <span className="text-xs text-muted-foreground uppercase font-mono flex items-center gap-1">
            <Target className="w-3 h-3 text-primary" /> Milestones ({plan.milestones.length})
          </span>
          <div className="space-y-1 pl-1">
            {plan.milestones.map((m, idx) => (
              <div key={idx} className="text-xs flex items-center gap-2 py-0.5 text-foreground/90">
                <span className="w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center font-mono text-[10px]">
                  {idx + 1}
                </span>
                <span>{m.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {plan.habits && plan.habits.length > 0 && (
        <div className="space-y-1">
          <span className="text-xs text-muted-foreground uppercase font-mono flex items-center gap-1">
            <Calendar className="w-3 h-3 text-primary" /> Daily Habits ({plan.habits.length})
          </span>
          <div className="space-y-1 pl-1">
            {plan.habits.map((h, idx) => (
              <div key={idx} className="text-xs flex items-center gap-2 py-0.5 text-foreground/90">
                <span className="text-primary font-mono">•</span>
                <span>{h.title}</span>
                <span className="text-[10px] text-muted-foreground font-mono">({h.frequency})</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {!isApplied && (
        <div className="pt-2 flex items-center gap-2">
          <button
            onClick={handleApprove}
            disabled={isApplying}
            className="flex-1 py-1.5 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 active:scale-[0.98] transition flex items-center justify-center gap-1.5 shadow-md shadow-primary/20"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            {isApplying ? 'Applying Plan...' : 'Approve & Create Plan'}
          </button>
          {onReject && (
            <button
              onClick={onReject}
              disabled={isApplying}
              className="py-1.5 px-3 rounded-lg border border-border/50 text-xs text-muted-foreground hover:text-foreground hover:bg-white/5 active:scale-[0.98] transition"
            >
              Dismiss
            </button>
          )}
        </div>
      )}
    </div>
  );
};
