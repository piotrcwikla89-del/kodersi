interface AvatarProps {
  avatarId: string
  size?: number
  className?: string
}

const THEMES: Record<
  string,
  { hat: string; hatDeep: string; shirt: string; shirtDeep: string; skin: string }
> = {
  'avatar-1': {
    hat: '#0EA5A8',
    hatDeep: '#0B6E71',
    shirt: '#FF8A4C',
    shirtDeep: '#E56A2C',
    skin: '#FFE0C2',
  },
  'avatar-2': {
    hat: '#FF7A59',
    hatDeep: '#D94E2E',
    shirt: '#19B3A6',
    shirtDeep: '#0E8178',
    skin: '#FFE8D0',
  },
}

export function Avatar({ avatarId, size = 72, className = '' }: AvatarProps) {
  const t = THEMES[avatarId] ?? THEMES['avatar-1']

  return (
    <div
      className={`avatar-3d ${className}`}
      style={{ width: size, height: size, ['--hat' as string]: t.hat, ['--hat-deep' as string]: t.hatDeep, ['--shirt' as string]: t.shirt, ['--shirt-deep' as string]: t.shirtDeep, ['--skin' as string]: t.skin }}
      aria-hidden
    >
      <div className="avatar-ring" />
      <div className="avatar-figure">
        <div className="avatar-hat" />
        <div className="avatar-head">
          <span className="eye left" />
          <span className="eye right" />
          <span className="smile" />
        </div>
        <div className="avatar-body" />
      </div>
    </div>
  )
}
