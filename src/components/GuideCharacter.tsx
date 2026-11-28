import { getCharacter } from '../data/characters'

interface GuideCharacterProps {
  characterId?: string
  mood?: 'happy' | 'cheer' | 'think'
  className?: string
}

export function GuideCharacter({
  characterId = 'casual',
  className = '',
}: GuideCharacterProps) {
  const character = getCharacter(characterId)

  return (
    <div
      className={`sprite-character guide-sprite cute-guide ${className}`}
      style={{ ['--avatar-accent' as string]: character.accent }}
    >
      <img
        src={character.spritePath}
        alt=""
        className="cute-guide-img"
        style={{ filter: character.spriteFilter }}
        draggable={false}
      />
      <span className="sprite-blob" />
    </div>
  )
}
