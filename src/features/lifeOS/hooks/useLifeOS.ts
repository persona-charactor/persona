import { useState, useEffect, useCallback } from 'react';
import { getApiClient } from '../../../core/api/apiClient';
import { getStorageService } from '../../../core/storage/storageService';
import type {
  CommandCenterSnapshot,
  CreateVisionInput,
  UpdateVisionInput,
  CreateReflectionInput
} from '../../../core/types/lifeOS';

export function useLifeOS() {
  const [snapshot, setSnapshot] = useState<CommandCenterSnapshot | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSnapshot = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const client = getApiClient();
      const data = await client.getCommandCenterSnapshot();
      setSnapshot(data);
      // Cache locally for offline resilience
      const storage = getStorageService();
      await storage.set('life_os_snapshot' as any, data as any);
    } catch (err) {
      // Offline fallback: load from local cache or build baseline
      const storage = getStorageService();
      const cached = (await storage.get('life_os_snapshot' as any)) as CommandCenterSnapshot | null;
      if (cached) {
        setSnapshot(cached);
      } else {
        // Construct clean baseline snapshot
        setSnapshot({
          nextMove: null,
          dailyPlan: null,
          vision: null,
          lifeAreas: [],
          scoreboard: {
            goalProgress: { activeGoals: 0, totalMilestones: 0, completedMilestones: 0, completionRate: 0, label: 'No Active Goals' },
            habitConsistency: { activeHabits: 0, consistencyRate: 0, averageStreak: 0, label: 'No Active Habits' },
            executionCadence: { weeklyMissionsCompleted: 0, completionRate: 0, totalXp: 0, level: 1, label: 'Standby' },
            lifeAreaBalance: { distribution: {}, balanceRating: 'focused', label: 'Balanced' },
            momentum: { trend: 'steady', velocityScore: 50, label: 'Steady Cadence' }
          },
          journey: { timeframes: [], totalHighlights: 0 }
        });
      }
      setError(err instanceof Error ? err.message : 'Failed to fetch Life OS snapshot');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSnapshot();
  }, [fetchSnapshot]);

  const executeNextMoveAction = useCallback(
    async (
      action: 'do_it' | 'snooze' | 'change' | 'dismiss',
      params: { milestoneId?: string; snoozeMinutes?: number } = {}
    ) => {
      try {
        const client = getApiClient();
        await client.executeNextMoveAction(action, params);
        await fetchSnapshot();
      } catch (err) {
        console.error('Failed to execute next move action:', err);
        // Optimistic local update
        if (action === 'dismiss' || action === 'snooze') {
          setSnapshot((prev) => (prev ? { ...prev, nextMove: null } : null));
        }
      }
    },
    [fetchSnapshot]
  );

  const saveVision = useCallback(
    async (input: CreateVisionInput | UpdateVisionInput) => {
      try {
        const client = getApiClient();
        const res = await client.saveVision(input);
        setSnapshot((prev) => (prev ? { ...prev, vision: res.vision } : null));
      } catch (err) {
        console.error('Failed to save vision:', err);
      }
    },
    []
  );

  const saveReflection = useCallback(
    async (input: CreateReflectionInput) => {
      try {
        const client = getApiClient();
        const res = await client.saveReflection(input);
        setSnapshot((prev) => {
          if (!prev) return null;
          const list = prev.reflections || [];
          return {
            ...prev,
            reflections: [res.reflection, ...list.filter((r) => r.periodKey !== input.periodKey)]
          };
        });
      } catch (err) {
        console.error('Failed to save reflection:', err);
      }
    },
    []
  );

  return {
    snapshot,
    nextMove: snapshot?.nextMove ?? null,
    isLoading,
    error,
    refresh: fetchSnapshot,
    executeNextMoveAction,
    executeAction: executeNextMoveAction,
    saveVision,
    saveReflection
  };
}
