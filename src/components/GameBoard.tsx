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

function isoProject(x: number, y: number, tileW: number, tileH: number) {
  return {
    left: (x - y) * (tileW / 2),
    top: (x + y) * (tileH / 2),
  }
}

function tileSrc(kind: 'normal' | 'goal' | 'obstacle' | 'start', checker: boolean): string {
  if (kind === 'goal') return '/assets/tiles/goal.png'
  if (kind === 'obstacle') return '/assets/tiles/obstacle.png'
  if (kind === 'start') return '/assets/tiles/start.png'
  return checker ? '/assets/tiles/grass_a.png' : '/assets/tiles/grass_c.png'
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
  const tileW = Math.min(84, Math.floor(560 / maxDim))
  const tileH = Math.round(tileW * 0.62)

  const cells: Array<{ x: number; y: number }> = []
  for (let y = 0; y < level.gridHeight; y++) {
    for (let x = 0; x < level.gridWidth; x++) {
      cells.push({ x, y })
    }
  }
  cells.sort((a, b) => a.x + a.y - (b.x + b.y) || a.x - b.x)

  const originX = ((level.gridHeight - 1) * tileW) / 2
  const boardW = originX + ((level.gridWidth - 1) * tileW) / 2 + tileW + 28
  const boardH = ((level.gridWidth + level.gridHeight - 2) * tileH) / 2 + tileH + 72

  const robotPos = isoProject(robot.x, robot.y, tileW, tileH)
  const robotSrc = bump
    ? '/assets/robot/hurt.png'
    : celebrating
      ? '/assets/robot/cheer.png'
      : '/assets/robot/idle.png'

  return (
    <div className="iso-stage">
      <div className="iso-glow" aria-hidden />
      <div className="iso-grain" aria-hidden />
      <div className="iso-board" style={{ width: boardW, height: boardH }}>
        <div
          className="iso-world"
          style={{ transform: `translate(${originX + 14}px, 36px)` }}
        >
          {cells.map(({ x, y }) => {
            const isGoal = x === level.goal.x && y === level.goal.y
            const isObstacle = obstacleSet.has(cellKey(x, y))
            const isStart = x === level.start.x && y === level.start.y
            const { left, top } = isoProject(x, y, tileW, tileH)
            const checker = (x + y) % 2 === 0
            const kind = isObstacle
              ? 'obstacle'
              : isGoal
                ? 'goal'
                : isStart
                  ? 'start'
                  : 'normal'

            return (
              <div
                key={cellKey(x, y)}
                className={`iso-tile-img ${kind === 'goal' ? 'is-goal' : ''} ${
                  kind === 'start' ? 'is-start' : ''
                }`}
                style={{
                  width: tileW,
                  height: Math.round(tileW * 0.95),
                  transform: `translate(${left}px, ${top - tileH * 0.35}px)`,
                  zIndex: x + y,
                }}
              >
                <img src={tileSrc(kind, checker)} alt="" draggable={false} />
                {isGoal && !isObstacle && (
                  <img
                    className="iso-overlay-prop"
                    src="/assets/props/crate.png"
                    alt=""
                    draggable={false}
                  />
                )}
              </div>
            )
          })}

          <div
            className={`iso-actor ${bump ? 'is-bump' : ''} ${celebrating ? 'is-celebrate' : ''}`}
            style={{
              width: tileW * 1.25,
              height: tileW * 1.45,
              transform: `translate(${robotPos.left - tileW * 0.12}px, ${
                robotPos.top - tileH * 1.25
              }px)`,
              zIndex: robot.x + robot.y + 30,
            }}
          >
            <div className="iso-actor-shadow" />
            <div className={`iso-actor-face face-${facing}`}>
              <img src={robotSrc} alt="" draggable={false} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
