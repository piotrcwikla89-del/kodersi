import type { Direction, MissionLevel, Position } from '../types'
import { facingToDegrees } from '../game/robotEngine'

interface GameBoardProps {
  level: MissionLevel
  robot: Position
  facing: Direction
  bump?: boolean
  celebrating?: boolean
}

function cellKey(x: number, y: number) {
  return `${x}-${y}`
}

export function GameBoard({
  level,
  robot,
  facing,
  bump = false,
  celebrating = false,
}: GameBoardProps) {
  const obstacleSet = new Set(level.obstacles.map((o) => cellKey(o.x, o.y)))
  const cells: Array<{ x: number; y: number }> = []

  for (let y = 0; y < level.gridHeight; y++) {
    for (let x = 0; x < level.gridWidth; x++) {
      cells.push({ x, y })
    }
  }

  const cellSize = Math.min(
    56,
    Math.floor(420 / Math.max(level.gridWidth, level.gridHeight)),
  )

  return (
    <div
      className="game-board"
      style={{
        gridTemplateColumns: `repeat(${level.gridWidth}, ${cellSize}px)`,
        gridTemplateRows: `repeat(${level.gridHeight}, ${cellSize}px)`,
      }}
    >
      {cells.map(({ x, y }) => {
        const isGoal = x === level.goal.x && y === level.goal.y
        const isObstacle = obstacleSet.has(cellKey(x, y))
        const isStart = x === level.start.x && y === level.start.y
        const classes = [
          'game-cell',
          isGoal ? 'is-goal' : '',
          isObstacle ? 'is-obstacle' : '',
          isStart ? 'is-start' : '',
        ]
          .filter(Boolean)
          .join(' ')

        return (
          <div key={cellKey(x, y)} className={classes} style={{ width: cellSize, height: cellSize }}>
            {isGoal && !isObstacle && (
              <svg className="goal-icon" viewBox="0 0 32 32" aria-hidden>
                <rect x="6" y="12" width="20" height="14" rx="3" fill="#E9C46A" />
                <rect x="6" y="12" width="20" height="5" fill="#F4A261" />
                <circle cx="16" cy="19" r="2.5" fill="#0D7377" />
              </svg>
            )}
            {isObstacle && (
              <svg className="obstacle-icon" viewBox="0 0 32 32" aria-hidden>
                <path d="M6 24L12 10l6 6 4-8 4 16H6z" fill="#6B705C" />
              </svg>
            )}
          </div>
        )
      })}

      <div
        className={`robot ${bump ? 'is-bump' : ''}`}
        style={{
          width: cellSize * 0.72,
          height: cellSize * 0.72,
          transform: `translate(${robot.x * cellSize + cellSize * 0.14}px, ${
            robot.y * cellSize + cellSize * 0.14
          }px) rotate(${facingToDegrees(facing)}deg)`,
        }}
      >
        <div className={celebrating ? 'robot-inner is-celebrate' : 'robot-inner'}>
          <svg viewBox="0 0 48 48" aria-hidden>
            <rect x="8" y="12" width="32" height="28" rx="8" fill="#0D7377" />
            <rect x="14" y="18" width="8" height="8" rx="2" fill="#E8F6F3" />
            <rect x="26" y="18" width="8" height="8" rx="2" fill="#E8F6F3" />
            <rect x="16" y="30" width="16" height="4" rx="2" fill="#F4A261" />
            <polygon points="24,2 30,12 18,12" fill="#E76F51" />
            <circle cx="24" cy="8" r="2" fill="#FFE8D6" />
          </svg>
        </div>
      </div>
    </div>
  )
}
