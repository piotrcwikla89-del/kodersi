import type { Direction, MissionLevel, Position } from '../types'
import { IsoBoard3D } from './three/IsoBoard3D'

interface GameBoardProps {
  level: MissionLevel
  robot: Position
  facing: Direction
  robotId: string
  bump?: boolean
  celebrating?: boolean
}

export function GameBoard({
  level,
  robot,
  facing,
  robotId,
  bump = false,
  celebrating = false,
}: GameBoardProps) {
  return (
    <IsoBoard3D
      level={level}
      robot={robot}
      facing={facing}
      robotId={robotId}
      bump={bump}
      celebrating={celebrating}
    />
  )
}
