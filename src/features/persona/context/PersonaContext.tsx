import { createContext, useContext, useEffect, useState, useMemo, type ReactNode } from 'react';
import type { PersonaDefinition } from '../../../core/types/persona';
import { getPersonaRegistry } from '../services/personaRegistry';
import { getStorageService } from '../../../core/storage/storageService';
import { applyThemeTokens } from '../../theme/themeEngine';

export interface PersonaContextValue {
  currentPersona: PersonaDefinition;
  availablePersonas: PersonaDefinition[];
  setPersonaId: (id: string) => Promise<void>;
  resetPersona: () => Promise<void>;
  isLoading: boolean;
}

const PersonaContext = createContext<PersonaContextValue | null>(null);

export function PersonaProvider({
  children,
  initialPersona
}: {
  children: ReactNode;
  initialPersona?: PersonaDefinition;
}) {
  const registry = getPersonaRegistry();
  const fallback = useMemo(
    () => initialPersona || registry.getById('batman') || registry.getDefault(),
    [initialPersona, registry]
  );

  const [currentPersona, setCurrentPersona] = useState<PersonaDefinition>(fallback);
  const [availablePersonas] = useState<PersonaDefinition[]>(() => registry.getAll());
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initialize from storage
  useEffect(() => {
    const storage = getStorageService();
    let isMounted = true;

    async function loadActivePersona() {
      try {
        const storedId = await storage.get('activePersonaId');
        if (storedId && isMounted) {
          // If stored persona is a legacy original archetype, migrate cleanly to 'batman'
          const effectiveId = ['vigilante', 'stoic', 'strategist', 'ronin'].includes(storedId)
            ? 'batman'
            : storedId;
          const matched = registry.getById(effectiveId);
          if (matched) {
            setCurrentPersona(matched);
            applyThemeTokens(matched.theme);
          } else {
            applyThemeTokens(fallback.theme);
          }
        } else {
          applyThemeTokens(fallback.theme);
        }
      } catch (err) {
        console.error('Failed to load active persona from storage:', err);
        applyThemeTokens(fallback.theme);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadActivePersona();

    // Reactive sync across tabs
    const unsubscribe = storage.subscribe((changes) => {
      if (changes.activePersonaId) {
        const matched = registry.getById(changes.activePersonaId);
        if (matched) {
          setCurrentPersona(matched);
          applyThemeTokens(matched.theme);
        }
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [registry, fallback]);

  const setPersonaId = async (id: string): Promise<void> => {
    const matched = registry.getById(id);
    if (!matched) {
      console.warn(`Persona ID "${id}" not found in registry.`);
      return;
    }

    setCurrentPersona(matched);
    applyThemeTokens(matched.theme);

    try {
      const storage = getStorageService();
      await storage.set('activePersonaId', id);
    } catch (err) {
      console.error(`Failed to persist activePersonaId "${id}":`, err);
    }
  };

  const resetPersona = async (): Promise<void> => {
    const def = registry.getDefault();
    await setPersonaId(def.id);
  };

  const value = useMemo<PersonaContextValue>(
    () => ({
      currentPersona,
      availablePersonas,
      setPersonaId,
      resetPersona,
      isLoading
    }),
    [currentPersona, availablePersonas, isLoading]
  );

  return <PersonaContext.Provider value={value}>{children}</PersonaContext.Provider>;
}

export function usePersona(): PersonaContextValue {
  const context = useContext(PersonaContext);
  if (!context) {
    throw new Error('usePersona must be used within a PersonaProvider');
  }
  return context;
}
