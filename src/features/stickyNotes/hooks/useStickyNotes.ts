
import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { getStorageService } from '../../../core/storage/storageService';
import type { StickyNote, StickyNoteType, StickyNotePosition } from '../../../core/types/stickyNote';
import { DEFAULT_STICKY_NOTE_POSITION } from '../../../core/types/stickyNote';
import type { PersonaDefinition } from '../../../core/types/persona';

function generateNoteId(): string {
  return `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export interface UseStickyNotesOptions {
  currentPersona: PersonaDefinition;
}

export function useStickyNotes({ currentPersona }: UseStickyNotesOptions) {
  const storage = useMemo(() => getStorageService(), []);
  const [notes, setNotes] = useState<StickyNote[]>([]);
  const [deletedDefaultIds, setDeletedDefaultIds] = useState<Set<string>>(new Set());
  const [highestZIndex, setHighestZIndex] = useState<number>(30);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Keep a ref to the latest notes to avoid race conditions during async persistence
  const notesRef = useRef<StickyNote[]>(notes);
  notesRef.current = notes;

  // Build the persona's primary default note (positioned on the LEFT SIDE)
  const defaultPreset = currentPersona.defaultNotes?.[0];
  const personaDefaultId = defaultPreset?.id || `default-${currentPersona.id}-0`;

  const createDefaultNote = useCallback((): StickyNote => {
    return {
      id: personaDefaultId,
      title: defaultPreset?.title || 'MISSION',
      content: defaultPreset?.content || 'Focus is a muscle. Decide what must get done before all else.',
      type: defaultPreset?.type || 'mission',
      color: defaultPreset?.color,
      rotation: defaultPreset?.rotation ?? -1.8,
      position: defaultPreset?.defaultPosition ?? DEFAULT_STICKY_NOTE_POSITION,
      zIndex: 30,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completed: false,
      isDefault: true,
      personaId: currentPersona.id
    };
  }, [personaDefaultId, defaultPreset, currentPersona.id]);

  // Load notes from storage
  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        const stored = await storage.get('stickyNotes');
        if (!isMounted) return;

        if (Array.isArray(stored) && stored.length > 0) {
          // Check if a primary default note or user-created notes exist
          const existingDefaultIdx = stored.findIndex(
            (n) => n.isDefault || n.id.startsWith('default-')
          );

          let merged: StickyNote[];
          if (existingDefaultIdx !== -1) {
            const existingDefault = stored[existingDefaultIdx]!;
            const targetTitle = defaultPreset?.title || 'MISSION';
            const targetContent =
              defaultPreset?.content || currentPersona.principles?.[0]?.statement || currentPersona.tagline;
            const targetType = defaultPreset?.type || 'mission';

            // If the default note belonged to an older/different persona, update its philosophy while PRESERVING position
            if (
              existingDefault.personaId !== currentPersona.id ||
              existingDefault.content !== targetContent ||
              existingDefault.title !== targetTitle
            ) {
              const updatedDefault: StickyNote = {
                ...existingDefault,
                title: targetTitle,
                content: targetContent,
                type: targetType,
                isDefault: true,
                personaId: currentPersona.id,
                updatedAt: new Date().toISOString()
                // Position, rotation, zIndex, completed state are 100% PRESERVED!
              };
              merged = [...stored];
              merged[existingDefaultIdx] = updatedDefault;
              void storage.set('stickyNotes', merged);
            } else {
              merged = stored;
            }
          } else {
            // Check if this default note was previously deleted by the user
            const wasDeleted = deletedDefaultIds.has(personaDefaultId);
            if (!wasDeleted) {
              const freshDefault = createDefaultNote();
              merged = [freshDefault, ...stored];
              void storage.set('stickyNotes', merged);
            } else {
              merged = stored;
            }
          }

          setNotes(merged);

          // Calculate max zIndex
          const maxZ = merged.reduce((max, n) => Math.max(max, n.zIndex ?? 30), 30);
          setHighestZIndex(maxZ);
        } else {
          // First run / no stored notes: initialize with 1 primary note on LEFT SIDE
          const initialDefault = createDefaultNote();
          setNotes([initialDefault]);
          await storage.set('stickyNotes', [initialDefault]);
        }
      } catch (err) {
        console.error('[useStickyNotes] Failed to load sticky notes:', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    void load();

    // Multi-tab reactive sync
    const unsubscribe = storage.subscribe((changes) => {
      if (changes.stickyNotes !== undefined && isMounted) {
        const incoming = changes.stickyNotes ?? [];
        setNotes(incoming);
        const maxZ = incoming.reduce((max, n) => Math.max(max, n.zIndex ?? 30), 30);
        setHighestZIndex(maxZ);
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [storage, currentPersona.id, personaDefaultId, createDefaultNote, deletedDefaultIds, defaultPreset]);

  // Persist helper
  const persistNotes = useCallback(
    async (updated: StickyNote[]) => {
      try {
        await storage.set('stickyNotes', updated);
      } catch (err) {
        console.error('[useStickyNotes] Failed to persist notes to storage:', err);
      }
    },
    [storage]
  );

  // Dynamically update the primary note's philosophy whenever currentPersona changes,
  // while strictly preserving user's dragged position, z-index, and rotation
  useEffect(() => {
    if (isLoading) return;

    setNotes((prevNotes) => {
      const preset = currentPersona.defaultNotes?.[0];
      const targetTitle = preset?.title || 'MISSION';
      const targetContent =
        preset?.content || currentPersona.principles?.[0]?.statement || currentPersona.tagline;
      const targetType = preset?.type || 'mission';

      const defaultIdx = prevNotes.findIndex((n) => n.isDefault || n.id.startsWith('default-'));
      if (defaultIdx === -1) {
        return prevNotes;
      }

      const currentDefault = prevNotes[defaultIdx]!;
      if (
        currentDefault.personaId === currentPersona.id &&
        currentDefault.content === targetContent &&
        currentDefault.title === targetTitle
      ) {
        return prevNotes;
      }

      const updatedDefault: StickyNote = {
        ...currentDefault,
        title: targetTitle,
        content: targetContent,
        type: targetType,
        isDefault: true,
        personaId: currentPersona.id,
        updatedAt: new Date().toISOString()
        // position, zIndex, rotation, completed remain 100% PRESERVED!
      };

      const updatedList = [...prevNotes];
      updatedList[defaultIdx] = updatedDefault;
      void persistNotes(updatedList);
      return updatedList;
    });
  }, [currentPersona, isLoading, persistNotes]);

  // Bring a note to front
  const bringToFront = useCallback(
    (id?: string): number => {
      const nextZ = highestZIndex + 1;
      setHighestZIndex(nextZ);

      if (id) {
        setNotes((prev) => {
          const updated = prev.map((n) => (n.id === id ? { ...n, zIndex: nextZ } : n));
          void persistNotes(updated);
          return updated;
        });
      }
      return nextZ;
    },
    [highestZIndex, persistNotes]
  );

  // Update note position (called on drag-end)
  const updatePosition = useCallback(
    async (id: string, newPosition: StickyNotePosition) => {
      const nextZ = highestZIndex + 1;
      setHighestZIndex(nextZ);

      setNotes((prev) => {
        const updated = prev.map((n) =>
          n.id === id
            ? {
                ...n,
                position: newPosition,
                zIndex: nextZ,
                updatedAt: new Date().toISOString()
              }
            : n
        );
        void persistNotes(updated);
        return updated;
      });
    },
    [highestZIndex, persistNotes]
  );

  // Add a new user note
  const addNote = useCallback(
    async (title: string, content: string, type: StickyNoteType = 'personal') => {
      const nextZ = highestZIndex + 1;
      setHighestZIndex(nextZ);

      // Stagger new notes cleanly in the left area
      const offset = (notesRef.current.length % 4) * 3;
      const initialPos: StickyNotePosition = {
        xPercent: Math.min(80, DEFAULT_STICKY_NOTE_POSITION.xPercent + offset),
        yPercent: Math.min(75, DEFAULT_STICKY_NOTE_POSITION.yPercent + offset)
      };

      const newNote: StickyNote = {
        id: generateNoteId(),
        title: title.trim() || 'NOTE',
        content: content.trim() || 'New note...',
        type,
        rotation: Math.random() * 3 - 1.5,
        position: initialPos,
        zIndex: nextZ,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        completed: false,
        isDefault: false
      };

      setNotes((prev) => {
        const updated = [newNote, ...prev];
        void persistNotes(updated);
        return updated;
      });
    },
    [highestZIndex, persistNotes]
  );

  // Update note title/content
  const updateNote = useCallback(
    async (id: string, updates: Partial<StickyNote>) => {
      setNotes((prev) => {
        const updated = prev.map((n) =>
          n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n
        );
        void persistNotes(updated);
        return updated;
      });
    },
    [persistNotes]
  );

  // Toggle complete
  const toggleComplete = useCallback(
    async (id: string) => {
      setNotes((prev) => {
        const updated = prev.map((n) =>
          n.id === id ? { ...n, completed: !n.completed, updatedAt: new Date().toISOString() } : n
        );
        void persistNotes(updated);
        return updated;
      });
    },
    [persistNotes]
  );

  // Delete note
  const deleteNote = useCallback(
    async (id: string) => {
      setDeletedDefaultIds((prev) => new Set([...prev, id]));
      setNotes((prev) => {
        const updated = prev.filter((n) => n.id !== id);
        void persistNotes(updated);
        return updated;
      });
    },
    [persistNotes]
  );

  return {
    notes,
    addNote,
    updateNote,
    updatePosition,
    toggleComplete,
    deleteNote,
    bringToFront,
    isLoading
  };
}
