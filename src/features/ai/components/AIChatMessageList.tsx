import React from 'react';
import type { AIMessage, ProposedPlan } from '../../../core/types/ai';
import { AIPlanPreviewCard } from './AIPlanPreviewCard';
import { Bot, User, Wrench, Sparkles } from 'lucide-react';

interface AIChatMessageListProps {
  messages: AIMessage[];
  isThinking: boolean;
  onApprovePlan: (plan: ProposedPlan) => Promise<void>;
}

export const AIChatMessageList: React.FC<AIChatMessageListProps> = ({
  messages,
  isThinking,
  onApprovePlan
}) => {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans text-sm">
      {messages.length === 0 && (
        <div className="h-full flex flex-col items-center justify-center text-center p-6 text-muted-foreground space-y-2">
          <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-2">
            <Bot className="w-5 h-5" />
          </div>
          <h4 className="font-semibold text-foreground text-sm">Persona Companion Ready</h4>
          <p className="text-xs max-w-xs leading-relaxed">
            Ask about your daily focus, request a weekly reflection, or ask to decompose a major goal into actionable milestones.
          </p>
        </div>
      )}

      {messages.map((msg) => {
        const isUser = msg.role === 'user';

        return (
          <div
            key={msg.id}
            className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
          >
            {!isUser && (
              <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/25 flex-shrink-0 flex items-center justify-center text-primary">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div className={`max-w-[85%] space-y-2 ${isUser ? 'items-end' : 'items-start'}`}>
              {/* Tool Execution Badges */}
              {msg.toolExecutions && msg.toolExecutions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pb-1">
                  {msg.toolExecutions.map((te, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/5 border border-border/40 text-[10px] text-muted-foreground font-mono"
                    >
                      <Wrench className="w-2.5 h-2.5 text-primary" />
                      <span>{te.tool.replace(/_/g, ' ')}</span>
                    </span>
                  ))}
                </div>
              )}

              {/* Message Bubble */}
              <div
                className={`p-3 rounded-2xl leading-relaxed whitespace-pre-wrap break-words ${
                  isUser
                    ? 'bg-primary text-primary-foreground rounded-br-none shadow-md shadow-primary/15'
                    : 'bg-card/80 border border-border/50 text-foreground rounded-bl-none shadow-sm backdrop-blur-sm'
                }`}
              >
                {msg.content}
              </div>

              {/* Actionable Plan Preview Card */}
              {msg.proposedPlan && (
                <AIPlanPreviewCard
                  plan={msg.proposedPlan}
                  onApprove={onApprovePlan}
                />
              )}
            </div>

            {isUser && (
              <div className="w-7 h-7 rounded-lg bg-white/10 border border-white/15 flex-shrink-0 flex items-center justify-center text-foreground">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        );
      })}

      {isThinking && (
        <div className="flex gap-3 justify-start items-center">
          <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/25 flex-shrink-0 flex items-center justify-center text-primary">
            <Bot className="w-4 h-4 animate-spin" />
          </div>
          <div className="p-3 rounded-2xl bg-card/60 border border-border/40 text-muted-foreground text-xs flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span>Consulting Persona directives & analytics...</span>
          </div>
        </div>
      )}
    </div>
  );
};
