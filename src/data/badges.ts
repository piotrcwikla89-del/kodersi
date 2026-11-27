import type { BadgeDefinition, Profile } from '../types'
import { ROBOTOPIA_MISSIONS } from './missions'

export const BADGES: BadgeDefinition[] = [
  {
    id: 'first_program',
    titleKey: 'badge_first_program_title',
    descriptionKey: 'badge_first_program_desc',
    icon: 'trophy',
  },
  {
    id: 'robot_master',
    titleKey: 'badge_robot_master_title',
    descriptionKey: 'badge_robot_master_desc',
    icon: 'robot',
  },
  {
    id: 'maze_slayer',
    titleKey: 'badge_maze_slayer_title',
    descriptionKey: 'badge_maze_slayer_desc',
    icon: 'map',
  },
  {
    id: 'young_coder',
    titleKey: 'badge_young_coder_title',
    descriptionKey: 'badge_young_coder_desc',
    icon: 'star',
  },
  {
    id: 'star_collector',
    titleKey: 'badge_star_collector_title',
    descriptionKey: 'badge_star_collector_desc',
    icon: 'sparkle',
  },
  {
    id: 'persistent',
    titleKey: 'badge_persistent_title',
    descriptionKey: 'badge_persistent_desc',
    icon: 'shield',
  },
]

export function evaluateNewBadges(profile: Profile): string[] {
  const completed = profile.completedMissions.filter((id) =>
    ROBOTOPIA_MISSIONS.some((m) => m.id === id),
  ).length

  const totalAttempts = Object.values(profile.missionProgress).reduce(
    (sum, p) => sum + (p?.attempts ?? 0),
    0,
  )

  const earned = new Set(profile.badges)
  const newly: string[] = []

  const checks: Array<[string, boolean]> = [
    ['first_program', completed >= 1],
    ['robot_master', completed >= 5],
    ['maze_slayer', completed >= 10],
    ['young_coder', completed >= 15],
    ['star_collector', profile.stars >= 30],
    ['persistent', totalAttempts >= 20],
  ]

  for (const [id, ok] of checks) {
    if (ok && !earned.has(id)) newly.push(id)
  }

  return newly
}
