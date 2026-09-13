import { describe, it, expect, beforeEach } from 'vitest';
import { LocalStorageAdapter } from '../src/core/storage/storageService';
import { validateStorageData } from '../src/core/utils/validation';
import type { FocusSession } from '../src/core/types/focus';
import type { PersonaDefinition } from '../src/core/types/persona';
import {
  formatTimeRemaining,
  calculateFocusProgress,
  getPersonaFocusMotivation
} from '../src/features/focus/utils/focusMotivations';

describe('Focus Mode Foundation', () => {
  describe('Utilities: Time Formatting & Progress Calculation', () => {
    it('should correctly format milliseconds to MM:SS string', () => {
      expect(formatTimeRemaining(0)).toBe('00:00');
      expect(formatTimeRemaining(-500)).toBe('00:00');
      expect(formatTimeRemaining(59 * 1000)).toBe('00:59');
      expect(formatTimeRemaining(60 * 1000)).toBe('01:00');
      expect(formatTimeRemaining(25 * 60 * 1000)).toBe('25:00');
      expect(formatTimeRemaining(45 * 60 * 1000 + 30 * 1000)).toBe('45:30');
    });

    it('should correctly calculate progress percentage', () => {
      // Total 25 minutes = 1,500,000 ms
      const totalMs = 25 * 60 * 1000;
      expect(calculateFocusProgress(25, totalMs)).toBe(0);
      expect(calculateFocusProgress(25, totalMs / 2)).toBe(50);
      expect(calculateFocusProgress(25, 0)).toBe(100);
      // Overflow protection
      expect(calculateFocusProgress(25, -1000)).toBe(100);
      expect(calculateFocusProgress(0, 0)).toBe(100);
    });
  });

  describe('Utilities: Persona Focus Motivation', () => {
    const mockPersona: PersonaDefinition = {
      id: 'test-operative',
      name: 'The Operative',
      displayName: 'Operative',
      archetype: 'Tactical Precision',
      tagline: 'Precision over noise.',
      description: 'Test operative description',
      category: 'ORIGINAL_ARCHETYPE',
      traits: [{ name: 'Focus', value: 95 }],
      principles: [
        {
          id: 'p1',
          statement: 'Eliminate every unnecessary motion.',
          category: 'focus',
          context: 'Tactics'
        },
        {
          id: 'p2',
          statement: 'Mastery is forged in silence.',
          category: 'mastery'
        }
      ],
      quotes: [
        {
          id: 'q1',
          quote: 'Quiet the mind, sharpen the blade.',
          authorOrSource: 'Field Doctrine'
        }
      ],
      greetings: {
        morning: ['Ready.'],
        afternoon: ['Proceed.'],
        evening: ['Maintain watch.'],
        night: ['Deep silence.']
      },
      theme: {
        id: 'dark',
        name: 'Dark',
        mode: 'dark',
        colors: {
          bgPrimary: '#000',
          bgSecondary: '#111',
          bgHover: '#222',
          textPrimary: '#fff',
          textSecondary: '#aaa',
          accent: '#00ffff',
          accentGlow: 'rgba(0,255,255,0.2)',
          border: '#333'
        },
        typography: {
          fontFamilyHeading: 'sans-serif',
          fontFamilyBody: 'sans-serif',
          fontFamilyMono: 'monospace'
        },
        borderRadius: 'md',
        ambientGlowIntensity: 0.5,
        grainOpacity: 0.05
      },
      defaultMissions: [],
      progressionConfig: { rankTitles: ['Agent'] }
    };

    it('should return a focus principle when session is running', () => {
      const motivation = getPersonaFocusMotivation(mockPersona, 'running');
      expect(motivation.text).toContain('Eliminate every unnecessary motion');
      expect(motivation.type).toBe('principle');
    });

    it('should return pause regroup text when session is paused', () => {
      const motivation = getPersonaFocusMotivation(mockPersona, 'paused');
      expect(motivation.type).toBe('pause');
      expect(motivation.text).toContain('Regroup');
    });

    it('should return mastery/celebration text when session completes', () => {
      const motivation = getPersonaFocusMotivation(mockPersona, 'completed');
      expect(motivation.type).toBe('completion');
      expect(motivation.text).toBeTruthy();
    });

    it('should incorporate goal in idle state if provided', () => {
      const motivation = getPersonaFocusMotivation(mockPersona, 'idle', 'Complete research audit');
      expect(motivation.text).toContain('Complete research audit');
    });
  });

  describe('Storage & Schema Integration', () => {
    let adapter: LocalStorageAdapter;

    beforeEach(async () => {
      adapter = new LocalStorageAdapter();
      await adapter.clear();
    });

    it('should default focusSession to null in initial storage', async () => {
      const data = await adapter.getAll();
      expect(data.focusSession).toBeNull();
    });

    it('should persist and retrieve an active FocusSession', async () => {
      const now = Date.now();
      const mockSession: FocusSession = {
        id: 'focus-test-123',
        durationMinutes: 25,
        goal: 'Complete critical refactor',
        status: 'running',
        startedAt: now,
        endAt: now + 25 * 60 * 1000,
        remainingMs: 25 * 60 * 1000,
        personaId: 'batman'
      };

      await adapter.set('focusSession', mockSession);

      const retrieved = await adapter.get('focusSession');
      expect(retrieved).not.toBeNull();
      expect(retrieved?.id).toBe('focus-test-123');
      expect(retrieved?.durationMinutes).toBe(25);
      expect(retrieved?.goal).toBe('Complete critical refactor');
      expect(retrieved?.status).toBe('running');
    });

    it('should properly validate and preserve focusSession in validateStorageData', () => {
      const now = Date.now();
      const rawSession: FocusSession = {
        id: 'session-valid',
        durationMinutes: 45,
        status: 'running',
        startedAt: now,
        endAt: now + 45 * 60 * 1000,
        remainingMs: 45 * 60 * 1000,
        personaId: 'stoic'
      };

      const normalized = validateStorageData({ focusSession: rawSession });
      expect(normalized.focusSession).toEqual(rawSession);

      const normalizedNull = validateStorageData({ focusSession: null });
      expect(normalizedNull.focusSession).toBeNull();
    });

    it('should handle session state transitions (start -> pause -> resume -> complete -> end)', async () => {
      const now = Date.now();
      const session: FocusSession = {
        id: 'session-lifecycle',
        durationMinutes: 25,
        status: 'running',
        startedAt: now,
        endAt: now + 25 * 60 * 1000,
        remainingMs: 25 * 60 * 1000,
        personaId: 'vigilante'
      };

      // 1. Start
      await adapter.set('focusSession', session);
      expect((await adapter.get('focusSession'))?.status).toBe('running');

      // 2. Pause
      const pausedSession: FocusSession = {
        ...session,
        status: 'paused',
        pausedAt: now + 5000,
        remainingMs: 25 * 60 * 1000 - 5000
      };
      await adapter.set('focusSession', pausedSession);
      expect((await adapter.get('focusSession'))?.status).toBe('paused');
      expect((await adapter.get('focusSession'))?.remainingMs).toBe(25 * 60 * 1000 - 5000);

      // 3. Resume
      const resumedSession: FocusSession = {
        ...pausedSession,
        status: 'running',
        pausedAt: undefined,
        endAt: Date.now() + pausedSession.remainingMs
      };
      await adapter.set('focusSession', resumedSession);
      expect((await adapter.get('focusSession'))?.status).toBe('running');

      // 4. Complete
      const completedSession: FocusSession = {
        ...resumedSession,
        status: 'completed',
        completedAt: Date.now(),
        remainingMs: 0
      };
      await adapter.set('focusSession', completedSession);
      expect((await adapter.get('focusSession'))?.status).toBe('completed');
      expect((await adapter.get('focusSession'))?.remainingMs).toBe(0);

      // 5. Reset / End
      await adapter.set('focusSession', null);
      expect(await adapter.get('focusSession')).toBeNull();
    });

    it('should correctly evaluate simulated reload expiration', () => {
      const now = Date.now();
      const expiredSession: FocusSession = {
        id: 'expired-123',
        durationMinutes: 25,
        status: 'running',
        startedAt: now - 30 * 60 * 1000,
        endAt: now - 5 * 60 * 1000, // ended 5 mins ago
        remainingMs: 25 * 60 * 1000,
        personaId: 'ronin'
      };

      // Check simulated recovery logic
      const isExpired = now >= expiredSession.endAt;
      expect(isExpired).toBe(true);

      const recoveredSession: FocusSession = {
        ...expiredSession,
        status: isExpired ? 'completed' : 'running',
        completedAt: expiredSession.endAt,
        remainingMs: 0
      };

      expect(recoveredSession.status).toBe('completed');
      expect(recoveredSession.remainingMs).toBe(0);
    });
  });
});
