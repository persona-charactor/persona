export type FocusSessionStatus = 'idle' | 'running' | 'paused' | 'completed' | 'ended';

export type FocusPreset = 10 | 25 | 45 | 60 | 'custom';

export interface FocusSession {
  id: string;
  durationMinutes: number;
  goal?: string;
  status: FocusSessionStatus;
  startedAt: number;     // timestamp ms
  endAt: number;         // target completion timestamp ms
  pausedAt?: number;     // timestamp ms when paused
  remainingMs: number;   // remaining ms (freeze point on pause, or initial duration)
  personaId: string;     // active persona ID when session was started
  completedAt?: number;  // timestamp ms when completed
}

export interface FocusMotivationalMessage {
  text: string;
  authorOrSource?: string;
  type: 'tagline' | 'principle' | 'quote' | 'completion' | 'pause';
}

export interface FocusSettings {
  blockedDomains: string[];
  blockingEnabled: boolean;
}

export const DEFAULT_FOCUS_SETTINGS: FocusSettings = {
  blockedDomains: [],
  blockingEnabled: true
};
