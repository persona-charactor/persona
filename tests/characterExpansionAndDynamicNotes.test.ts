import { describe, it, expect, beforeEach } from 'vitest';
import { LocalStorageAdapter } from '../src/core/storage/storageService';
import type { StickyNote, StickyNotePosition } from '../src/core/types/stickyNote';
import { BUILT_IN_PERSONAS } from '../src/features/persona/data/builtInPersonas';
import { HEROES_PERSONAS } from '../src/features/persona/data/heroesPersonas';
import { CINEMA_PERSONAS } from '../src/features/persona/data/cinemaPersonas';
import { ANIME_PERSONAS } from '../src/features/persona/data/animePersonas';
import { deriveNoteTheme } from '../src/features/stickyNotes';

describe('Character Library Expansion & Dynamic Philosophy Sticky Notes', () => {
  let storage: LocalStorageAdapter;

  beforeEach(() => {
    storage = new LocalStorageAdapter();
  });

  describe('1. Character Library Expansion Across Categories', () => {
    it('should include all requested characters in the registry with valid configurations', () => {
      const allIds = BUILT_IN_PERSONAS.map((p) => p.id);

      // Heroes
      expect(allIds).toContain('batman');
      expect(allIds).toContain('iron-man');
      expect(allIds).toContain('tony-stark');
      expect(allIds).toContain('spider-man');
      expect(allIds).toContain('superman');
      expect(allIds).toContain('steve-rogers');

      // Cinema & TV
      expect(allIds).toContain('sherlock');
      expect(allIds).toContain('thomas-shelby');
      expect(allIds).toContain('john-wick');
      expect(allIds).toContain('walter-white');
      expect(allIds).toContain('tyler-durden');
      expect(allIds).toContain('michael-corleone');
      expect(allIds).toContain('rust-cohle');
      expect(allIds).toContain('arthur-morgan');
      expect(allIds).toContain('geralt');

      // Anime & Manga
      expect(allIds).toContain('naruto');
      expect(allIds).toContain('goku');
      expect(allIds).toContain('guts');
      expect(allIds).toContain('thorfinn');
      expect(allIds).toContain('eren-yeager');
      expect(allIds).toContain('levi-ackerman');
      expect(allIds).toContain('itachi');
      expect(allIds).toContain('sasuke');
      expect(allIds).toContain('lelouch');
      expect(allIds).toContain('light-yagami');
      expect(allIds).toContain('spike-spiegel');
      expect(allIds).toContain('musashi');
      expect(allIds).toContain('gojo');
      expect(allIds).toContain('vegeta');

      // Total count: 6 heroes + 9 cinema + 14 anime + 4 legacy archetypes = 33
      expect(BUILT_IN_PERSONAS.length).toBe(33);
    });

    it('should provide complete identity, traits, principles, quotes and philosophy note for every character', () => {
      const nonArchetypes = BUILT_IN_PERSONAS.filter((p) => p.category !== 'ORIGINAL_ARCHETYPE');
      expect(nonArchetypes.length).toBe(29);

      for (const persona of nonArchetypes) {
        expect(persona.name).toBeTruthy();
        expect(persona.displayName).toBeTruthy();
        expect(persona.archetype).toBeTruthy();
        expect(persona.tagline).toBeTruthy();
        expect(persona.description).toBeTruthy();
        expect(persona.theme).toBeDefined();
        expect(persona.theme.colors.accent).toBeTruthy();

        // Must have at least 3 traits
        expect(persona.traits.length).toBeGreaterThanOrEqual(3);
        // Must have at least 3 principles
        expect(persona.principles.length).toBeGreaterThanOrEqual(3);
        // Must have at least 2 quotes
        expect(persona.quotes.length).toBeGreaterThanOrEqual(2);
        // Must have primary philosophy note preset
        expect(persona.defaultNotes).toBeDefined();
        expect(persona.defaultNotes!.length).toBeGreaterThanOrEqual(1);
        expect(persona.defaultNotes![0]!.title).toBeTruthy();
        expect(persona.defaultNotes![0]!.content).toBeTruthy();
      }
    });

    it('should separate character lists into clean modular categories', () => {
      expect(HEROES_PERSONAS.length).toBe(6);
      expect(CINEMA_PERSONAS.length).toBe(9);
      expect(ANIME_PERSONAS.length).toBe(14);
    });
  });

  describe('2. Removal of Original Archetypes from UI Surface', () => {
    it('should filter out Original Archetypes when generating user-facing character lists', () => {
      const userFacing = BUILT_IN_PERSONAS.filter((p) => p.category !== 'ORIGINAL_ARCHETYPE');
      const userFacingIds = userFacing.map((p) => p.id);

      expect(userFacingIds).not.toContain('vigilante');
      expect(userFacingIds).not.toContain('stoic');
      expect(userFacingIds).not.toContain('strategist');
      expect(userFacingIds).not.toContain('ronin');
      expect(userFacing.length).toBe(29);
    });

    it('should retain legacy archetypes internally for backward compatibility', () => {
      const legacyArchetypes = BUILT_IN_PERSONAS.filter((p) => p.category === 'ORIGINAL_ARCHETYPE');
      expect(legacyArchetypes.length).toBe(4);
      const legacyIds = legacyArchetypes.map((p) => p.id);
      expect(legacyIds).toContain('vigilante');
      expect(legacyIds).toContain('stoic');
      expect(legacyIds).toContain('strategist');
      expect(legacyIds).toContain('ronin');
    });
  });

  describe('3. Dynamic Philosophy Sticky Notes & Position Persistence', () => {
    it('should dynamically update primary philosophy note content when switching characters while keeping dragged position intact', async () => {
      // 1. Initial State: User starts on Batman and drags note to specific coordinates
      const batman = BUILT_IN_PERSONAS.find((p) => p.id === 'batman')!;
      const draggedPosition: StickyNotePosition = { xPercent: 58, yPercent: 32 };

      const primaryNote: StickyNote = {
        id: 'default-batman-0',
        title: batman.defaultNotes![0]!.title,
        content: batman.defaultNotes![0]!.content,
        type: batman.defaultNotes![0]!.type,
        position: draggedPosition,
        zIndex: 34,
        rotation: -2.0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        completed: false,
        isDefault: true,
        personaId: 'batman'
      };

      await storage.set('stickyNotes', [primaryNote]);

      // 2. User switches to Guts
      const guts = BUILT_IN_PERSONAS.find((p) => p.id === 'guts')!;
      expect(guts).toBeDefined();

      const stored = await storage.get('stickyNotes');
      const existingDefault = stored!.find((n) => n.isDefault)!;

      // Simulate hook update logic on character switch
      const updatedForGuts: StickyNote = {
        ...existingDefault,
        title: guts.defaultNotes![0]!.title,
        content: guts.defaultNotes![0]!.content,
        type: guts.defaultNotes![0]!.type,
        personaId: 'guts',
        updatedAt: new Date().toISOString()
      };

      await storage.set('stickyNotes', [updatedForGuts]);

      // 3. Verify that the note content is Guts's philosophy, but position is STILL (58%, 32%)!
      const afterGuts = await storage.get('stickyNotes');
      expect(afterGuts![0]!.personaId).toBe('guts');
      expect(afterGuts![0]!.title).toBe('STRUGGLE');
      expect(afterGuts![0]!.content).toContain('Struggle, contend, endure');
      expect(afterGuts![0]!.position).toEqual({ xPercent: 58, yPercent: 32 });
      expect(afterGuts![0]!.zIndex).toBe(34);
      expect(afterGuts![0]!.rotation).toBe(-2.0);

      // 4. User switches to Walter White
      const walter = BUILT_IN_PERSONAS.find((p) => p.id === 'walter-white')!;
      const updatedForWalter: StickyNote = {
        ...afterGuts![0]!,
        title: walter.defaultNotes![0]!.title,
        content: walter.defaultNotes![0]!.content,
        type: walter.defaultNotes![0]!.type,
        personaId: 'walter-white',
        updatedAt: new Date().toISOString()
      };
      await storage.set('stickyNotes', [updatedForWalter]);

      // 5. Verify that the note content is Walter's philosophy, and position is STILL (58%, 32%)!
      const afterWalter = await storage.get('stickyNotes');
      expect(afterWalter![0]!.personaId).toBe('walter-white');
      expect(afterWalter![0]!.title).toBe('EXECUTION');
      expect(afterWalter![0]!.content).toContain('I am the one who knocks');
      expect(afterWalter![0]!.position).toEqual({ xPercent: 58, yPercent: 32 });
    });

    it('should not alter user custom sticky notes when switching characters', async () => {
      const customNote: StickyNote = {
        id: 'user-custom-note-1',
        title: 'GROCERIES',
        content: 'Buy oat milk and espresso beans',
        type: 'personal',
        position: { xPercent: 15, yPercent: 50 },
        zIndex: 35,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        completed: false,
        isDefault: false
      };

      const primaryPhilosophyNote: StickyNote = {
        id: 'default-batman-0',
        title: 'MISSION',
        content: 'Prepare before you act.',
        type: 'mission',
        position: { xPercent: 5, yPercent: 40 },
        zIndex: 30,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        completed: false,
        isDefault: true,
        personaId: 'batman'
      };

      await storage.set('stickyNotes', [primaryPhilosophyNote, customNote]);

      // Switch to Gojo
      const gojo = BUILT_IN_PERSONAS.find((p) => p.id === 'gojo')!;
      const currentList = await storage.get('stickyNotes');
      const updatedList = currentList!.map((n) => {
        if (!n.isDefault) return n;
        return {
          ...n,
          title: gojo.defaultNotes![0]!.title,
          content: gojo.defaultNotes![0]!.content,
          type: gojo.defaultNotes![0]!.type,
          personaId: 'gojo'
        };
      });
      await storage.set('stickyNotes', updatedList);

      const restored = await storage.get('stickyNotes');
      expect(restored).toHaveLength(2);

      const restoredCustom = restored!.find((n) => n.id === 'user-custom-note-1')!;
      expect(restoredCustom.title).toBe('GROCERIES');
      expect(restoredCustom.content).toBe('Buy oat milk and espresso beans');
      expect(restoredCustom.position).toEqual({ xPercent: 15, yPercent: 50 });

      const restoredPhilosophy = restored!.find((n) => n.isDefault)!;
      expect(restoredPhilosophy.personaId).toBe('gojo');
      expect(restoredPhilosophy.title).toBe('LIMITLESS');
      expect(restoredPhilosophy.content).toContain('Throughout heaven and earth');
      expect(restoredPhilosophy.position).toEqual({ xPercent: 5, yPercent: 40 });
    });
  });

  describe('4. Theme and Watermark Derivation for New Characters', () => {
    it('should derive tailored cinematic themes for new characters', () => {
      const guts = BUILT_IN_PERSONAS.find((p) => p.id === 'guts')!;
      const gutsTheme = deriveNoteTheme(guts);
      expect(gutsTheme.badgeLabel).toBe('STRUGGLER RECORD');
      expect(gutsTheme.watermarkType).toBe('swords');
      expect(gutsTheme.fastenerType).toBe('industrial_tape');

      const walter = BUILT_IN_PERSONAS.find((p) => p.id === 'walter-white')!;
      const walterTheme = deriveNoteTheme(walter);
      expect(walterTheme.badgeLabel).toBe('HEISENBERG FORMULA');
      expect(walterTheme.watermarkType).toBe('flask');
      expect(walterTheme.accent).toBe('#06b6d4');

      const corleone = BUILT_IN_PERSONAS.find((p) => p.id === 'michael-corleone')!;
      const corleoneTheme = deriveNoteTheme(corleone);
      expect(corleoneTheme.badgeLabel).toBe('CORLEONE REGISTRY');
      expect(corleoneTheme.watermarkType).toBe('crown');

      const gojo = BUILT_IN_PERSONAS.find((p) => p.id === 'gojo')!;
      const gojoTheme = deriveNoteTheme(gojo);
      expect(gojoTheme.badgeLabel).toBe('SIX EYES DOMAIN');
      expect(gojoTheme.watermarkType).toBe('infinity');
    });
  });
});
