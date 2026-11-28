interface GuideCharacterProps {
  mood?: 'happy' | 'cheer' | 'think'
  className?: string
}

const SRC: Record<NonNullable<GuideCharacterProps['mood']>, string> = {
  happy: '/assets/guide/idle.png',
  cheer: '/assets/guide/cheer.png',
  think: '/assets/guide/think.png',
}

export function GuideCharacter({ mood = 'happy', className = '' }: GuideCharacterProps) {
  return (
    <div className={`sprite-character guide-sprite ${className}`} data-mood={mood}>
      <div className="sprite-blob" aria-hidden />
      <img src={SRC[mood]} alt="" draggable={false} />
    </div>
  )
}
