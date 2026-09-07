import { describe, it, expect, beforeEach } from 'vitest';
import { PersonaRegistry } from '../src/features/persona/services/personaRegistry';
import type { PersonaDefinition } from '../src/core/types/persona';

describe('PersonaRegistry', () => {
  let registry: PersonaRegistry;

  beforeEach(() => {
    registry = new PersonaRegistry();
  });

  it('should initialize with the core built-in archetypes', () => {
    const personas = registry.getAll();
    expect(personas.length).toBeGreaterThanOrEqual(4);

    const ids = personas.map((p) => p.id);
    expect(ids).toContain('vigilante');
    expect(ids).toContain('stoic');
    expect(ids).toContain('strategist');
    expect(ids).toContain('ronin');
  });

  it('should get persona by ID correctly', () => {
    const stoic = registry.getById('stoic');
    expect(stoic).toBeDefined();
    expect(stoic?.name).toBe('The Stoic');
    expect(stoic?.category).toBe('ORIGINAL_ARCHETYPE');
    expect(stoic?.traits.length).toBeGreaterThan(0);
  });

  it('should return default persona as The Vigilante', () => {
    const def = registry.getDefault();
    expect(def.id).toBe('vigilante');
  });

  it('should allow registering new custom or external personas dynamically', () => {
    const custom: PersonaDefinition = {
      id: 'custom-monk',
      name: 'The Ascetic Monk',
      displayName: 'The Monk',
      archetype: 'Inner Silence',
      tagline: 'Quiet the mind, find the universe.',
      description: 'A persona of absolute quietude and detachment.',
      category: 'USER_CREATED',
      traits: [{ name: 'Stillness', value: 99 }],
      principles: [
        { id: 'p1', statement: 'Silence speaks.', category: 'discipline' }
      ],
      quotes: [{ id: 'q1', quote: 'Be still.', authorOrSource: 'Monk' }],
      greetings: {
        morning: ['Silence.'],
        afternoon: ['Peace.'],
        evening: ['Breathe.'],
        night: ['Rest.']
      },
      theme: {
        id: 'theme-monk',
        name: 'Monk Bamboo',
        mode: 'dark',
        colors: {
          bgPrimary: 'oklch(0.12 0.01 100)',
          bgSecondary: 'oklch(0.16 0.01 100)',
          bgHover: 'oklch(0.20 0.01 100)',
          textPrimary: 'oklch(0.95 0.01 100)',
          textSecondary: 'oklch(0.70 0.01 100)',
          accent: 'oklch(0.70 0.15 130)',
          accentGlow: 'oklch(0.70 0.15 130 / 0.2)',
          border: 'oklch(1 0 0 / 0.08)'
        },
        typography: {
          fontFamilyHeading: 'sans-serif',
          fontFamilyBody: 'sans-serif',
          fontFamilyMono: 'monospace'
        },
        borderRadius: 'md',
        ambientGlowIntensity: 0.1,
        grainOpacity: 0.02
      },
      defaultMissions: [
        { title: 'Meditate 20 mins', category: 'discipline', xpReward: 50 }
      ],
      progressionConfig: { rankTitles: ['Novice', 'Monk'] },
      isCustom: true
    };

    const initialCount = registry.getAll().length;
    registry.register(custom);
    expect(registry.has('custom-monk')).toBe(true);
    expect(registry.getById('custom-monk')?.name).toBe('The Ascetic Monk');
    expect(registry.getAll().length).toBe(initialCount + 1);
  });

  it('should filter personas by category', () => {
    const originalArchetypes = registry.getByCategory('ORIGINAL_ARCHETYPE');
    expect(originalArchetypes.length).toBe(4);

    const userCreated = registry.getByCategory('USER_CREATED');
    expect(userCreated.length).toBe(0);
  });
});
