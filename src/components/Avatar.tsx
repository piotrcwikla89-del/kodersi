interface AvatarProps {
  avatarId: string
  size?: number
  className?: string
}

const PALETTES: Record<string, { hair: string; shirt: string; skin: string }> = {
  'avatar-1': { hair: '#0D7377', shirt: '#F4A261', skin: '#FFE8D6' },
  'avatar-2': { hair: '#E76F51', shirt: '#2A9D8F', skin: '#FFEDD8' },
}

export function Avatar({ avatarId, size = 72, className = '' }: AvatarProps) {
  const palette = PALETTES[avatarId] ?? PALETTES['avatar-1']

  return (
    <svg
      className={`avatar ${className}`}
      width={size}
      height={size}
      viewBox="0 0 72 72"
      role="img"
      aria-hidden
    >
      <circle cx="36" cy="36" r="34" fill="#E8F6F3" />
      <circle cx="36" cy="30" r="16" fill={palette.skin} />
      <path d="M20 28c0-12 9-18 16-18s16 6 16 18" fill={palette.hair} />
      <circle cx="30" cy="30" r="2.5" fill="#1A1A2E" />
      <circle cx="42" cy="30" r="2.5" fill="#1A1A2E" />
      <path d="M30 38c2 3 10 3 12 0" stroke="#E76F51" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="22" y="46" width="28" height="18" rx="8" fill={palette.shirt} />
    </svg>
  )
}
