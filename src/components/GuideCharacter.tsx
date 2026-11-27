interface GuideCharacterProps {
  mood?: 'happy' | 'cheer' | 'think'
  className?: string
}

export function GuideCharacter({ mood = 'happy', className = '' }: GuideCharacterProps) {
  const mouth =
    mood === 'cheer'
      ? 'M24 40c4 6 16 6 20 0'
      : mood === 'think'
        ? 'M28 42h12'
        : 'M26 40c3 4 13 4 16 0'

  return (
    <svg
      className={`guide-character ${className}`}
      viewBox="0 0 72 88"
      role="img"
      aria-label="KODERSI guide"
    >
      <ellipse cx="36" cy="82" rx="18" ry="4" fill="rgba(13,45,55,0.18)" />
      <rect x="24" y="48" width="24" height="28" rx="10" fill="#F4A261" />
      <circle cx="36" cy="30" r="18" fill="#FFE8D6" />
      <path d="M18 28c0-14 10-22 18-22s18 8 18 22" fill="#0D7377" />
      <circle cx="28" cy="30" r="3.2" fill="#1A1A2E" />
      <circle cx="44" cy="30" r="3.2" fill="#1A1A2E" />
      <circle cx="29.2" cy="28.8" r="1" fill="#fff" />
      <circle cx="45.2" cy="28.8" r="1" fill="#fff" />
      <path d={mouth} stroke="#E76F51" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="22" cy="34" r="3" fill="#F4A261" opacity="0.55" />
      <circle cx="50" cy="34" r="3" fill="#F4A261" opacity="0.55" />
      <rect x="18" y="54" width="10" height="8" rx="3" fill="#0D7377" />
      <rect x="44" y="54" width="10" height="8" rx="3" fill="#0D7377" />
      <circle cx="36" cy="58" r="3" fill="#FFE8D6" />
      {mood === 'cheer' && (
        <>
          <path d="M8 18l4 2-4 2-2-4 2-0z" fill="#E9C46A" className="spark" />
          <path d="M60 14l3 1.5-3 1.5-1.5-3z" fill="#E9C46A" className="spark" />
        </>
      )}
    </svg>
  )
}
