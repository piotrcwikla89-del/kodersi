export type Language = 'pl' | 'en'

export type Direction = 'north' | 'east' | 'south' | 'west'

export type Screen =
  | 'welcome'
  | 'map'
  | 'world'
  | 'mission'
  | 'parent'
  | 'rewards'

export type BlockType = 'move_forward' | 'turn_left' | 'turn_right'

export type Difficulty = 1 | 2 | 3

export interface Position {
  x: number
  y: number
}

export interface MissionLevel {
  gridWidth: number
  gridHeight: number
  start: Position
  startFacing: Direction
  goal: Position
  obstacles: Position[]
  availableBlocks: BlockType[]
  maxBlocks?: number
  hintKeys: string[]
}

export interface MissionDefinition {
  id: string
  worldId: string
  order: number
  difficulty: Difficulty
  titleKey: string
  storyKey: string
  goalKey: string
  xpReward: number
  starsOnComplete: number
  level: MissionLevel
}

export interface WorldDefinition {
  id: string
  order: number
  titleKey: string
  descriptionKey: string
  locked: boolean
  themeColor: string
}

export interface BadgeDefinition {
  id: string
  titleKey: string
  descriptionKey: string
  icon: string
}

export interface MissionProgress {
  completed: boolean
  stars: number
  bestBlockCount?: number
  attempts: number
  completedAt?: string
}

export interface Profile {
  id: string
  name: string
  /** @deprecated kept for migration */
  avatarId: string
  characterId: string
  robotId: string
  language: Language
  xp: number
  stars: number
  unlockedWorlds: string[]
  completedMissions: string[]
  missionProgress: Record<string, MissionProgress>
  badges: string[]
  lastActiveAt: string | null
  createdAt: string
}

export interface AppSettings {
  language: Language
  parentPin: string
  soundEnabled: boolean
}

export interface AppState {
  version: number
  settings: AppSettings
  profiles: [Profile, Profile]
  activeProfileId: string | null
}

export type RobotCommand = BlockType

export interface ExecutionStep {
  position: Position
  facing: Direction
  success: boolean
  message?: string
}

export interface ExecutionResult {
  success: boolean
  steps: ExecutionStep[]
  hitObstacle: boolean
  outOfBounds: boolean
  reachedGoal: boolean
}
