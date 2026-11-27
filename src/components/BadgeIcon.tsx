interface BadgeIconProps {
  icon: string
  size?: number
}

export function BadgeIcon({ icon, size = 40 }: BadgeIconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
  }

  switch (icon) {
    case 'trophy':
      return (
        <svg {...common}>
          <path d="M16 10h16v8c0 6-3.5 10-8 10s-8-4-8-10V10z" fill="#E9C46A" />
          <path d="M16 14H10c0 5 2 8 6 9" stroke="#F4A261" strokeWidth="3" />
          <path d="M32 14h6c0 5-2 8-6 9" stroke="#F4A261" strokeWidth="3" />
          <rect x="20" y="28" width="8" height="6" fill="#0D7377" />
          <rect x="14" y="34" width="20" height="5" rx="2" fill="#0D7377" />
        </svg>
      )
    case 'robot':
      return (
        <svg {...common}>
          <rect x="12" y="14" width="24" height="20" rx="6" fill="#0D7377" />
          <circle cx="20" cy="24" r="3" fill="#E8F6F3" />
          <circle cx="28" cy="24" r="3" fill="#E8F6F3" />
          <rect x="18" y="30" width="12" height="3" rx="1.5" fill="#F4A261" />
          <rect x="22" y="8" width="4" height="6" fill="#2A9D8F" />
        </svg>
      )
    case 'map':
      return (
        <svg {...common}>
          <path d="M10 12l10-4 8 4 10-4v28l-10 4-8-4-10 4V12z" fill="#2A9D8F" />
          <path d="M20 8v28M28 12v28" stroke="#E8F6F3" strokeWidth="2" />
        </svg>
      )
    case 'star':
      return (
        <svg {...common}>
          <path
            d="M24 6l4.5 9.5L39 17l-7.5 7 2 10.5L24 29l-9.5 5.5 2-10.5L9 17l10.5-1.5L24 6z"
            fill="#E9C46A"
          />
        </svg>
      )
    case 'sparkle':
      return (
        <svg {...common}>
          <path d="M24 6l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9z" fill="#F4A261" />
          <path d="M36 28l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5z" fill="#E9C46A" />
        </svg>
      )
    case 'shield':
    default:
      return (
        <svg {...common}>
          <path d="M24 6l14 6v12c0 10-6 16-14 20-8-4-14-10-14-20V12l14-6z" fill="#0D7377" />
          <path d="M18 24l5 5 9-10" stroke="#E9C46A" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      )
  }
}
