import type { PersonaDefinition } from '../../../core/types/persona';
import { HEROES_PERSONAS } from './heroesPersonas';
import { CINEMA_PERSONAS } from './cinemaPersonas';
import { ANIME_PERSONAS } from './animePersonas';
import { ARCHETYPE_PERSONAS } from './archetypePersonas';

/**
 * BUILT_IN_PERSONAS
 * Complete library of characters across Comics & Heroes, Cinema & TV, Anime & Manga,
 * and internal legacy archetypes for backwards compatibility.
 *
 * Index 0 remains Batman.
 */
export const BUILT_IN_PERSONAS: PersonaDefinition[] = [
  ...HEROES_PERSONAS,
  ...CINEMA_PERSONAS,
  ...ANIME_PERSONAS,
  ...ARCHETYPE_PERSONAS
];

export { HEROES_PERSONAS } from './heroesPersonas';
export { CINEMA_PERSONAS } from './cinemaPersonas';
export { ANIME_PERSONAS } from './animePersonas';
export { ARCHETYPE_PERSONAS } from './archetypePersonas';
