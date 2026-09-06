import React, { useState } from 'react';
import { Quote, RefreshCw } from 'lucide-react';
import { usePersona } from '../../persona/context/PersonaContext';

export const PersonaPrincipleCard: React.FC = () => {
  const { currentPersona } = usePersona();
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<'principle' | 'quote'>('principle');
  const [isRotating, setIsRotating] = useState(false);

  const { principles, quotes } = currentPersona;

  const currentPrinciple = principles[index % principles.length] || {
    id: 'default-p',
    statement: 'Master the internal. Dismiss the external.',
    category: 'discipline'
  };

  const currentQuote = quotes[index % quotes.length] || {
    id: 'default-q',
    quote: 'Action defines the character.',
    authorOrSource: currentPersona.name
  };

  const handleNext = () => {
    setIsRotating(true);
    setIndex((prev) => prev + 1);
    setTimeout(() => setIsRotating(false), 300);
  };

  return (
    <div className="w-full max-w-xl mx-auto select-none text-center">
      <div
        className="glass-panel p-5 md:p-6 relative rounded-2xl border border-[var(--border-subtle)] transition-all duration-300 shadow-sm space-y-3"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          backdropFilter: 'blur(24px)'
        }}
      >
        {/* Header telemetry and cycle button */}
        <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] border-b border-[var(--border-subtle)] pb-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('principle')}
              className={`transition-colors cursor-pointer uppercase tracking-wider ${
                mode === 'principle'
                  ? 'text-[var(--accent)] font-semibold'
                  : 'hover:text-[var(--text-secondary)]'
              }`}
            >
              Principle
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setMode('quote')}
              className={`transition-colors cursor-pointer uppercase tracking-wider ${
                mode === 'quote'
                  ? 'text-[var(--accent)] font-semibold'
                  : 'hover:text-[var(--text-secondary)]'
              }`}
            >
              Quote
            </button>
          </div>

          <button
            type="button"
            onClick={handleNext}
            title="Cycle next insight"
            className="flex items-center gap-1 hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3 h-3 ${isRotating ? 'animate-spin' : ''}`} />
            <span>Cycle</span>
          </button>
        </div>

        {/* Content Statement */}
        <div className="py-1">
          {mode === 'principle' ? (
            <div className="space-y-1.5">
              <p
                className="text-base md:text-lg font-normal tracking-tight text-[var(--text-primary)] leading-relaxed"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                "{currentPrinciple.statement}"
              </p>
              {currentPrinciple.context && (
                <p className="text-xs text-[var(--text-secondary)] font-light">
                  {currentPrinciple.context}
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-1.5">
              <p
                className="text-base md:text-lg font-light italic tracking-tight text-[var(--text-primary)] leading-relaxed"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                "{currentQuote.quote}"
              </p>
              <p className="text-xs font-mono text-[var(--text-secondary)] flex items-center justify-center gap-1">
                <Quote className="w-2.5 h-2.5 text-[var(--accent)]" /> {currentQuote.authorOrSource}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
