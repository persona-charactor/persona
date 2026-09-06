import { useState, useEffect } from 'react';
import type { PersonaDefinition } from '../../../core/types/persona';

export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

export function getTimeOfDay(hour: number): TimeOfDay {
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 21) return 'evening';
  return 'night';
}

export interface UseClockOptions {
  format?: '12h' | '24h';
  showSeconds?: boolean;
  persona?: PersonaDefinition;
}

export interface ClockState {
  timeString: string;
  periodString: string;
  dateString: string;
  timeOfDay: TimeOfDay;
  greetingText: string;
}

export function useClock({
  format = '24h',
  showSeconds = false,
  persona
}: UseClockOptions = {}): ClockState {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    // 1-second interval
    const intervalId = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const hours24 = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const timeOfDay = getTimeOfDay(hours24);

  let hours = hours24;
  let periodString = '';

  if (format === '12h') {
    periodString = hours24 >= 12 ? 'PM' : 'AM';
    hours = hours24 % 12 || 12;
  }

  const pad = (n: number) => String(n).padStart(2, '0');
  const minutesStr = pad(minutes);
  const secondsStr = showSeconds ? `:${pad(seconds)}` : '';

  const timeString = `${format === '12h' ? hours : pad(hours)}:${minutesStr}${secondsStr}`;

  const dateString = now.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });

  // Determine greeting
  let greetingText = `Good ${timeOfDay}`;
  if (persona?.greetings && persona.greetings[timeOfDay]?.length) {
    const list = persona.greetings[timeOfDay];
    // Deterministic selection based on day of month to avoid random flickering
    const index = now.getDate() % list.length;
    greetingText = list[index] || greetingText;
  }

  return {
    timeString,
    periodString,
    dateString,
    timeOfDay,
    greetingText
  };
}
