import React from 'react';
import { useClock } from '../hooks/useClock';
import type { PersonaDefinition } from '../../../core/types/persona';

interface ClockProps {
  format?: '12h' | '24h';
  showSeconds?: boolean;
  persona?: PersonaDefinition;
}

export const Clock: React.FC<ClockProps> = ({
  format = '24h',
  showSeconds = false,
  persona
}) => {
  const { timeString, periodString, dateString } = useClock({
    format,
    showSeconds,
    persona
  });

  return (
    <div className="flex flex-col items-center justify-center text-center space-y-1 select-none">
      {/* Time Display */}
      <div className="flex items-baseline justify-center tracking-tight">
        <h2
          className="text-6xl sm:text-7xl md:text-8xl font-extralight tracking-[-0.04em] text-[var(--text-primary)] transition-all duration-300"
          style={{
            fontFamily: 'var(--font-heading, -apple-system, BlinkMacSystemFont, sans-serif)',
            textShadow: '0 4px 24px rgba(0, 0, 0, 0.4)'
          }}
        >
          {timeString}
        </h2>

        {periodString && (
          <span className="ml-2 text-xs md:text-sm font-mono tracking-wider text-[var(--text-secondary)] uppercase">
            {periodString}
          </span>
        )}
      </div>

      {/* Date Readout */}
      <p className="text-xs md:text-sm font-light text-[var(--text-secondary)] tracking-wide">
        {dateString}
      </p>
    </div>
  );
};
