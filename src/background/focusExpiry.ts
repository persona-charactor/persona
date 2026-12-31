import type { FocusSession } from '../core/types/focus';

export const FOCUS_EXPIRY = 'persona-focus-expiry';

export async function reconcileExpiry(
  session: Pick<FocusSession, 'status' | 'endAt'> | null,
  alarms: Pick<typeof chrome.alarms, 'clear' | 'create' | 'get'>
): Promise<void> {
  const existing = await alarms.get(FOCUS_EXPIRY);
  if (session?.status === 'running' && Number.isFinite(session.endAt) && session.endAt > Date.now()) {
    if (existing?.scheduledTime !== session.endAt) {
      await alarms.create(FOCUS_EXPIRY, { when: session.endAt });
    }
  } else if (existing) {
    await alarms.clear(FOCUS_EXPIRY);
  }
}
