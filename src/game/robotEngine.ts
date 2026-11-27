import type {
  Direction,
  ExecutionResult,
  ExecutionStep,
  MissionLevel,
  Position,
  RobotCommand,
} from '../types'

const DELTA: Record<Direction, Position> = {
  north: { x: 0, y: -1 },
  east: { x: 1, y: 0 },
  south: { x: 0, y: 1 },
  west: { x: -1, y: 0 },
}

const LEFT: Record<Direction, Direction> = {
  north: 'west',
  west: 'south',
  south: 'east',
  east: 'north',
}

const RIGHT: Record<Direction, Direction> = {
  north: 'east',
  east: 'south',
  south: 'west',
  west: 'north',
}

function samePos(a: Position, b: Position): boolean {
  return a.x === b.x && a.y === b.y
}

function isObstacle(pos: Position, obstacles: Position[]): boolean {
  return obstacles.some((o) => samePos(o, pos))
}

function inBounds(pos: Position, level: MissionLevel): boolean {
  return (
    pos.x >= 0 &&
    pos.y >= 0 &&
    pos.x < level.gridWidth &&
    pos.y < level.gridHeight
  )
}

export function executeProgram(
  commands: RobotCommand[],
  level: MissionLevel,
): ExecutionResult {
  let position = { ...level.start }
  let facing = level.startFacing
  const steps: ExecutionStep[] = [
    { position: { ...position }, facing, success: true },
  ]

  for (const command of commands) {
    if (command === 'turn_left') {
      facing = LEFT[facing]
      steps.push({ position: { ...position }, facing, success: true })
      continue
    }

    if (command === 'turn_right') {
      facing = RIGHT[facing]
      steps.push({ position: { ...position }, facing, success: true })
      continue
    }

    if (command === 'move_forward') {
      const d = DELTA[facing]
      const next = { x: position.x + d.x, y: position.y + d.y }

      if (!inBounds(next, level)) {
        steps.push({
          position: { ...position },
          facing,
          success: false,
          message: 'out_of_bounds',
        })
        return {
          success: false,
          steps,
          hitObstacle: false,
          outOfBounds: true,
          reachedGoal: false,
        }
      }

      if (isObstacle(next, level.obstacles)) {
        steps.push({
          position: { ...position },
          facing,
          success: false,
          message: 'obstacle',
        })
        return {
          success: false,
          steps,
          hitObstacle: true,
          outOfBounds: false,
          reachedGoal: false,
        }
      }

      position = next
      steps.push({ position: { ...position }, facing, success: true })
    }
  }

  const reachedGoal = samePos(position, level.goal)

  return {
    success: reachedGoal,
    steps,
    hitObstacle: false,
    outOfBounds: false,
    reachedGoal,
  }
}

export function facingToDegrees(facing: Direction): number {
  switch (facing) {
    case 'north':
      return 0
    case 'east':
      return 90
    case 'south':
      return 180
    case 'west':
      return 270
  }
}
