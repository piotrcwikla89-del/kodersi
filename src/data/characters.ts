export interface CharacterOption {
  id: string
  /** Cute 2D sprite for UI (friendly for kids) */
  spritePath: string
  /** Optional CSS filter to create pastel color variants */
  spriteFilter?: string
  nameKey: string
  accent: string
}

export interface RobotOption {
  id: string
  modelPath: string
  spritePath: string
  nameKey: string
  scale?: number
  yOffset?: number
  accent: string
}

/** Soft, chibi-first looks for young girls — pastel variants of the cute hero sprite. */
export const CHARACTERS: CharacterOption[] = [
  {
    id: 'casual',
    spritePath: '/assets/avatars/avatar-2.png',
    nameKey: 'char_casual',
    accent: '#ffb4d4',
  },
  {
    id: 'witch',
    spritePath: '/assets/avatars/avatar-2.png',
    spriteFilter: 'hue-rotate(-28deg) saturate(1.2) brightness(1.05)',
    nameKey: 'char_witch',
    accent: '#e9d5ff',
  },
  {
    id: 'formal',
    spritePath: '/assets/avatars/avatar-2.png',
    spriteFilter: 'hue-rotate(40deg) saturate(1.15)',
    nameKey: 'char_formal',
    accent: '#c4b5fd',
  },
  {
    id: 'medieval',
    spritePath: '/assets/avatars/avatar-2.png',
    spriteFilter: 'hue-rotate(310deg) saturate(1.25)',
    nameKey: 'char_medieval',
    accent: '#f9a8d4',
  },
  {
    id: 'scifi',
    spritePath: '/assets/avatars/avatar-2.png',
    spriteFilter: 'hue-rotate(-55deg) saturate(1.2) brightness(1.08)',
    nameKey: 'char_scifi',
    accent: '#a5d8ff',
  },
  {
    id: 'punk',
    spritePath: '/assets/avatars/avatar-2.png',
    spriteFilter: 'hue-rotate(20deg) saturate(1.35) brightness(1.05)',
    nameKey: 'char_punk',
    accent: '#fb7185',
  },
  {
    id: 'worker',
    spritePath: '/assets/avatars/avatar-2.png',
    spriteFilter: 'hue-rotate(70deg) saturate(1.1)',
    nameKey: 'char_worker',
    accent: '#fcd34d',
  },
  {
    id: 'adventurer',
    spritePath: '/assets/avatars/avatar-1.png',
    nameKey: 'char_adventurer',
    accent: '#fdba74',
  },
]

export const ROBOTS: RobotOption[] = [
  {
    id: 'leela',
    modelPath: '/models/robot/Leela.glb',
    spritePath: '/assets/robot/idle.png',
    nameKey: 'robot_leela',
    scale: 0.5,
    yOffset: 0,
    accent: '#fb923c',
  },
  {
    id: 'george',
    modelPath: '/models/robot/George.glb',
    spritePath: '/assets/robot/cheer.png',
    nameKey: 'robot_george',
    scale: 0.48,
    yOffset: 0,
    accent: '#f9a8d4',
  },
]

export function getCharacter(id: string): CharacterOption {
  return CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0]
}

export function getRobot(id: string): RobotOption {
  return ROBOTS.find((r) => r.id === id) ?? ROBOTS[0]
}
