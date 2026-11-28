import { CharacterViewer } from './three/CharacterViewer'

interface GuideCharacterProps {
  characterId?: string
  className?: string
}

export function GuideCharacter({
  characterId = 'adventurer',
  className = '',
}: GuideCharacterProps) {
  return (
    <div className={`sprite-character guide-sprite ${className}`}>
      <CharacterViewer
        characterId={characterId}
        className="guide-canvas"
        autoRotate
        cameraPosition={[2.5, 1.6, 3.1]}
      />
    </div>
  )
}
