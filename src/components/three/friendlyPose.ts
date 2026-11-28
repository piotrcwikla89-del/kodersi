import {
  Euler,
  MathUtils,
  Quaternion,
  Vector3,
  type Material,
  type Mesh,
  type MeshStandardMaterial,
  type Object3D,
} from 'three'

type BoneLike = Object3D & {
  isBone?: boolean
  rotation: Euler
  quaternion: Quaternion
  parent: Object3D | null
  updateMatrixWorld: (force?: boolean) => void
}

const restRotations = new WeakMap<object, Map<string, Euler>>()

function collectBones(root: Object3D) {
  const bones = new Map<string, BoneLike>()
  root.traverse((obj) => {
    const bone = obj as BoneLike
    if (bone.isBone) bones.set(bone.name, bone)
  })
  return bones
}

function ensureRest(root: Object3D, bones: Map<string, BoneLike>) {
  let rest = restRotations.get(root)
  if (rest) return rest
  rest = new Map()
  for (const [name, bone] of bones) {
    rest.set(name, bone.rotation.clone())
  }
  restRotations.set(root, rest)
  return rest
}

function setLocalFromWorldRotation(bone: BoneLike, worldQuat: Quaternion) {
  const parent = bone.parent
  if (!parent) {
    bone.quaternion.copy(worldQuat)
    return
  }
  parent.updateMatrixWorld(true)
  const parentWorld = new Quaternion()
  parent.getWorldQuaternion(parentWorld)
  const local = parentWorld.invert().multiply(worldQuat)
  bone.quaternion.copy(local)
  bone.rotation.setFromQuaternion(bone.quaternion)
}

/**
 * Soft idle: arms down by the sides, slight head tilt, gentle breath.
 * Works from Quaternius T-pose without absolute bone Euler guessing.
 */
export function applyFriendlyIdlePose(root: Object3D, t = 0) {
  const bones = collectBones(root)
  const rest = ensureRest(root, bones)

  for (const [name, bone] of bones) {
    const r = rest.get(name)
    if (r) bone.rotation.copy(r)
  }
  root.updateMatrixWorld(true)

  const breath = Math.sin(t * 1.7) * 0.03
  const sway = Math.sin(t * 0.95) * 0.04
  const armWave = Math.sin(t * 2.1) * 0.05

  const poseArm = (name: string, side: 1 | -1) => {
    const bone = bones.get(name)
    if (!bone) return
    const worldQuat = new Quaternion()
    bone.getWorldQuaternion(worldQuat)

    // From T-pose (arms along ±X) fold them down toward -Y, slightly forward.
    const fold = new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), side * MathUtils.degToRad(78))
    const forward = new Quaternion().setFromAxisAngle(
      new Vector3(1, 0, 0),
      MathUtils.degToRad(12 + armWave * 20 * side),
    )
    worldQuat.multiply(fold).multiply(forward)
    setLocalFromWorldRotation(bone, worldQuat)
  }

  poseArm('UpperArmL', 1)
  poseArm('UpperArmR', -1)

  const bendForearm = (name: string, side: 1 | -1) => {
    const bone = bones.get(name)
    if (!bone) return
    bone.rotation.x += MathUtils.degToRad(18)
    bone.rotation.z += side * MathUtils.degToRad(8)
  }
  bendForearm('LowerArmL', 1)
  bendForearm('LowerArmR', -1)

  const head = bones.get('Head')
  if (head) {
    head.rotation.x += MathUtils.degToRad(4) + breath * 0.35
    head.rotation.y += sway * 0.8
  }

  const chest = bones.get('Chest')
  if (chest) chest.rotation.x += breath

  const hips = bones.get('Hips')
  if (hips) hips.rotation.y += sway * 0.25

  // Soft hand curl
  for (const [name, side] of [
    ['HandL', 1],
    ['HandR', -1],
  ] as const) {
    const hand = bones.get(name)
    if (!hand) continue
    hand.rotation.z += side * MathUtils.degToRad(10)
    hand.rotation.x += MathUtils.degToRad(6)
  }

  root.updateMatrixWorld(true)
}

/** @deprecated breath is included in applyFriendlyIdlePose */
export function applyFriendlyBreath(_root: Object3D, _t: number, _intensity = 1) {
  /* merged into applyFriendlyIdlePose */
}

/** Warm pastel material tweak — especially for making mechs feel toy-like. */
export function softenCharacterMaterials(root: Object3D) {
  root.traverse((obj) => {
    const mesh = obj as Mesh
    if (!mesh.isMesh || !mesh.material) return

    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
    const next = mats.map((mat: Material) => {
      const m = mat.clone() as MeshStandardMaterial
      // push toward candy pink / peach toy colors
      m.color?.offsetHSL(0.08, 0.22, 0.14)
      if (typeof m.roughness === 'number') m.roughness = Math.min(1, Math.max(0.55, m.roughness + 0.25))
      if (typeof m.metalness === 'number') m.metalness = Math.min(0.15, m.metalness * 0.12)
      if (m.emissive) {
        m.emissive.setHex(0xffc1d9)
        m.emissiveIntensity = 0.1
      }
      return m
    })
    mesh.material = Array.isArray(mesh.material) ? next : next[0]
  })
}
