import React from 'react';
import { CloudOff } from 'lucide-react';
import { useClock } from '../hooks/useClock';
import type { PersonaDefinition } from '../../../core/types/persona';

interface TimeWeatherPanelProps {
  persona: PersonaDefinition;
  format?: '12h' | '24h';
  showSeconds?: boolean;
}

export const TimeWeatherPanel: React.FC<TimeWeatherPanelProps> = ({
  persona,
  format = '24h',
  showSeconds = false
}) => {
  const { timeString, periodString, dateString } = useClock({ format, showSeconds, persona });

  return (
    <div
      className="rounded-xl border border-[var(--border-subtle)] px-4 py-3 space-y-2"
      style={{ backgroundColor: 'var(--bg-secondary)', backdropFilter: 'blur(20px)' }}
    >
      {/* Time display */}
      <div className="flex items-baseline gap-2">
        <span
          className="text-4xl font-light tracking-tight tabular-nums text-[var(--text-primary)]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {timeString}
        </span>
        {periodString && (
          <span className="text-sm font-mono text-[var(--accent)] uppercase">
            {periodString}
          </span>
        )}
      </div>

      {/* Date */}
      <p
        className="text-[12px] text-[var(--text-secondary)] font-mono tracking-wide"
      >
        {dateString}
      </p>

      {/* Weather — placeholder until live integration */}
      <div
        className="flex items-center gap-2 pt-1 border-t border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-muted)]"
      >
        <CloudOff className="w-3.5 h-3.5 flex-shrink-0" />
        <span>Weather unavailable</span>
      </div>
    </div>
  );
};
