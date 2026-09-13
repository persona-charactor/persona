import { useState, useEffect, useCallback, useRef } from 'react';
import { getStorageService } from '../../../core/storage/storageService';
import type { FocusSession, FocusSessionStatus } from '../../../core/types/focus';

function generateId(): string {
  return `focus-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function notifyBackgroundRulesSync() {
  if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
    try {
      chrome.runtime.sendMessage({ type: 'SYNC_FOCUS_RULES' }, () => {
        if (chrome.runtime.lastError) {
          // ignore if receiver was busy or waking up
        }
      });
    } catch {
      // ignore
    }
  }
}

export interface UseFocusSessionOptions {
  activePersonaId: string;
}

export interface UseFocusSessionReturn {
  session: FocusSession | null;
  status: FocusSessionStatus;
  remainingMs: number;
  isLoading: boolean;
  startSession: (durationMinutes: number, goal?: string) => Promise<void>;
  pauseSession: () => Promise<void>;
  resumeSession: () => Promise<void>;
  endSession: () => Promise<void>;
  resetSession: () => Promise<void>;
}

export function useFocusSession({ activePersonaId }: UseFocusSessionOptions): UseFocusSessionReturn {
  const [session, setSession] = useState<FocusSession | null>(null);
  const [remainingMs, setRemainingMs] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Use ref to keep track of latest session inside async callbacks / intervals
  const sessionRef = useRef<FocusSession | null>(null);
  sessionRef.current = session;

  const storage = getStorageService();

  // 1. Initial Load & Storage Subscription
  useEffect(() => {
    let isMounted = true;

    async function loadInitialSession() {
      try {
        const stored = await storage.get('focusSession');
        if (!isMounted) return;

        if (stored) {
          if (stored.status === 'running') {
            const now = Date.now();
            if (now >= stored.endAt) {
              // Session expired while tab was closed/inactive -> auto complete
              const completedSession: FocusSession = {
                ...stored,
                status: 'completed',
                completedAt: stored.endAt,
                remainingMs: 0
              };
              setSession(completedSession);
              setRemainingMs(0);
              await storage.set('focusSession', completedSession);
            } else {
              // Still running
              const calculatedRemaining = Math.max(0, stored.endAt - now);
              setSession(stored);
              setRemainingMs(calculatedRemaining);
            }
          } else if (stored.status === 'paused') {
            setSession(stored);
            setRemainingMs(stored.remainingMs);
          } else if (stored.status === 'completed') {
            setSession(stored);
            setRemainingMs(0);
          } else {
            setSession(null);
            setRemainingMs(0);
          }
        } else {
          setSession(null);
          setRemainingMs(0);
        }
      } catch (err) {
        console.error('[useFocusSession] Failed to load session:', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadInitialSession();

    // Subscribe to storage changes across windows/tabs
    const unsubscribe = storage.subscribe((changes) => {
      if (changes.focusSession !== undefined && isMounted) {
        const updated = changes.focusSession;
        if (updated) {
          if (updated.status === 'running') {
            const calculated = Math.max(0, updated.endAt - Date.now());
            setSession(updated);
            setRemainingMs(calculated);
          } else {
            setSession(updated);
            setRemainingMs(updated.remainingMs ?? 0);
          }
        } else {
          setSession(null);
          setRemainingMs(0);
        }
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // 2. Timer countdown tick interval (ONLY updates React state, NEVER storage)
  useEffect(() => {
    if (!session || session.status !== 'running') {
      return;
    }

    const intervalId = setInterval(() => {
      const current = sessionRef.current;
      if (!current || current.status !== 'running') return;

      const now = Date.now();
      const newRemaining = Math.max(0, current.endAt - now);

      if (newRemaining <= 0) {
        // Complete the session and persist state transition
        const completedSession: FocusSession = {
          ...current,
          status: 'completed',
          completedAt: now,
          remainingMs: 0
        };
        setSession(completedSession);
        setRemainingMs(0);
        storage.set('focusSession', completedSession).catch((err) => {
          console.error('[useFocusSession] Failed to persist completion:', err);
        });
        notifyBackgroundRulesSync();
      } else {
        setRemainingMs(newRemaining);
      }
    }, 500);

    return () => clearInterval(intervalId);
  }, [session?.status, session?.endAt]); // eslint-disable-line react-hooks/exhaustive-deps

  // 3. Actions
  const startSession = useCallback(
    async (durationMinutes: number, goal?: string) => {
      const validMinutes = Math.max(1, Math.min(360, Math.round(durationMinutes)));
      const now = Date.now();
      const totalMs = validMinutes * 60 * 1000;
      const endAt = now + totalMs;

      const newSession: FocusSession = {
        id: generateId(),
        durationMinutes: validMinutes,
        goal: goal?.trim() || undefined,
        status: 'running',
        startedAt: now,
        endAt,
        remainingMs: totalMs,
        personaId: activePersonaId
      };

      setSession(newSession);
      setRemainingMs(totalMs);
      await storage.set('focusSession', newSession);
      notifyBackgroundRulesSync();
    },
    [activePersonaId, storage]
  );

  const pauseSession = useCallback(async () => {
    const current = sessionRef.current;
    if (!current || current.status !== 'running') return;

    const now = Date.now();
    const frozenRemaining = Math.max(0, current.endAt - now);

    const updatedSession: FocusSession = {
      ...current,
      status: 'paused',
      pausedAt: now,
      remainingMs: frozenRemaining
    };

    setSession(updatedSession);
    setRemainingMs(frozenRemaining);
    await storage.set('focusSession', updatedSession);
    notifyBackgroundRulesSync();
  }, [storage]);

  const resumeSession = useCallback(async () => {
    const current = sessionRef.current;
    if (!current || current.status !== 'paused') return;

    const now = Date.now();
    const newEndAt = now + current.remainingMs;

    const updatedSession: FocusSession = {
      ...current,
      status: 'running',
      pausedAt: undefined,
      endAt: newEndAt
    };

    setSession(updatedSession);
    setRemainingMs(current.remainingMs);
    await storage.set('focusSession', updatedSession);
    notifyBackgroundRulesSync();
  }, [storage]);

  const endSession = useCallback(async () => {
    const current = sessionRef.current;
    if (!current) return;

    setSession(null);
    setRemainingMs(0);
    await storage.set('focusSession', null);
    notifyBackgroundRulesSync();
  }, [storage]);

  const resetSession = useCallback(async () => {
    setSession(null);
    setRemainingMs(0);
    await storage.set('focusSession', null);
    notifyBackgroundRulesSync();
  }, [storage]);

  return {
    session,
    status: session ? session.status : 'idle',
    remainingMs,
    isLoading,
    startSession,
    pauseSession,
    resumeSession,
    endSession,
    resetSession
  };
}
