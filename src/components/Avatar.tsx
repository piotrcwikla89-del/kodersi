import { getCharacter } from '../data/characters'

interface AvatarProps {
  characterId: string
  size?: number
  className?: string
}

export function Avatar({ characterId, size = 72, className = '' }: AvatarProps) {
  const character = getCharacter(characterId)

  return (
    <div
      className={`sprite-avatar cute-avatar ${className}`}
      style={{ width: size, height: size, ['--avatar-accent' as string]: character.accent }}
      aria-hidden
    >
      <div className="sprite-avatar-ring" />
      <img
        src={character.spritePath}
        alt=""
        className="cute-avatar-img"
        style={{ filter: character.spriteFilter }}
        draggable={false}
      />
    </div>
  )
}
