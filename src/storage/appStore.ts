import type { AppState, Language, Profile } from '../types'
import { evaluateNewBadges } from '../data/badges'

export const STORAGE_KEY = 'kodersi_app_v1'
export const DATA_VERSION = 2

function createProfile(
  id: string,
  name: string,
  characterId: string,
  robotId: string,
  language: Language,
): Profile {
  return {
    id,
    name,
    avatarId: characterId,
    characterId,
    robotId,
    language,
    xp: 0,
    stars: 0,
    unlockedWorlds: ['robotopia'],
    completedMissions: [],
    missionProgress: {},
    badges: [],
    lastActiveAt: null,
    createdAt: new Date().toISOString(),
  }
}

export function createDefaultState(): AppState {
  return {
    version: DATA_VERSION,
    settings: {
      language: 'pl',
      parentPin: '1234',
      soundEnabled: true,
    },
    profiles: [
      createProfile('profile-1', 'Iskierka', 'adventurer', 'leela', 'pl'),
      createProfile('profile-2', 'Zorza', 'witch', 'george', 'pl'),
    ],
    activeProfileId: null,
  }
}

function migrateProfile(p: Profile): Profile {
  return {
    ...p,
    characterId: p.characterId || (p.avatarId === 'avatar-2' ? 'witch' : 'adventurer'),
    robotId: p.robotId || (p.id === 'profile-2' ? 'george' : 'leela'),
    avatarId: p.avatarId || p.characterId || 'adventurer',
  }
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return createDefaultState()
    const parsed = JSON.parse(raw) as AppState
    if (!parsed || !Array.isArray(parsed.profiles) || parsed.profiles.length !== 2) {
      return createDefaultState()
    }
    return {
      ...parsed,
      version: DATA_VERSION,
      profiles: parsed.profiles.map(migrateProfile) as AppState['profiles'],
    }
  } catch {
    return createDefaultState()
  }
}

export function saveState(state: AppState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function getActiveProfile(state: AppState): Profile | null {
  if (!state.activeProfileId) return null
  return state.profiles.find((p) => p.id === state.activeProfileId) ?? null
}

export function updateProfile(
  state: AppState,
  profileId: string,
  updater: (profile: Profile) => Profile,
): AppState {
  const profiles = state.profiles.map((p) =>
    p.id === profileId ? updater(p) : p,
  ) as AppState['profiles']
  return { ...state, profiles }
}

export function resetProfileProgress(state: AppState, profileId: string): AppState {
  return updateProfile(state, profileId, (p) => ({
    ...p,
    xp: 0,
    stars: 0,
    unlockedWorlds: ['robotopia'],
    completedMissions: [],
    missionProgress: {},
    badges: [],
    lastActiveAt: null,
  }))
}

export function recordMissionAttempt(
  state: AppState,
  profileId: string,
  missionId: string,
): AppState {
  return updateProfile(state, profileId, (p) => {
    const prev = p.missionProgress[missionId] ?? {
      completed: false,
      stars: 0,
      attempts: 0,
    }
    return {
      ...p,
      lastActiveAt: new Date().toISOString(),
      missionProgress: {
        ...p.missionProgress,
        [missionId]: { ...prev, attempts: prev.attempts + 1 },
      },
    }
  })
}

export function completeMission(
  state: AppState,
  profileId: string,
  missionId: string,
  stars: number,
  xp: number,
  blockCount: number,
): { state: AppState; newBadges: string[] } {
  let newBadges: string[] = []

  const next = updateProfile(state, profileId, (p) => {
    const prev = p.missionProgress[missionId] ?? {
      completed: false,
      stars: 0,
      attempts: 0,
    }
    const already = prev.completed
    const bestStars = Math.max(prev.stars, stars)
    const completedMissions = already
      ? p.completedMissions
      : [...p.completedMissions, missionId]

    const updated: Profile = {
      ...p,
      xp: already ? p.xp : p.xp + xp,
      stars: already ? p.stars - prev.stars + bestStars : p.stars + stars,
      completedMissions,
      lastActiveAt: new Date().toISOString(),
      missionProgress: {
        ...p.missionProgress,
        [missionId]: {
          completed: true,
          stars: bestStars,
          attempts: prev.attempts,
          bestBlockCount:
            prev.bestBlockCount === undefined
              ? blockCount
              : Math.min(prev.bestBlockCount, blockCount),
          completedAt: prev.completedAt ?? new Date().toISOString(),
        },
      },
      badges: p.badges,
    }

    newBadges = evaluateNewBadges(updated)
    return {
      ...updated,
      badges: [...updated.badges, ...newBadges],
    }
  })

  return { state: next, newBadges }
}

export function profileLevel(xp: number): number {
  return Math.floor(xp / 100) + 1
}
