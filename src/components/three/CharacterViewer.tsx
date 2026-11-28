import { Suspense, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import { GltfModel, preloadModel } from './GltfModel'
import { getRobot } from '../../data/characters'

interface CharacterViewerProps {
  robotId: string
  className?: string
  autoRotate?: boolean
  cameraPosition?: [number, number, number]
}

export function CharacterViewer({
  robotId,
  className = '',
  autoRotate = true,
  cameraPosition = [2.2, 1.3, 2.8],
}: CharacterViewerProps) {
  const option = getRobot(robotId)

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
        <ambientLight intensity={0.95} color="#ffe8f2" />
        <directionalLight castShadow position={[3.2, 5.5, 2.8]} intensity={1.15} color="#fff1e6" />
        <pointLight position={[-2, 2.5, 2]} intensity={0.55} color="#ffb4d4" />
        <hemisphereLight intensity={0.55} color="#fff5fb" groundColor="#ffd6e8" />
        <Suspense fallback={null}>
          <GltfModel
            path={option.modelPath}
            scale={option.scale ?? 1}
            position={[0, option.yOffset ?? 0, 0]}
            softenMaterials
          />
          <ContactShadows opacity={0.28} scale={5} blur={2.6} far={3.5} color="#d4a5b8" />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={autoRotate}
          autoRotateSpeed={0.85}
          minPolarAngle={Math.PI / 3.4}
          maxPolarAngle={Math.PI / 2.05}
          target={[0, 0.55, 0]}
        />
      </Canvas>
    </div>
  )
}
