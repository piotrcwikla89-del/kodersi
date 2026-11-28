import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { AppState, Language, Profile, Screen } from '../types'
import {
  completeMission,
  getActiveProfile,
  loadState,
  recordMissionAttempt,
  resetProfileProgress,
  saveState,
} from '../storage/appStore'
import { t, type TranslationKey } from '../i18n/translations'

interface AppContextValue {
  state: AppState
  screen: Screen
  setScreen: (screen: Screen) => void
  activeWorldId: string | null
  setActiveWorldId: (id: string | null) => void
  activeMissionId: string | null
  setActiveMissionId: (id: string | null) => void
  language: Language
  setLanguage: (lang: Language) => void
  tr: (key: TranslationKey) => string
  activeProfile: Profile | null
  selectProfile: (id: string) => void
  updateActiveProfile: (updater: (p: Profile) => Profile) => void
  renameProfile: (id: string, name: string) => void
  updateProfileField: (id: string, patch: Partial<Profile>) => void
  setProfileLanguage: (id: string, lang: Language) => void
  setParentPin: (pin: string) => void
  setSoundEnabled: (enabled: boolean) => void
  resetProfile: (id: string) => void
  attemptMission: (missionId: string) => void
  finishMission: (
    missionId: string,
    stars: number,
    xp: number,
    blockCount: number,
  ) => string[]
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadState())
  const [screen, setScreen] = useState<Screen>('welcome')
  const [activeWorldId, setActiveWorldId] = useState<string | null>(null)
  const [activeMissionId, setActiveMissionId] = useState<string | null>(null)

  useEffect(() => {
    saveState(state)
  }, [state])

  const activeProfile = useMemo(() => getActiveProfile(state), [state])

  const language: Language =
    activeProfile?.language ?? state.settings.language

  const tr = useCallback(
    (key: TranslationKey) => t(language, key),
    [language],
  )

  const setLanguage = useCallback((lang: Language) => {
    setState((prev) => {
      if (prev.activeProfileId) {
        return {
          ...prev,
          settings: { ...prev.settings, language: lang },
          profiles: prev.profiles.map((p) =>
            p.id === prev.activeProfileId ? { ...p, language: lang } : p,
          ) as AppState['profiles'],
        }
      }
      return { ...prev, settings: { ...prev.settings, language: lang } }
    })
  }, [])

  const selectProfile = useCallback((id: string) => {
    setState((prev) => ({ ...prev, activeProfileId: id }))
    setScreen('map')
  }, [])

  const updateActiveProfile = useCallback((updater: (p: Profile) => Profile) => {
    setState((prev) => {
      if (!prev.activeProfileId) return prev
      return {
        ...prev,
        profiles: prev.profiles.map((p) =>
          p.id === prev.activeProfileId ? updater(p) : p,
        ) as AppState['profiles'],
      }
    })
  }, [])

  const renameProfile = useCallback((id: string, name: string) => {
    setState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === id ? { ...p, name: name.trim() || p.name } : p,
      ) as AppState['profiles'],
    }))
  }, [])

  const updateProfileField = useCallback((id: string, patch: Partial<Profile>) => {
    setState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === id ? { ...p, ...patch } : p,
      ) as AppState['profiles'],
    }))
  }, [])

  const setProfileLanguage = useCallback((id: string, lang: Language) => {
    setState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === id ? { ...p, language: lang } : p,
      ) as AppState['profiles'],
    }))
  }, [])

  const setParentPin = useCallback((pin: string) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, parentPin: pin },
    }))
  }, [])

  const setSoundEnabled = useCallback((enabled: boolean) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, soundEnabled: enabled },
    }))
  }, [])

  const resetProfile = useCallback((id: string) => {
    setState((prev) => resetProfileProgress(prev, id))
  }, [])

  const attemptMission = useCallback((missionId: string) => {
    setState((prev) => {
      if (!prev.activeProfileId) return prev
      return recordMissionAttempt(prev, prev.activeProfileId, missionId)
    })
  }, [])

  const finishMission = useCallback(
    (missionId: string, stars: number, xp: number, blockCount: number) => {
      let badges: string[] = []
      setState((prev) => {
        if (!prev.activeProfileId) return prev
        const result = completeMission(
          prev,
          prev.activeProfileId,
          missionId,
          stars,
          xp,
          blockCount,
        )
        badges = result.newBadges
        return result.state
      })
      return badges
    },
    [],
  )

  const value: AppContextValue = {
    state,
    screen,
    setScreen,
    activeWorldId,
    setActiveWorldId,
    activeMissionId,
    setActiveMissionId,
    language,
    setLanguage,
    tr,
    activeProfile,
    selectProfile,
    updateActiveProfile,
    renameProfile,
    updateProfileField,
    setProfileLanguage,
    setParentPin,
    setSoundEnabled,
    resetProfile,
    attemptMission,
    finishMission,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
