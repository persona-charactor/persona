import React from 'react';
import { useClock } from '../hooks/useClock';
import type { PersonaDefinition } from '../../../core/types/persona';

interface ClockProps {
  format?: '12h' | '24h';
  showSeconds?: boolean;
  showDate?: boolean;
  persona?: PersonaDefinition;
  className?: string;
}

export const Clock: React.FC<ClockProps> = ({
  format = '24h',
  showSeconds = false,
  showDate = true,
  persona,
  className = ''
}) => {
  const {
    hoursString,
    minutesString,
    secondsString,
    periodString,
    weekdayString,
    formattedDateString
  } = useClock({
    format,
    showSeconds,
    persona
  });

  const accentColor = persona?.theme?.colors?.accent || 'var(--accent, #38bdf8)';

  return (
    <div
      className={`
        relative group select-none rounded-2xl
        p-4 sm:p-5
        bg-stone-950/40 backdrop-blur-2xl
        border border-white/[0.08] hover:border-white/[0.14]
        shadow-[0_12px_36px_-6px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.03)]
        transition-all duration-300 ease-out
        ${className}
      `}
      style={{
        boxShadow: '0 16px 40px -8px rgba(0,0,0,0.5), 0 0 24px -6px rgba(0,0,0,0.4)'
      }}
    >
      {/* Subtle Ambient Accent Glow in Top-Right Corner */}
      <div
        className="absolute top-2.5 right-3 w-1.5 h-1.5 rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-300"
        style={{ backgroundColor: accentColor, boxShadow: `0 0 8px ${accentColor}` }}
        title={`${persona?.displayName || 'Persona'} Synchronized`}
      />

      {/* Primary Visual Focus: Time Display */}
      <div className="flex items-baseline gap-1 tracking-tight">
        <div
          className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.035em] tabular-nums text-white flex items-baseline"
          style={{
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro", "Inter", system-ui, sans-serif',
            textShadow: '0 2px 14px rgba(0, 0, 0, 0.65)'
          }}
        >
          <span>{hoursString}</span>
          <span className="opacity-80 px-0.5">:</span>
          <span>{minutesString}</span>

          {/* Optional Live Running Seconds */}
          {showSeconds && (
            <span className="text-base sm:text-lg lg:text-xl font-light opacity-50 ml-1 tabular-nums">
              :{secondsString}
            </span>
          )}
        </div>

        {/* Secondary: AM/PM Indicator (12-hour format) */}
        {periodString && (
          <span
            className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase ml-2 select-none opacity-85"
            style={{
              color: accentColor,
              textShadow: '0 1px 8px rgba(0,0,0,0.6)'
            }}
          >
            {periodString}
          </span>
        )}
      </div>

      {/* Tertiary: Refined Date Readout */}
      {showDate && (
        <div className="flex items-center gap-1.5 text-xs sm:text-sm font-normal text-white/70 tracking-wide mt-1.5">
          <span className="font-medium text-white/85">{weekdayString}</span>
          <span className="opacity-30">•</span>
          <span>{formattedDateString}</span>
        </div>
      )}
    </div>
  );
};

