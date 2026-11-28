interface GuideCharacterProps {
  mood?: 'happy' | 'cheer' | 'think'
  className?: string
}

export function GuideCharacter({ mood = 'happy', className = '' }: GuideCharacterProps) {
  return (
    <div className={`guide-3d ${className}`} data-mood={mood} aria-label="KODERSI guide">
      <div className="guide-3d-shadow" />
      <div className="guide-3d-figure">
        <div className="guide-spark s1" />
        <div className="guide-spark s2" />
        <div className="guide-hat">
          <span className="hat-band" />
          <span className="hat-pom" />
        </div>
        <div className="guide-head">
          <span className="cheek left" />
          <span className="cheek right" />
          <span className="eye left" />
          <span className="eye right" />
          <span className={`mouth ${mood}`} />
        </div>
        <div className="guide-torso">
          <span className="scarf" />
          <span className="badge" />
        </div>
        <div className="guide-arms">
          <span className="arm left" />
          <span className="arm right" />
        </div>
        <div className="guide-legs">
          <span />
          <span />
        </div>
      </div>
    </div>
  )
}
