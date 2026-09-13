import type { PersonaDefinition } from '../../../core/types/persona';
import type { FocusMotivationalMessage, FocusSessionStatus } from '../../../core/types/focus';

/**
 * Returns a persona-specific motivational message tailored to the current focus status.
 */
export function getPersonaFocusMotivation(
  persona: PersonaDefinition,
  status: FocusSessionStatus,
  goal?: string
): FocusMotivationalMessage {
  // If the session has completed:
  if (status === 'completed') {
    const victoryPrinciple = persona.principles?.find(
      (p) => p.category === 'mastery' || p.category === 'discipline' || p.category === 'focus'
    );
    if (victoryPrinciple) {
      return {
        text: victoryPrinciple.statement,
        authorOrSource: persona.displayName,
        type: 'completion'
      };
    }
    return {
      text: `${persona.displayName} protocol completed. Unwavering discipline forged in deep focus.`,
      authorOrSource: persona.archetype || persona.displayName,
      type: 'completion'
    };
  }

  // If the session is paused:
  if (status === 'paused') {
    return {
      text: 'Regroup, breathe, and realign. The objective remains unwavering.',
      authorOrSource: persona.displayName,
      type: 'pause'
    };
  }

  // If running:
  if (status === 'running') {
    // 1. Try finding a focus principle
    const focusPrinciple = persona.principles?.find((p) => p.category === 'focus');
    if (focusPrinciple) {
      return {
        text: focusPrinciple.statement,
        authorOrSource: focusPrinciple.context || persona.displayName,
        type: 'principle'
      };
    }

    // 2. Try persona quotes
    const firstQuote = persona.quotes?.[0];
    if (firstQuote) {
      return {
        text: `"${firstQuote.quote}"`,
        authorOrSource: firstQuote.authorOrSource || persona.displayName,
        type: 'quote'
      };
    }

    // 3. Fallback to tagline
    if (persona.tagline) {
      return {
        text: persona.tagline,
        authorOrSource: persona.displayName,
        type: 'tagline'
      };
    }
  }

  // Default / Idle state:
  if (goal) {
    return {
      text: `Channeling ${persona.displayName}: Locked on "${goal}".`,
      authorOrSource: persona.archetype || persona.displayName,
      type: 'principle'
    };
  }

  if (persona.tagline) {
    return {
      text: persona.tagline,
      authorOrSource: persona.displayName,
      type: 'tagline'
    };
  }

  const firstPrinciple = persona.principles?.[0];
  if (firstPrinciple) {
    return {
      text: firstPrinciple.statement,
      authorOrSource: persona.displayName,
      type: 'principle'
    };
  }

  return {
    text: 'Lock in. Eliminate distractions. Execute the directive.',
    authorOrSource: persona.displayName,
    type: 'tagline'
  };
}

/**
 * Format milliseconds into MM:SS string
 */
export function formatTimeRemaining(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Calculate completion percentage (0 - 100)
 */
export function calculateFocusProgress(durationMinutes: number, remainingMs: number): number {
  if (durationMinutes <= 0) return 100;
  const totalMs = durationMinutes * 60 * 1000;
  const elapsedMs = Math.max(0, totalMs - remainingMs);
  const percent = Math.min(100, Math.max(0, (elapsedMs / totalMs) * 100));
  return Math.round(percent * 10) / 10;
}
