import { Suspense, useEffect, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import type { Direction, MissionLevel, Position } from '../../types'
import { GltfModel, preloadModel } from './GltfModel'
import { getRobot } from '../../data/characters'

interface IsoBoard3DProps {
  level: MissionLevel
  robot: Position
  facing: Direction
  robotId: string
  bump?: boolean
  celebrating?: boolean
}

function facingYaw(facing: Direction): number {
  switch (facing) {
    case 'north':
      return Math.PI
    case 'east':
      return Math.PI / 2
    case 'south':
      return 0
    case 'west':
      return -Math.PI / 2
  }
}

function cellKey(x: number, y: number) {
  return `${x}-${y}`
}

const BOARD_ASSETS = [
  '/models/tiles/grass.glb',
  '/models/tiles/dirt.glb',
  '/models/tiles/bricks.glb',
  '/models/tiles/crate.glb',
  '/models/props/chest.glb',
  '/models/props/rock.glb',
]

function BoardScene({
  level,
  robot,
  facing,
  robotId,
  bump,
  celebrating,
}: IsoBoard3DProps) {
  const obstacleSet = useMemo(
    () => new Set(level.obstacles.map((o) => cellKey(o.x, o.y))),
    [level.obstacles],
  )
  const robotOpt = getRobot(robotId)

  useEffect(() => {
    for (const path of BOARD_ASSETS) preloadModel(path)
    preloadModel(robotOpt.modelPath)
  }, [robotOpt.modelPath])

  const centerX = (level.gridWidth - 1) / 2
  const centerZ = (level.gridHeight - 1) / 2

  const cells: Array<{ x: number; y: number }> = []
  for (let y = 0; y < level.gridHeight; y++) {
    for (let x = 0; x < level.gridWidth; x++) {
      cells.push({ x, y })
    }
  }

  return (
    <group position={[-centerX, 0, -centerZ]}>
      {cells.map(({ x, y }) => {
        const isObstacle = obstacleSet.has(cellKey(x, y))
        const isGoal = x === level.goal.x && y === level.goal.y
        const isStart = x === level.start.x && y === level.start.y
        const tile = isObstacle
          ? '/models/tiles/bricks.glb'
          : isGoal
            ? '/models/tiles/crate.glb'
            : isStart
              ? '/models/tiles/dirt.glb'
              : '/models/tiles/grass.glb'

        return (
          <group key={cellKey(x, y)} position={[x, 0, y]}>
            <GltfModel path={tile} scale={0.5} position={[0, 0, 0]} softenMaterials />
            {isObstacle && (
              <GltfModel path="/models/props/rock.glb" scale={0.7} position={[0, 0.45, 0]} softenMaterials />
            )}
            {isGoal && !isObstacle && (
              <GltfModel path="/models/props/chest.glb" scale={0.45} position={[0, 0.42, 0]} softenMaterials />
            )}
          </group>
        )
      })}

      <group
        position={[robot.x, bump ? 0.35 : celebrating ? 0.55 : 0.42, robot.y]}
        rotation={[0, facingYaw(facing), bump ? 0.2 : 0]}
      >
        <GltfModel
          path={robotOpt.modelPath}
          scale={(robotOpt.scale ?? 0.5) * (celebrating ? 1.08 : 1)}
          position={[0, robotOpt.yOffset ?? 0, 0]}
          softenMaterials
        />
      </group>
    </group>
  )
}

export function IsoBoard3D(props: IsoBoard3DProps) {
  return (
    <div className="r3f-board">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [7.5, 8.5, 7.5], fov: 32 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={['#ffe9f4']} />
        <fog attach="fog" args={['#ffe9f4', 14, 28]} />
        <ambientLight intensity={0.85} color="#ffe8f4" />
        <directionalLight castShadow position={[6, 12, 4]} intensity={1.15} color="#fff4e8" />
        <pointLight position={[-4, 6, 2]} intensity={0.45} color="#ffb7d5" />
        <hemisphereLight intensity={0.5} color="#fff7fb" groundColor="#ffd0e4" />
        <Suspense fallback={null}>
          <BoardScene {...props} />
          <ContactShadows opacity={0.26} scale={18} blur={2.6} far={8} color="#d4a5b8" />
        </Suspense>
        <OrbitControls
          enablePan={false}
          minDistance={8}
          maxDistance={16}
          maxPolarAngle={Math.PI / 2.25}
          minPolarAngle={Math.PI / 4.5}
          target={[0, 0.2, 0]}
        />
      </Canvas>
    </div>
  )
}
