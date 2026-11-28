import type { WorldDefinition } from '../types'

export const WORLDS: WorldDefinition[] = [
  {
    id: 'robotopia',
    order: 1,
    titleKey: 'world_robotopia_title',
    descriptionKey: 'world_robotopia_desc',
    locked: false,
    themeColor: '#0EA5A8',
  },
  {
    id: 'logic',
    order: 2,
    titleKey: 'world_logic_title',
    descriptionKey: 'world_logic_desc',
    locked: true,
    themeColor: '#38BDF8',
  },
  {
    id: 'forest',
    order: 3,
    titleKey: 'world_forest_title',
    descriptionKey: 'world_forest_desc',
    locked: true,
    themeColor: '#22C55E',
  },
  {
    id: 'factory',
    order: 4,
    titleKey: 'world_factory_title',
    descriptionKey: 'world_factory_desc',
    locked: true,
    themeColor: '#FF6B57',
  },
  {
    id: 'ai',
    order: 5,
    titleKey: 'world_ai_title',
    descriptionKey: 'world_ai_desc',
    locked: true,
    themeColor: '#A78BFA',
  },
]
