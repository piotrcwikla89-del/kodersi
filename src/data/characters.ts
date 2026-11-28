export interface CharacterOption {
  id: string
  modelPath: string
  nameKey: string
  scale?: number
  yOffset?: number
}

export interface RobotOption {
  id: string
  modelPath: string
  nameKey: string
  scale?: number
  yOffset?: number
}

export const CHARACTERS: CharacterOption[] = [
  {
    id: 'adventurer',
    modelPath: '/models/characters/Adventurer.glb',
    nameKey: 'char_adventurer',
    scale: 0.82,
  },
  {
    id: 'casual',
    modelPath: '/models/characters/Casual.glb',
    nameKey: 'char_casual',
    scale: 0.82,
  },
  {
    id: 'medieval',
    modelPath: '/models/characters/Medieval.glb',
    nameKey: 'char_medieval',
    scale: 0.82,
  },
  {
    id: 'witch',
    modelPath: '/models/characters/Witch.glb',
    nameKey: 'char_witch',
    scale: 0.82,
  },
  {
    id: 'scifi',
    modelPath: '/models/characters/SciFi.glb',
    nameKey: 'char_scifi',
    scale: 0.82,
  },
  {
    id: 'punk',
    modelPath: '/models/characters/Punk.glb',
    nameKey: 'char_punk',
    scale: 0.82,
  },
  {
    id: 'worker',
    modelPath: '/models/characters/Worker.glb',
    nameKey: 'char_worker',
    scale: 0.82,
  },
  {
    id: 'formal',
    modelPath: '/models/characters/Formal.glb',
    nameKey: 'char_formal',
    scale: 0.82,
  },
]

export const ROBOTS: RobotOption[] = [
  {
    id: 'leela',
    modelPath: '/models/robot/Leela.glb',
    nameKey: 'robot_leela',
    scale: 0.55,
    yOffset: 0,
  },
  {
    id: 'george',
    modelPath: '/models/robot/George.glb',
    nameKey: 'robot_george',
    scale: 0.5,
    yOffset: 0,
  },
]

export function getCharacter(id: string): CharacterOption {
  return CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0]
}

export function getRobot(id: string): RobotOption {
  return ROBOTS.find((r) => r.id === id) ?? ROBOTS[0]
}
