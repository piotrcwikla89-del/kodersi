import { CharacterViewer } from './three/CharacterViewer'

interface AvatarProps {
  characterId: string
  size?: number
  className?: string
}

export function Avatar({ characterId, size = 72, className = '' }: AvatarProps) {
  return (
    <div
      className={`sprite-avatar r3f-avatar ${className}`}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <div className="sprite-avatar-ring" />
      <CharacterViewer
        characterId={characterId}
        className="avatar-canvas"
        autoRotate
        cameraPosition={[2.1, 1.45, 2.6]}
      />
    </div>
  )
}
