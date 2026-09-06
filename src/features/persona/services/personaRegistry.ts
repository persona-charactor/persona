import type { PersonaCategory, PersonaDefinition } from '../../../core/types/persona';
import { BUILT_IN_PERSONAS } from '../data/builtInPersonas';

export class PersonaRegistry {
  private personas: Map<string, PersonaDefinition> = new Map();
  private defaultPersonaId: string = 'vigilante';

  constructor(initialPersonas: PersonaDefinition[] = BUILT_IN_PERSONAS) {
    this.registerMany(initialPersonas);
  }

  public getAll(): PersonaDefinition[] {
    return Array.from(this.personas.values());
  }

  public getById(id: string): PersonaDefinition | undefined {
    return this.personas.get(id);
  }

  public has(id: string): boolean {
    return this.personas.has(id);
  }

  public register(persona: PersonaDefinition): void {
    this.personas.set(persona.id, persona);
  }

  public registerMany(personas: PersonaDefinition[]): void {
    for (const p of personas) {
      this.register(p);
    }
  }

  public getByCategory(category: PersonaCategory): PersonaDefinition[] {
    return this.getAll().filter((p) => p.category === category);
  }

  public getDefault(): PersonaDefinition {
    const found = this.getById(this.defaultPersonaId);
    if (found) return found;

    const first = this.personas.values().next().value;
    if (first) return first;

    throw new Error('PersonaRegistry has zero registered personas.');
  }

  public setDefaultId(id: string): void {
    if (this.has(id)) {
      this.defaultPersonaId = id;
    }
  }
}

// Global registry singleton instance
let registryInstance: PersonaRegistry | null = null;

export function getPersonaRegistry(): PersonaRegistry {
  if (!registryInstance) {
    registryInstance = new PersonaRegistry();
  }
  return registryInstance;
}
