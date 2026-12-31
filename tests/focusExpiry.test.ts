import { describe, expect, it, vi } from 'vitest';
import { FOCUS_EXPIRY, reconcileExpiry } from '../src/background/focusExpiry';

describe('focus expiry alarm', () => {
  function mockAlarms(scheduledTime?: number) {
    return {
      get: vi.fn(async () => scheduledTime ? { scheduledTime } : undefined),
      clear: vi.fn(async () => true),
      create: vi.fn(async () => undefined)
    };
  }

  it('schedules once and reschedules on resume without resetting unchanged alarms', async () => {
    const endAt = Date.now() + 600000;
    const running = { status: 'running' as const, endAt };
    const api = mockAlarms();
    await reconcileExpiry(running, api as unknown as typeof chrome.alarms);
    expect(api.create).toHaveBeenCalledWith(FOCUS_EXPIRY, { when: endAt });
    const existing = mockAlarms(endAt);
    await reconcileExpiry(running, existing as unknown as typeof chrome.alarms);
    expect(existing.create).not.toHaveBeenCalled();
    await reconcileExpiry({ ...running, endAt: endAt + 60000 }, existing as unknown as typeof chrome.alarms);
    expect(existing.create).toHaveBeenCalledWith(FOCUS_EXPIRY, { when: endAt + 60000 });
  });

  it('clears obsolete alarms on pause, expiry or removal', async () => {
    const api = mockAlarms(Date.now() + 300000);
    for (const session of [null, { status: 'paused' as const, endAt: Date.now() + 50000 }, { status: 'running' as const, endAt: Date.now() - 1000 }]) {
      await reconcileExpiry(session, api as unknown as typeof chrome.alarms);
    }
    expect(api.clear).toHaveBeenCalledTimes(3);
    expect(api.create).not.toHaveBeenCalled();
  });
});
