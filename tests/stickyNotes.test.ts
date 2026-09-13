import { describe, it, expect, beforeEach } from 'vitest';
import { LocalStorageAdapter } from '../src/core/storage/storageService';
import { validateStorageData } from '../src/core/utils/validation';
import type { StickyNote, StickyNotePosition } from '../src/core/types/stickyNote';
import { DEFAULT_STICKY_NOTE_POSITION } from '../src/core/types/stickyNote';
import { BUILT_IN_PERSONAS } from '../src/features/persona/data/builtInPersonas';
import { deriveNoteTheme } from '../src/features/stickyNotes';

describe('Phase 14 & 15: Sticky Notes Fix & Premium Character Theming', () => {
  let storage: LocalStorageAdapter;

  beforeEach(() => {
    storage = new LocalStorageAdapter();
  });

  describe('1. Default Sticky Note Position', () => {
    it('should have a deterministic default position on the LEFT SIDE', () => {
      expect(DEFAULT_STICKY_NOTE_POSITION).toBeDefined();
      expect(DEFAULT_STICKY_NOTE_POSITION.xPercent).toBe(4);
      expect(DEFAULT_STICKY_NOTE_POSITION.yPercent).toBe(42);

      // Verify that default position is on the left side of the dashboard (<= 15%)
      expect(DEFAULT_STICKY_NOTE_POSITION.xPercent).toBeLessThanOrEqual(15);
      // Verify that it is vertically centered in the lower-mid area below search/quicklinks
      expect(DEFAULT_STICKY_NOTE_POSITION.yPercent).toBeGreaterThan(25);
      expect(DEFAULT_STICKY_NOTE_POSITION.yPercent).toBeLessThan(65);
    });

    it('should default the primary persona note to the left side', () => {
      const batman = BUILT_IN_PERSONAS[0]!;
      expect(batman.defaultNotes).toBeDefined();
      expect(batman.defaultNotes!.length).toBeGreaterThan(0);

      const primaryPreset = batman.defaultNotes![0]!;
      expect(primaryPreset.title).toBe('MISSION');

      const initialNote: StickyNote = {
        id: `default-${batman.id}-0`,
        title: primaryPreset.title,
        content: primaryPreset.content,
        type: primaryPreset.type,
        color: primaryPreset.color,
        rotation: primaryPreset.rotation ?? -1.8,
        position: primaryPreset.defaultPosition ?? DEFAULT_STICKY_NOTE_POSITION,
        zIndex: 30,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        completed: false,
        isDefault: true,
        personaId: batman.id
      };

      expect(initialNote.position!.xPercent).toBe(4);
      expect(initialNote.position!.yPercent).toBe(42);
    });
  });

  describe('2. Position Persistence Across New Tabs & Remounts', () => {
    it('should persist user-chosen position when dragged and restore on reload', async () => {
      const initialNote: StickyNote = {
        id: 'default-vigilante-0',
        title: 'MISSION',
        content: 'Prepare before you act.',
        type: 'mission',
        position: DEFAULT_STICKY_NOTE_POSITION,
        zIndex: 30,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        completed: false,
        isDefault: true,
        personaId: 'vigilante'
      };

      // 1. Initial save on fresh install
      await storage.set('stickyNotes', [initialNote]);

      // 2. Simulate User Dragging Note to Center/Right (e.g. x: 55%, y: 35%)
      const draggedPosition: StickyNotePosition = { xPercent: 55, yPercent: 35 };
      const updatedNote: StickyNote = {
        ...initialNote,
        position: draggedPosition,
        zIndex: 31,
        updatedAt: new Date().toISOString()
      };

      await storage.set('stickyNotes', [updatedNote]);

      // 3. Simulate User Closing and Reopening New Tab (fresh storage read)
      const restored = await storage.get('stickyNotes');
      expect(restored).toBeDefined();
      expect(restored).toHaveLength(1);

      const target = restored![0]!;
      expect(target.id).toBe('default-vigilante-0');
      expect(target.position).toEqual({ xPercent: 55, yPercent: 35 });
      expect(target.zIndex).toBe(31);
      expect(target.content).toBe('Prepare before you act.');
    });

    it('should survive multiple drag events without resetting to default', async () => {
      let notes: StickyNote[] = [
        {
          id: 'note-1',
          title: 'OBJECTIVE',
          content: 'Keep focus sharp',
          type: 'focus',
          position: DEFAULT_STICKY_NOTE_POSITION,
          zIndex: 30,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isDefault: false
        }
      ];

      await storage.set('stickyNotes', notes);

      // Drag 1: To center
      notes = [{ ...notes[0]!, position: { xPercent: 50, yPercent: 50 }, zIndex: 32 }];
      await storage.set('stickyNotes', notes);

      // Drag 2: To right side
      notes = [{ ...notes[0]!, position: { xPercent: 78, yPercent: 25 }, zIndex: 33 }];
      await storage.set('stickyNotes', notes);

      // Read from storage instance
      const loaded = await storage.get('stickyNotes');
      expect(loaded![0]!.position).toEqual({ xPercent: 78, yPercent: 25 });
      expect(loaded![0]!.zIndex).toBe(33);
    });
  });

  describe('3. Drag Safe Boundaries & Clamping Logic', () => {
    it('should clamp positions within container bounds', () => {
      const SAFE_MARGIN = 12;
      const containerWidth = 1200;
      const containerHeight = 800;
      const noteWidth = 224;
      const noteHeight = 140;

      // Helper function simulating DraggableStickyNote's clamping math
      const computeClampedPosition = (targetLeftPx: number, targetTopPx: number) => {
        const minLeftPx = SAFE_MARGIN;
        const maxLeftPx = Math.max(minLeftPx, containerWidth - noteWidth - SAFE_MARGIN);
        const minTopPx = SAFE_MARGIN;
        const maxTopPx = Math.max(minTopPx, containerHeight - noteHeight - SAFE_MARGIN);

        const clampedLeftPx = Math.max(minLeftPx, Math.min(maxLeftPx, targetLeftPx));
        const clampedTopPx = Math.max(minTopPx, Math.min(maxTopPx, targetTopPx));

        return {
          xPercent: (clampedLeftPx / containerWidth) * 100,
          yPercent: (clampedTopPx / containerHeight) * 100
        };
      };

      // Test extreme left / top drag (negative pixels)
      const leftOutOfBounds = computeClampedPosition(-200, -100);
      expect(leftOutOfBounds.xPercent).toBe((SAFE_MARGIN / containerWidth) * 100);
      expect(leftOutOfBounds.yPercent).toBe((SAFE_MARGIN / containerHeight) * 100);

      // Test extreme right / bottom drag (beyond container width/height)
      const rightOutOfBounds = computeClampedPosition(2500, 1800);
      const expectedMaxLeft = ((containerWidth - noteWidth - SAFE_MARGIN) / containerWidth) * 100;
      const expectedMaxTop = ((containerHeight - noteHeight - SAFE_MARGIN) / containerHeight) * 100;

      expect(rightOutOfBounds.xPercent).toBe(expectedMaxLeft);
      expect(rightOutOfBounds.yPercent).toBe(expectedMaxTop);

      // Test valid inside position
      const validInside = computeClampedPosition(300, 200);
      expect(validInside.xPercent).toBe((300 / containerWidth) * 100);
      expect(validInside.yPercent).toBe((200 / containerHeight) * 100);
    });
  });

  describe('4. Sticky Note Operations & Content Integrity', () => {
    it('should allow editing note title and content while preserving position', async () => {
      const note: StickyNote = {
        id: 'note-edit-test',
        title: 'TAG',
        content: 'Original Content',
        type: 'personal',
        position: { xPercent: 12, yPercent: 45 },
        zIndex: 30,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      await storage.set('stickyNotes', [note]);

      // Edit content
      const edited: StickyNote = {
        ...note,
        title: 'UPDATED TAG',
        content: 'Updated Content here',
        updatedAt: new Date().toISOString()
      };
      await storage.set('stickyNotes', [edited]);

      const retrieved = (await storage.get('stickyNotes'))![0]!;
      expect(retrieved.title).toBe('UPDATED TAG');
      expect(retrieved.content).toBe('Updated Content here');
      expect(retrieved.position).toEqual({ xPercent: 12, yPercent: 45 });
    });

    it('should toggle note completion status', async () => {
      const note: StickyNote = {
        id: 'note-complete-test',
        title: 'TASK',
        content: 'Finish review',
        type: 'mission',
        completed: false,
        position: DEFAULT_STICKY_NOTE_POSITION,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      await storage.set('stickyNotes', [note]);

      // Complete
      await storage.set('stickyNotes', [{ ...note, completed: true }]);
      let current = (await storage.get('stickyNotes'))![0]!;
      expect(current.completed).toBe(true);

      // Uncomplete
      await storage.set('stickyNotes', [{ ...note, completed: false }]);
      current = (await storage.get('stickyNotes'))![0]!;
      expect(current.completed).toBe(false);
    });

    it('should delete notes cleanly', async () => {
      const note1: StickyNote = {
        id: 'note-1',
        title: 'N1',
        content: 'First',
        type: 'personal',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      const note2: StickyNote = {
        id: 'note-2',
        title: 'N2',
        content: 'Second',
        type: 'personal',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      await storage.set('stickyNotes', [note1, note2]);

      // Delete note 1
      await storage.set('stickyNotes', [note2]);
      const remaining = await storage.get('stickyNotes');
      expect(remaining).toHaveLength(1);
      expect(remaining![0]!.id).toBe('note-2');
    });
  });

  describe('5. Storage Schema Validation with Sticky Notes', () => {
    it('should validate and preserve stickyNotes array with positions', () => {
      const rawData = {
        stickyNotes: [
          {
            id: 'valid-note-1',
            title: 'MISSION',
            content: 'Be relentless',
            type: 'mission',
            position: { xPercent: 10, yPercent: 20 },
            zIndex: 35
          }
        ]
      };

      const validated = validateStorageData(rawData);
      expect(validated.stickyNotes).toBeDefined();
      expect(validated.stickyNotes).toHaveLength(1);
      expect(validated.stickyNotes![0]!.id).toBe('valid-note-1');
      expect(validated.stickyNotes![0]!.position).toEqual({ xPercent: 10, yPercent: 20 });
    });

    it('should fallback to empty array when stickyNotes is corrupted or missing', () => {
      const validatedNull = validateStorageData({ stickyNotes: null });
      expect(validatedNull.stickyNotes).toEqual([]);

      const validatedNotArray = validateStorageData({ stickyNotes: 'corrupted' as unknown });
      expect(validatedNotArray.stickyNotes).toEqual([]);
    });
  });

  describe('6. Premium Character-Themed Sticky Notes', () => {
    it('should derive correct cinematic theme for Batman', () => {
      const batman = BUILT_IN_PERSONAS.find((p) => p.id === 'batman')!;
      expect(batman).toBeDefined();

      const theme = deriveNoteTheme(batman);

      expect(theme.id).toBe('batman');
      expect(theme.name).toBe('Gotham Tactical Carbon');
      expect(theme.badgeLabel).toBe('GOTHAM ARCHIVE');
      expect(theme.watermarkType).toBe('bat');
      expect(theme.fastenerType).toBe('industrial_tape');
      expect(theme.textColor).toBe('#f1f5f9');
    });

    it('should derive correct cinematic theme for Superman', () => {
      const superman = BUILT_IN_PERSONAS.find((p) => p.id === 'superman')!;
      expect(superman).toBeDefined();

      const theme = deriveNoteTheme(superman);

      expect(theme.id).toBe('superman');
      expect(theme.name).toBe('Metropolis Heroic Steel');
      expect(theme.badgeLabel).toBe('METROPOLIS DISPATCH');
      expect(theme.watermarkType).toBe('shield');
      expect(theme.fastenerType).toBe('heroic_clip');
      expect(theme.accent).toBe('#eab308');
    });

    it('should derive correct vintage theme for Thomas Shelby', () => {
      const shelby = BUILT_IN_PERSONAS.find((p) => p.id === 'thomas-shelby')!;
      expect(shelby).toBeDefined();

      const theme = deriveNoteTheme(shelby);

      expect(theme.id).toBe('thomas-shelby');
      expect(theme.name).toBe('Garrison Vintage Parchment');
      expect(theme.badgeLabel).toBe('SHELBY CO. LTD.');
      expect(theme.watermarkType).toBe('razor');
      expect(theme.fastenerType).toBe('vintage_brass_clip');
      expect(theme.accent).toBe('#d4a373');
      expect(theme.textColor).toBe('#faedcd');
    });

    it('should derive correct luxury noir theme for John Wick', () => {
      const wick = BUILT_IN_PERSONAS.find((p) => p.id === 'john-wick')!;
      expect(wick).toBeDefined();

      const theme = deriveNoteTheme(wick);

      expect(theme.id).toBe('john-wick');
      expect(theme.name).toBe('Continental Obsidian Noir');
      expect(theme.badgeLabel).toBe('CONTINENTAL DOSSIER');
      expect(theme.watermarkType).toBe('continental');
      expect(theme.fastenerType).toBe('continental_seal');
      expect(theme.accent).toBe('#dfb15b');
    });

    it('should derive correct themes for Anime characters (Naruto & Goku)', () => {
      const naruto = BUILT_IN_PERSONAS.find((p) => p.id === 'naruto')!;
      const goku = BUILT_IN_PERSONAS.find((p) => p.id === 'goku')!;
      expect(naruto).toBeDefined();
      expect(goku).toBeDefined();

      const narutoTheme = deriveNoteTheme(naruto);
      expect(narutoTheme.watermarkType).toBe('leaf');
      expect(narutoTheme.badgeLabel).toBe('KONOHA SCROLL');
      expect(narutoTheme.fastenerType).toBe('shinobi_cloth_tape');
      expect(narutoTheme.accent).toBe('#f97316');

      const gokuTheme = deriveNoteTheme(goku);
      expect(gokuTheme.watermarkType).toBe('dragon');
      expect(gokuTheme.badgeLabel).toBe('KAME TRAINING LOG');
      expect(gokuTheme.fastenerType).toBe('gi_woven_strip');
      expect(gokuTheme.accent).toBe('#f59e0b');
    });

    it('should gracefully handle custom or unmapped personas with dynamic fallback', () => {
      const customPersona = {
        id: 'user-custom-hero',
        displayName: 'Shadow Blade',
        theme: {
          colors: {
            accent: '#10b981',
            border: 'rgba(16, 185, 129, 0.3)',
            cardBg: 'rgba(10, 20, 15, 0.95)'
          },
          typography: {
            fontFamilyHeading: 'CustomHeadingFont',
            fontFamilyBody: 'CustomBodyFont'
          }
        }
      };

      const theme = deriveNoteTheme(customPersona);
      expect(theme.id).toBe('user-custom-hero');
      expect(theme.accent).toBe('#10b981');
      expect(theme.badgeLabel).toBe('SHADOW BLADE NOTE');
      expect(theme.watermarkType).toBe('monogram');
      expect(theme.fastenerType).toBe('minimal_satin_strip');
      expect(theme.titleFont).toBe('CustomHeadingFont');
    });

    it('should preserve note content, position and status when switching personas', async () => {
      const batman = BUILT_IN_PERSONAS.find((p) => p.id === 'batman')!;
      const superman = BUILT_IN_PERSONAS.find((p) => p.id === 'superman')!;

      // User creates note under Batman
      const initialNote: StickyNote = {
        id: 'note-persisted-across-characters',
        title: 'TACTICAL OBJECTIVE',
        content: 'Establish secure perimeter by 2100 hours',
        type: 'mission',
        position: { xPercent: 22, yPercent: 44 },
        completed: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      await storage.set('stickyNotes', [initialNote]);

      // 1. View under Batman
      const batmanTheme = deriveNoteTheme(batman);
      expect(batmanTheme.badgeLabel).toBe('GOTHAM ARCHIVE');

      // 2. User switches to Superman
      const supermanTheme = deriveNoteTheme(superman);
      expect(supermanTheme.badgeLabel).toBe('METROPOLIS DISPATCH');

      // 3. Verify the stored note retains EXACT content, position and completed status
      const retrieved = (await storage.get('stickyNotes'))![0]!;
      expect(retrieved.id).toBe('note-persisted-across-characters');
      expect(retrieved.title).toBe('TACTICAL OBJECTIVE');
      expect(retrieved.content).toBe('Establish secure perimeter by 2100 hours');
      expect(retrieved.position).toEqual({ xPercent: 22, yPercent: 44 });
      expect(retrieved.completed).toBe(true);
    });
  });
});
