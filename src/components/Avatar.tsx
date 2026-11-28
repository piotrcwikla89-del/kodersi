interface AvatarProps {
  avatarId: string
  size?: number
  className?: string
}

const SRC: Record<string, string> = {
  'avatar-1': '/assets/avatars/avatar-1.png',
  'avatar-2': '/assets/avatars/avatar-2.png',
}

export function Avatar({ avatarId, size = 72, className = '' }: AvatarProps) {
  const src = SRC[avatarId] ?? SRC['avatar-1']

  return (
    <div
      className={`sprite-avatar ${className}`}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <div className="sprite-avatar-ring" />
      <img src={src} alt="" draggable={false} />
    </div>
  )
}
