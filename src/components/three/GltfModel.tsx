import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useAnimations, useGLTF } from '@react-three/drei'
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js'
import type { Group, Object3D } from 'three'
import { applyFriendlyIdlePose, softenCharacterMaterials } from './friendlyPose'

interface GltfModelProps {
  path: string
  scale?: number
  position?: [number, number, number]
  rotation?: [number, number, number]
  castShadow?: boolean
  receiveShadow?: boolean
  playIdle?: boolean
  friendlyPose?: boolean
  softenMaterials?: boolean
}

export function GltfModel({
  path,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  castShadow = true,
  receiveShadow = true,
  playIdle = true,
  friendlyPose = false,
  softenMaterials = false,
}: GltfModelProps) {
  const group = useRef<Group>(null)
  const posed = useRef(false)
  const { scene, animations } = useGLTF(path)

  const prepared = useMemo(() => {
    const root = SkeletonUtils.clone(scene)
    root.traverse((obj: Object3D) => {
      const mesh = obj as Object3D & {
        isMesh?: boolean
        castShadow?: boolean
        receiveShadow?: boolean
      }
      if (mesh.isMesh) {
        mesh.castShadow = castShadow
        mesh.receiveShadow = receiveShadow
      }
    })
    if (softenMaterials) softenCharacterMaterials(root)
    return root
  }, [scene, castShadow, receiveShadow, softenMaterials])

  const { actions, names } = useAnimations(animations, group)

  useEffect(() => {
    posed.current = false
  }, [prepared])

  useEffect(() => {
    if (!playIdle || names.length === 0) return
    const preferred =
      names.find((n) => /idle|stand|breath/i.test(n)) ?? names[0]
    const action = actions[preferred]
    if (!action) return
    action.reset().fadeIn(0.25).play()
    return () => {
      action.fadeOut(0.2)
    }
  }, [actions, names, playIdle])

  useFrame(({ clock }) => {
    if (!friendlyPose || names.length > 0) return
    applyFriendlyIdlePose(prepared, clock.elapsedTime)
    posed.current = true
  })

  return (
    <group ref={group} scale={scale} position={position} rotation={rotation}>
      <primitive object={prepared} />
    </group>
  )
}

export function preloadModel(path: string) {
  useGLTF.preload(path)
}
