import { useState, useEffect, useCallback } from 'react';
import { getStorageService } from '../../../core/storage/storageService';
import type { Mission, MissionCategory } from '../../../core/types/mission';

function generateId(): string {
  return `mission-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export interface UseMissionsOptions {
  personaId: string;
}

export interface UseMissionsReturn {
  missions: Mission[];
  addMission: (title: string, category?: MissionCategory) => Promise<void>;
  completeMission: (id: string) => Promise<void>;
  deleteMission: (id: string) => Promise<void>;
  clearCompleted: () => Promise<void>;
  isLoading: boolean;
}

export function useMissions({ personaId }: UseMissionsOptions): UseMissionsReturn {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const storage = getStorageService();

  // Load missions from storage on mount and subscribe to changes
  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        const stored = await storage.get('missions');
        if (isMounted) {
          // Filter to current persona's missions
          setMissions((stored ?? []).filter((m) => m.personaId === personaId));
        }
      } catch (err) {
        console.error('[useMissions] Failed to load missions:', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    load();

    const unsubscribe = storage.subscribe((changes) => {
      if (changes.missions !== undefined && isMounted) {
        setMissions((changes.missions ?? []).filter((m) => m.personaId === personaId));
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [personaId]); // eslint-disable-line react-hooks/exhaustive-deps

  const writeMissions = useCallback(
    async (updater: (prev: Mission[]) => Mission[]) => {
      // Read all missions (all personas) from storage, apply update for this persona
      const allMissions = (await storage.get('missions')) ?? [];
      const otherPersonaMissions = allMissions.filter((m) => m.personaId !== personaId);
      const currentMissions = allMissions.filter((m) => m.personaId === personaId);
      const updated = updater(currentMissions);
      await storage.set('missions', [...otherPersonaMissions, ...updated]);
      setMissions(updated);
    },
    [personaId] // eslint-disable-line react-hooks/exhaustive-deps
  );

  const addMission = useCallback(
    async (title: string, category: MissionCategory = 'focus') => {
      const newMission: Mission = {
        id: generateId(),
        title: title.trim(),
        category,
        completed: false,
        createdAt: new Date().toISOString(),
        xpReward: 50,
        personaId
      };
      await writeMissions((prev) => [newMission, ...prev]);
    },
    [personaId, writeMissions]
  );

  const completeMission = useCallback(
    async (id: string) => {
      await writeMissions((prev) =>
        prev.map((m) =>
          m.id === id
            ? { ...m, completed: !m.completed, completedAt: !m.completed ? new Date().toISOString() : undefined }
            : m
        )
      );
    },
    [writeMissions]
  );

  const deleteMission = useCallback(
    async (id: string) => {
      await writeMissions((prev) => prev.filter((m) => m.id !== id));
    },
    [writeMissions]
  );

  const clearCompleted = useCallback(async () => {
    await writeMissions((prev) => prev.filter((m) => !m.completed));
  }, [writeMissions]);

  return { missions, addMission, completeMission, deleteMission, clearCompleted, isLoading };
}
