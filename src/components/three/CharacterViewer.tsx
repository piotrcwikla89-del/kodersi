import { Suspense, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import { GltfModel, preloadModel } from './GltfModel'
import { getCharacter, getRobot, type CharacterOption, type RobotOption } from '../../data/characters'

interface CharacterViewerProps {
  characterId?: string
  robotId?: string
  className?: string
  autoRotate?: boolean
  cameraPosition?: [number, number, number]
}

function StageModel({ option }: { option: CharacterOption | RobotOption }) {
  return (
    <GltfModel
      path={option.modelPath}
      scale={option.scale ?? 1}
      position={[0, option.yOffset ?? 0, 0]}
    />
  )
}

export function CharacterViewer({
  characterId,
  robotId,
  className = '',
  autoRotate = true,
  cameraPosition = [2.35, 1.55, 2.9],
}: CharacterViewerProps) {
  const option = robotId ? getRobot(robotId) : getCharacter(characterId ?? 'adventurer')
  const lookAtY = robotId ? 0.55 : 0.78

  useEffect(() => {
    preloadModel(option.modelPath)
  }, [option.modelPath])

  return (
    <div className={`r3f-frame ${className}`}>
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: cameraPosition, fov: 32 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight castShadow position={[3.5, 6, 2.5]} intensity={1.4} />
        <hemisphereLight intensity={0.45} groundColor="#9ad5c0" />
        <Suspense fallback={null}>
          <StageModel option={option} />
          <ContactShadows opacity={0.38} scale={5} blur={2.2} far={3.5} />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={autoRotate}
          autoRotateSpeed={1.05}
          minPolarAngle={Math.PI / 3.4}
          maxPolarAngle={Math.PI / 2.05}
          target={[0, lookAtY, 0]}
        />
      </Canvas>
    </div>
  )
}
