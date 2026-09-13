export type StickyNoteType =
  | 'mission'
  | 'reminder'
  | 'thought'
  | 'quote'
  | 'idea'
  | 'training'
  | 'focus'
  | 'personal';

export interface StickyNotePosition {
  xPercent: number; // 0 to 100 percentage relative to workspace
  yPercent: number; // 0 to 100 percentage relative to workspace
}

/**
 * Sensible, deterministic default position on the LEFT SIDE of the dashboard.
 * Positioned cleanly within the left column below Search and Quick Links.
 */
export const DEFAULT_STICKY_NOTE_POSITION: StickyNotePosition = {
  xPercent: 4,
  yPercent: 42
};

export interface StickyNote {
  id: string;
  title: string;
  content: string;
  type: StickyNoteType;
  color?: string; // Optional custom paper color or tint
  rotation?: number; // e.g. -3 to 3 degrees
  position?: StickyNotePosition;
  zIndex?: number;
  createdAt: string;
  updatedAt: string;
  completed?: boolean;
  isDefault?: boolean; // true if originated from character preset
  personaId?: string; // which persona created this default note
}

export interface StickyNotePreset {
  id?: string;
  title: string;
  content: string;
  type: StickyNoteType;
  color?: string;
  rotation?: number;
  defaultPosition?: StickyNotePosition;
}
