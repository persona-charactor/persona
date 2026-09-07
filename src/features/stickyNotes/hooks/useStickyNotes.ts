import { useState, useEffect, useCallback, useMemo } from 'react';
import { getStorageService } from '../../../core/storage/storageService';
import type { StickyNote, StickyNoteType, StickyNotePosition } from '../../../core/types/stickyNote';
import type { PersonaDefinition } from '../../../core/types/persona';

function generateNoteId(): string {
  return `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

// Preset default initial positions for character notes so they don't cover the hero
const DEFAULT_PRESET_POSITIONS: StickyNotePosition[] = [
  { xPercent: 26, yPercent: 70 },
  { xPercent: 54, yPercent: 70 },
  { xPercent: 40, yPercent: 80 }
];

export interface UseStickyNotesOptions {
  currentPersona: PersonaDefinition;
}

export function useStickyNotes({ currentPersona }: UseStickyNotesOptions) {
  const storage = useMemo(() => getStorageService(), []);
  const [userNotes, setUserNotes] = useState<StickyNote[]>([]);
  const [defaultNoteOverrides, setDefaultNoteOverrides] = useState<Record<string, Partial<StickyNote>>>({});
  const [deletedDefaultIds, setDeletedDefaultIds] = useState<Set<string>>(new Set());
  const [highestZIndex, setHighestZIndex] = useState<number>(20);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Load notes from storage
  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        const stored = await storage.get('stickyNotes');
        if (isMounted && stored) {
          const personal = stored.filter((n) => !n.isDefault);
          setUserNotes(personal);

          // Find any overrides for default notes stored
          const overrides: Record<string, Partial<StickyNote>> = {};
          stored.filter((n) => n.isDefault).forEach((n) => {
            overrides[n.id] = n;
          });
          setDefaultNoteOverrides(overrides);

          // Determine max zIndex
          const maxZ = stored.reduce((max, n) => Math.max(max, n.zIndex ?? 20), 20);
          setHighestZIndex(maxZ);
        }
      } catch (err) {
        console.error('[useStickyNotes] Failed to load sticky notes:', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    load();

    const unsubscribe = storage.subscribe((changes) => {
      if (changes.stickyNotes !== undefined && isMounted) {
        const personal = (changes.stickyNotes ?? []).filter((n) => !n.isDefault);
        setUserNotes(personal);
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [storage]);

  // Merge character's default notes with any stored user overrides
  const characterDefaultNotes: StickyNote[] = useMemo(() => {
    return (currentPersona.defaultNotes ?? []).map((preset, index) => {
      const id = preset.id || `default-${currentPersona.id}-${index}`;
      const override = defaultNoteOverrides[id] ?? {};
      const fallbackPos = DEFAULT_PRESET_POSITIONS[index % DEFAULT_PRESET_POSITIONS.length];

      return {
        id,
        title: override.title ?? preset.title,
        content: override.content ?? preset.content,
        type: (override.type ?? preset.type) as StickyNoteType,
        color: override.color ?? preset.color,
        rotation: override.rotation ?? preset.rotation ?? (index % 2 === 0 ? -2.2 : 1.8),
        position: override.position ?? preset.defaultPosition ?? fallbackPos,
        zIndex: override.zIndex ?? (20 + index),
        createdAt: override.createdAt ?? new Date().toISOString(),
        updatedAt: override.updatedAt ?? new Date().toISOString(),
        completed: override.completed ?? false,
        isDefault: true,
        personaId: currentPersona.id
      };
    }).filter((n) => !deletedDefaultIds.has(n.id));
  }, [currentPersona, defaultNoteOverrides, deletedDefaultIds]);

  // Combined active notes
  const activeNotes: StickyNote[] = useMemo(() => {
    return [...characterDefaultNotes, ...userNotes];
  }, [characterDefaultNotes, userNotes]);

  // Helper to persist to storage
  const persistAll = useCallback(async (newUserNotes: StickyNote[], newOverrides: Record<string, Partial<StickyNote>>) => {
    try {
      const overrideNotesList = Object.values(newOverrides) as StickyNote[];
      await storage.set('stickyNotes', [...newUserNotes, ...overrideNotesList]);
    } catch (err) {
      console.error('[useStickyNotes] Failed to persist notes:', err);
    }
  }, [storage]);

  // Bring a note to front
  const bringToFront = useCallback((_id?: string): number => {
    const nextZ = highestZIndex + 1;
    setHighestZIndex(nextZ);
    return nextZ;
  }, [highestZIndex]);

  // Update note position (e.g. after dragging)
  const updatePosition = useCallback(async (id: string, newPosition: StickyNotePosition) => {
    const nextZ = bringToFront(id);

    const isDef = activeNotes.find((n) => n.id === id)?.isDefault;
    if (isDef) {
      setDefaultNoteOverrides((prev) => {
        const next = {
          ...prev,
          [id]: {
            ...prev[id],
            position: newPosition,
            zIndex: nextZ,
            updatedAt: new Date().toISOString()
          }
        };
        void persistAll(userNotes, next);
        return next;
      });
      return;
    }

    const updated = userNotes.map((n) =>
      n.id === id ? { ...n, position: newPosition, zIndex: nextZ, updatedAt: new Date().toISOString() } : n
    );
    setUserNotes(updated);
    await persistAll(updated, defaultNoteOverrides);
  }, [activeNotes, userNotes, defaultNoteOverrides, bringToFront, persistAll]);

  // Add a new user note
  const addNote = useCallback(async (title: string, content: string, type: StickyNoteType = 'personal') => {
    const nextZ = highestZIndex + 1;
    setHighestZIndex(nextZ);

    // Stagger initial position based on user note count
    const offset = (userNotes.length % 5) * 4;
    const initialPos: StickyNotePosition = {
      xPercent: Math.min(80, Math.max(15, 38 + (offset % 2 === 0 ? offset : -offset))),
      yPercent: Math.min(80, Math.max(20, 65 + (offset * 1.5)))
    };

    const newNote: StickyNote = {
      id: generateNoteId(),
      title: title.trim() || 'NOTE',
      content: content.trim() || 'New note...',
      type,
      rotation: (Math.random() * 4 - 2), // between -2 and +2 degrees
      position: initialPos,
      zIndex: nextZ,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completed: false,
      isDefault: false
    };

    const updated = [newNote, ...userNotes];
    setUserNotes(updated);
    await persistAll(updated, defaultNoteOverrides);
  }, [userNotes, defaultNoteOverrides, highestZIndex, persistAll]);

  // Update note title/content
  const updateNote = useCallback(async (id: string, updates: Partial<StickyNote>) => {
    const isDef = activeNotes.find((n) => n.id === id)?.isDefault;
    if (isDef) {
      setDefaultNoteOverrides((prev) => {
        const next = {
          ...prev,
          [id]: {
            ...prev[id],
            ...updates,
            updatedAt: new Date().toISOString()
          }
        };
        void persistAll(userNotes, next);
        return next;
      });
      return;
    }

    const updated = userNotes.map((n) => (n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n));
    setUserNotes(updated);
    await persistAll(updated, defaultNoteOverrides);
  }, [activeNotes, userNotes, defaultNoteOverrides, persistAll]);

  // Toggle complete
  const toggleComplete = useCallback(async (id: string) => {
    const target = activeNotes.find((n) => n.id === id);
    if (!target) return;

    if (target.isDefault) {
      setDefaultNoteOverrides((prev) => {
        const next = {
          ...prev,
          [id]: {
            ...prev[id],
            completed: !target.completed,
            updatedAt: new Date().toISOString()
          }
        };
        void persistAll(userNotes, next);
        return next;
      });
      return;
    }

    const updated = userNotes.map((n) => (n.id === id ? { ...n, completed: !n.completed, updatedAt: new Date().toISOString() } : n));
    setUserNotes(updated);
    await persistAll(updated, defaultNoteOverrides);
  }, [activeNotes, userNotes, defaultNoteOverrides, persistAll]);

  // Delete note
  const deleteNote = useCallback(async (id: string) => {
    const target = activeNotes.find((n) => n.id === id);
    if (!target) return;

    if (target.isDefault) {
      setDeletedDefaultIds((prev) => new Set([...prev, id]));
      setDefaultNoteOverrides((prev) => {
        const next = { ...prev };
        delete next[id];
        void persistAll(userNotes, next);
        return next;
      });
      return;
    }

    const updated = userNotes.filter((n) => n.id !== id);
    setUserNotes(updated);
    await persistAll(updated, defaultNoteOverrides);
  }, [activeNotes, userNotes, defaultNoteOverrides, persistAll]);

  return {
    notes: activeNotes,
    addNote,
    updateNote,
    updatePosition,
    toggleComplete,
    deleteNote,
    bringToFront,
    isLoading
  };
}
