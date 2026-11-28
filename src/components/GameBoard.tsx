import type { Direction, MissionLevel, Position } from '../types'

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

/** Isometric project: north points up-right on screen. */
function isoProject(x: number, y: number, tileW: number, tileH: number) {
  return {
    left: (x - y) * (tileW / 2),
    top: (x + y) * (tileH / 2),
  }
}

function facingClass(facing: Direction): string {
  return `face-${facing}`
}

export function GameBoard({
  level,
  robot,
  facing,
  bump = false,
  celebrating = false,
}: GameBoardProps) {
  const obstacleSet = new Set(level.obstacles.map((o) => cellKey(o.x, o.y)))
  const maxDim = Math.max(level.gridWidth, level.gridHeight)
  const tileW = Math.min(72, Math.floor(520 / maxDim))
  const tileH = Math.round(tileW * 0.58)

  const cells: Array<{ x: number; y: number }> = []
  for (let y = 0; y < level.gridHeight; y++) {
    for (let x = 0; x < level.gridWidth; x++) {
      cells.push({ x, y })
    }
  }

  // Sort painter's algorithm: back to front
  cells.sort((a, b) => a.x + a.y - (b.x + b.y) || a.x - b.x)

  const originX = ((level.gridHeight - 1) * tileW) / 2
  const boardW = originX + ((level.gridWidth - 1) * tileW) / 2 + tileW + 24
  const boardH = ((level.gridWidth + level.gridHeight - 2) * tileH) / 2 + tileH + 56

  const robotPos = isoProject(robot.x, robot.y, tileW, tileH)

  return (
    <div className="iso-stage">
      <div className="iso-glow" aria-hidden />
      <div
        className="iso-board"
        style={{ width: boardW, height: boardH }}
      >
        <div
          className="iso-world"
          style={{ transform: `translate(${originX + 12}px, 28px)` }}
        >
          {cells.map(({ x, y }) => {
            const isGoal = x === level.goal.x && y === level.goal.y
            const isObstacle = obstacleSet.has(cellKey(x, y))
            const isStart = x === level.start.x && y === level.start.y
            const { left, top } = isoProject(x, y, tileW, tileH)
            const checker = (x + y) % 2 === 0

            return (
              <div
                key={cellKey(x, y)}
                className={[
                  'iso-tile',
                  checker ? 'is-a' : 'is-b',
                  isGoal ? 'is-goal' : '',
                  isObstacle ? 'is-obstacle' : '',
                  isStart ? 'is-start' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={{
                  width: tileW,
                  height: tileH,
                  transform: `translate(${left}px, ${top}px)`,
                  zIndex: x + y,
                }}
              >
                <div className="iso-tile-face" />
                <div className="iso-tile-left" />
                <div className="iso-tile-right" />
                {isGoal && !isObstacle && (
                  <div className="iso-prop iso-chest" aria-hidden>
                    <span className="chest-lid" />
                    <span className="chest-body" />
                    <span className="chest-lock" />
                  </div>
                )}
                {isObstacle && (
                  <div className="iso-prop iso-rock" aria-hidden>
                    <span />
                  </div>
                )}
              </div>
            )
          })}

          <div
            className={`iso-robot ${bump ? 'is-bump' : ''} ${celebrating ? 'is-celebrate' : ''}`}
            style={{
              width: tileW * 0.7,
              height: tileW * 0.85,
              transform: `translate(${robotPos.left + tileW * 0.15}px, ${
                robotPos.top - tileH * 0.55
              }px)`,
              zIndex: robot.x + robot.y + 20,
            }}
          >
            <div className="iso-robot-shadow" />
            <div className={`iso-robot-orient ${facingClass(facing)}`}>
              <div className="iso-robot-body">
                <div className="iso-robot-antenna" />
                <div className="iso-robot-head">
                  <span className="eye left" />
                  <span className="eye right" />
                  <span className="visor" />
                </div>
                <div className="iso-robot-torso">
                  <span className="panel" />
                </div>
                <div className="iso-robot-feet">
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
