import type { WorldDefinition } from '../types'

export const WORLDS: WorldDefinition[] = [
  {
    id: 'robotopia',
    order: 1,
    titleKey: 'world_robotopia_title',
    descriptionKey: 'world_robotopia_desc',
    locked: false,
    themeColor: '#0D7377',
  },
  {
    id: 'logic',
    order: 2,
    titleKey: 'world_logic_title',
    descriptionKey: 'world_logic_desc',
    locked: true,
    themeColor: '#2A9D8F',
  },
  {
    id: 'forest',
    order: 3,
    titleKey: 'world_forest_title',
    descriptionKey: 'world_forest_desc',
    locked: true,
    themeColor: '#3A7D44',
  },
  {
    id: 'factory',
    order: 4,
    titleKey: 'world_factory_title',
    descriptionKey: 'world_factory_desc',
    locked: true,
    themeColor: '#E76F51',
  },
  {
    id: 'ai',
    order: 5,
    titleKey: 'world_ai_title',
    descriptionKey: 'world_ai_desc',
    locked: true,
    themeColor: '#264653',
  },
]
