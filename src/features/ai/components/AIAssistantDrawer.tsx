import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Bot, Sparkles, Terminal } from 'lucide-react';
import { AIChatMessageList } from './AIChatMessageList';
import { AIVoiceButton } from './AIVoiceButton';
import { ClientAIService } from '../../../core/ai/clientAIService';
import { SpeechService } from '../../../core/voice/speechService';
import type { AIMessage, ProposedPlan } from '../../../core/types/ai';
import type { IStorageService } from '../../../core/types/storage';
import type { ApiClient } from '../../../core/api/apiClient';

interface AIAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  storageService: IStorageService;
  apiClient?: ApiClient;
  activePersonaId: string;
  initialQuery?: string;
}

export const AIAssistantDrawer: React.FC<AIAssistantDrawerProps> = ({
  isOpen,
  onClose,
  storageService,
  apiClient,
  activePersonaId,
  initialQuery
}) => {
  const [aiService] = useState(() => new ClientAIService(storageService, apiClient));
  const [speechService] = useState(() => new SpeechService());

  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialQuery) {
        setInputValue(initialQuery);
      }
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, initialQuery]);

  const handleSend = async (userPrompt?: string) => {
    const textToSend = (userPrompt || inputValue).trim();
    if (!textToSend || isThinking) return;

    const userMessage: AIMessage = {
      id: `msg_u_${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsThinking(true);

    try {
      const response = await aiService.sendMessage(textToSend, messages);
      setMessages((prev) => [...prev, response]);

      // Speak response if voice synthesis supported
      speechService.speak(response.content, activePersonaId);
    } catch (err) {
      const errorMsg: AIMessage = {
        id: `msg_err_${Date.now()}`,
        role: 'assistant',
        content: `Error: ${err instanceof Error ? err.message : 'Unable to consult companion intelligence.'}`,
        timestamp: new Date().toISOString()
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleApprovePlan = async (plan: ProposedPlan) => {
    await aiService.applyProposedPlan(plan);
    setMessages((prev) => [
      ...prev,
      {
        id: `msg_ack_${Date.now()}`,
        role: 'assistant',
        content: `✓ Strategic Plan "${plan.title}" has been successfully initialized into your active directives board and daily habits.`,
        timestamp: new Date().toISOString()
      }
    ]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm transition-opacity duration-200">
      <div className="w-full max-w-lg h-full bg-background border-l border-border/60 shadow-2xl flex flex-col font-sans">
        {/* Header */}
        <div className="p-4 border-b border-border/40 flex items-center justify-between bg-card/40 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold tracking-tight">Persona Intelligence</h3>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/20 text-primary font-mono uppercase">
                  Companion
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">Identity-aligned reasoning & directives</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 active:scale-95 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2 border-b border-border/30 bg-muted/20 flex gap-1.5 overflow-x-auto text-xs no-scrollbar">
          <button
            onClick={() => handleSend('What should I focus on today?')}
            disabled={isThinking}
            className="flex-shrink-0 px-2.5 py-1 rounded-full bg-card border border-border/50 hover:border-primary/40 text-muted-foreground hover:text-foreground transition flex items-center gap-1 text-[11px]"
          >
            <Sparkles className="w-3 h-3 text-primary" />
            <span>Today's Focus</span>
          </button>
          <button
            onClick={() => handleSend('Reflect on my week')}
            disabled={isThinking}
            className="flex-shrink-0 px-2.5 py-1 rounded-full bg-card border border-border/50 hover:border-primary/40 text-muted-foreground hover:text-foreground transition flex items-center gap-1 text-[11px]"
          >
            <Terminal className="w-3 h-3 text-primary" />
            <span>Weekly Reflection</span>
          </button>
          <button
            onClick={() => handleSend('Plan to learn Docker')}
            disabled={isThinking}
            className="flex-shrink-0 px-2.5 py-1 rounded-full bg-card border border-border/50 hover:border-primary/40 text-muted-foreground hover:text-foreground transition flex items-center gap-1 text-[11px]"
          >
            <Bot className="w-3 h-3 text-primary" />
            <span>Decompose Docker Plan</span>
          </button>
        </div>

        {/* Message Stream */}
        <AIChatMessageList
          messages={messages}
          isThinking={isThinking}
          onApprovePlan={handleApprovePlan}
        />

        {/* Input Bar */}
        <div className="p-3 border-t border-border/40 bg-card/60 backdrop-blur-md">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <AIVoiceButton
              onTranscription={(transcript) => handleSend(transcript)}
              personaId={activePersonaId}
            />

            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask Persona or issue directive..."
              disabled={isThinking}
              className="flex-1 px-3 py-2 text-xs rounded-xl bg-muted/40 border border-border/50 focus:outline-none focus:ring-1 focus:ring-primary text-foreground placeholder:text-muted-foreground/60 transition"
            />

            <button
              type="submit"
              disabled={!inputValue.trim() || isThinking}
              className="p-2 rounded-xl bg-primary text-primary-foreground disabled:opacity-40 hover:opacity-90 active:scale-95 transition flex items-center justify-center shadow-md shadow-primary/20"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
