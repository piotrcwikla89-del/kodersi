import { useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { BADGES } from '../data/badges'
import { BadgeIcon } from './BadgeIcon'
import { Avatar } from './Avatar'
import { profileLevel } from '../storage/appStore'
import type { TranslationKey } from '../i18n/translations'

export function RewardsScreen() {
  const { tr, activeProfile, setScreen } = useApp()

  useEffect(() => {
    if (!activeProfile) setScreen('welcome')
  }, [activeProfile, setScreen])

  if (!activeProfile) return null

  return (
    <div className="screen rewards-screen">
      <header className="panel-header">
        <button type="button" className="btn ghost" onClick={() => setScreen('map')}>
          {tr('back')}
        </button>
        <h1>{tr('collection')}</h1>
      </header>

      <div className="rewards-summary">
        <Avatar characterId={activeProfile.characterId} size={96} />
        <div>
          <h2>{activeProfile.name}</h2>
          <p>
            {tr('level')} {profileLevel(activeProfile.xp)} · {tr('stars')}{' '}
            {activeProfile.stars} · {tr('xp')} {activeProfile.xp}
          </p>
        </div>
      </div>

      <h3>{tr('badges')}</h3>
      <div className="badges-grid">
        {BADGES.map((badge) => {
          const earned = activeProfile.badges.includes(badge.id)
          return (
            <article
              key={badge.id}
              className={`badge-card ${earned ? 'is-earned' : 'is-locked'}`}
            >
              <BadgeIcon icon={badge.icon} size={48} />
              <strong>{tr(badge.titleKey as TranslationKey)}</strong>
              <p>{tr(badge.descriptionKey as TranslationKey)}</p>
              {!earned && <em>{tr('locked')}</em>}
            </article>
          )
        })}
      </div>
    </div>
  )
}
