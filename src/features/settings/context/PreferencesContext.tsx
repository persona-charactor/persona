import { createContext, useContext, useEffect, useState, useMemo, useCallback, type ReactNode } from 'react';
import type {
  UserPreferences,
  AppearancePreferences,
  DashboardPreferences,
  SearchPreferences,
  ClockPreferences,
  QuickLinksPreferences,
  MissionPreferences,
  ProgressionPreferences,
  AccessibilityPreferences,
  AdaptivePreferences,
  PresentationPreset
} from '../../../core/types/preferences';
import type { LocalProfile } from '../../../core/types/profile';
import { DEFAULT_PREFERENCES, DEFAULT_PROFILE } from '../../../core/constants/defaults';
import { getPreferencesService, PreferencesService } from '../../../core/profile/preferencesService';
import { getStorageService } from '../../../core/storage/storageService';

export interface PreferencesContextValue {
  preferences: UserPreferences;
  profile: LocalProfile;
  isLoading: boolean;
  updateAppearance: (partial: Partial<AppearancePreferences>) => Promise<void>;
  updateDashboard: (partial: Partial<DashboardPreferences>) => Promise<void>;
  updateSearch: (partial: Partial<SearchPreferences>) => Promise<void>;
  updateClock: (partial: Partial<ClockPreferences>) => Promise<void>;
  updateQuickLinks: (partial: Partial<QuickLinksPreferences>) => Promise<void>;
  updateMissions: (partial: Partial<MissionPreferences>) => Promise<void>;
  updateProgression: (partial: Partial<ProgressionPreferences>) => Promise<void>;
  updateAccessibility: (partial: Partial<AccessibilityPreferences>) => Promise<void>;
  updateAdaptive: (partial: Partial<AdaptivePreferences>) => Promise<void>;
  applyPreset: (preset: PresentationPreset) => Promise<void>;
  resetSection: (section: keyof Omit<UserPreferences, 'version'>) => Promise<void>;
  resetAllPreferences: () => Promise<void>;
  updateProfile: (partial: Partial<LocalProfile>) => Promise<void>;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({
  children,
  service
}: {
  children: ReactNode;
  service?: PreferencesService;
}) {
  const prefsService = useMemo(() => service || getPreferencesService(), [service]);
  const storage = useMemo(() => getStorageService(), []);

  const [preferences, setPreferences] = useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [profile, setProfile] = useState<LocalProfile>(DEFAULT_PROFILE);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initialize and subscribe
  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      try {
        const [loadedPrefs, loadedProfile] = await Promise.all([
          prefsService.getPreferences(),
          prefsService.getProfile()
        ]);
        if (isMounted) {
          setPreferences(loadedPrefs);
          setProfile(loadedProfile);
        }
      } catch (err) {
        console.error('Failed to load user preferences or profile:', err);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadData();

    // Multi-tab synchronization
    const unsubscribe = storage.subscribe((changes) => {
      if (changes.preferences) {
        setPreferences(changes.preferences);
      }
      if (changes.profile) {
        setProfile(changes.profile);
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [prefsService, storage]);

  const updateAppearance = useCallback(
    async (partial: Partial<AppearancePreferences>) => {
      const updated = await prefsService.updateAppearance(partial);
      setPreferences(updated);
    },
    [prefsService]
  );

  const updateDashboard = useCallback(
    async (partial: Partial<DashboardPreferences>) => {
      const updated = await prefsService.updateDashboard(partial);
      setPreferences(updated);
    },
    [prefsService]
  );

  const updateSearch = useCallback(
    async (partial: Partial<SearchPreferences>) => {
      const updated = await prefsService.updateSearch(partial);
      setPreferences(updated);
    },
    [prefsService]
  );

  const updateClock = useCallback(
    async (partial: Partial<ClockPreferences>) => {
      const updated = await prefsService.updateClock(partial);
      setPreferences(updated);
    },
    [prefsService]
  );

  const updateQuickLinks = useCallback(
    async (partial: Partial<QuickLinksPreferences>) => {
      const updated = await prefsService.updateQuickLinks(partial);
      setPreferences(updated);
    },
    [prefsService]
  );

  const updateMissions = useCallback(
    async (partial: Partial<MissionPreferences>) => {
      const updated = await prefsService.updateMissions(partial);
      setPreferences(updated);
    },
    [prefsService]
  );

  const updateProgression = useCallback(
    async (partial: Partial<ProgressionPreferences>) => {
      const updated = await prefsService.updateProgression(partial);
      setPreferences(updated);
    },
    [prefsService]
  );

  const updateAccessibility = useCallback(
    async (partial: Partial<AccessibilityPreferences>) => {
      const updated = await prefsService.updateAccessibility(partial);
      setPreferences(updated);
    },
    [prefsService]
  );

  const updateAdaptive = useCallback(
    async (partial: Partial<AdaptivePreferences>) => {
      const updated = await prefsService.updateAdaptive(partial);
      setPreferences(updated);
    },
    [prefsService]
  );

  const applyPreset = useCallback(
    async (preset: PresentationPreset) => {
      let appearancePresetOverrides: Partial<AppearancePreferences> = { preset };
      let dashboardOverrides: Partial<DashboardPreferences> = {};
      let accessibilityOverrides: Partial<AccessibilityPreferences> = {};

      switch (preset) {
        case 'pure':
          appearancePresetOverrides = {
            preset: 'pure',
            environmentIntensity: 'subtle',
            surfaceOpacity: 'solid',
            vignetteStrength: 'none',
            accentIntensity: 'subtle'
          };
          accessibilityOverrides = { motion: 'reduced' };
          break;
        case 'cinematic':
          appearancePresetOverrides = {
            preset: 'cinematic',
            environmentIntensity: 'immersive',
            surfaceOpacity: 'translucent',
            vignetteStrength: 'cinematic',
            accentIntensity: 'vibrant'
          };
          accessibilityOverrides = { motion: 'expressive' };
          break;
        case 'focus':
          appearancePresetOverrides = {
            preset: 'focus',
            environmentIntensity: 'subtle',
            surfaceOpacity: 'medium',
            vignetteStrength: 'subtle'
          };
          dashboardOverrides = {
            showQuickLinks: false,
            showPrinciples: false
          };
          accessibilityOverrides = { motion: 'normal' };
          break;
        case 'retro':
          appearancePresetOverrides = {
            preset: 'retro',
            environmentIntensity: 'balanced',
            surfaceOpacity: 'medium',
            accentIntensity: 'vibrant'
          };
          accessibilityOverrides = { soundEffects: true };
          break;
      }

      await Promise.all([
        prefsService.updateAppearance(appearancePresetOverrides),
        Object.keys(dashboardOverrides).length > 0 ? prefsService.updateDashboard(dashboardOverrides) : Promise.resolve(),
        Object.keys(accessibilityOverrides).length > 0 ? prefsService.updateAccessibility(accessibilityOverrides) : Promise.resolve()
      ]);

      const refreshed = await prefsService.getPreferences();
      setPreferences(refreshed);
    },
    [prefsService]
  );

  const resetSection = useCallback(
    async (section: keyof Omit<UserPreferences, 'version'>) => {
      const updated = await prefsService.resetSection(section);
      setPreferences(updated);
    },
    [prefsService]
  );

  const resetAllPreferences = useCallback(async () => {
    const reset = await prefsService.resetAllPreferences();
    setPreferences(reset);
  }, [prefsService]);

  const updateProfile = useCallback(
    async (partial: Partial<LocalProfile>) => {
      const updated = await prefsService.updateProfile(partial);
      setProfile(updated);
    },
    [prefsService]
  );

  const value = useMemo<PreferencesContextValue>(
    () => ({
      preferences,
      profile,
      isLoading,
      updateAppearance,
      updateDashboard,
      updateSearch,
      updateClock,
      updateQuickLinks,
      updateMissions,
      updateProgression,
      updateAccessibility,
      updateAdaptive,
      applyPreset,
      resetSection,
      resetAllPreferences,
      updateProfile
    }),
    [
      preferences,
      profile,
      isLoading,
      updateAppearance,
      updateDashboard,
      updateSearch,
      updateClock,
      updateQuickLinks,
      updateMissions,
      updateProgression,
      updateAccessibility,
      updateAdaptive,
      applyPreset,
      resetSection,
      resetAllPreferences,
      updateProfile
    ]
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences(): PreferencesContextValue {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error('usePreferences must be used within a PreferencesProvider');
  }
  return context;
}
