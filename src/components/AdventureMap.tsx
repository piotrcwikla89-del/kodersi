import { useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { WORLDS } from '../data/worlds'
import { Avatar } from './Avatar'
import { GuideCharacter } from './GuideCharacter'
import { profileLevel } from '../storage/appStore'
import type { TranslationKey } from '../i18n/translations'

export function AdventureMap() {
  const {
    tr,
    activeProfile,
    setScreen,
    setActiveWorldId,
    setLanguage,
    language,
  } = useApp()

  useEffect(() => {
    if (!activeProfile) setScreen('welcome')
  }, [activeProfile, setScreen])

  if (!activeProfile) return null

  const level = profileLevel(activeProfile.xp)

  return (
    <div className="screen map-screen">
      <header className="map-header">
        <button type="button" className="btn ghost" onClick={() => setScreen('welcome')}>
          {tr('back')}
        </button>
        <div className="map-profile">
          <Avatar characterId={activeProfile.characterId} size={56} />
          <div>
            <strong>{activeProfile.name}</strong>
            <span>
              {tr('level')} {level} · {tr('stars')} {activeProfile.stars} · {tr('xp')}{' '}
              {activeProfile.xp}
            </span>
          </div>
        </div>
        <div className="map-actions">
          <div className="lang-switch">
            <button
              type="button"
              className={language === 'pl' ? 'is-active' : ''}
              onClick={() => setLanguage('pl')}
            >
              PL
            </button>
            <button
              type="button"
              className={language === 'en' ? 'is-active' : ''}
              onClick={() => setLanguage('en')}
            >
              EN
            </button>
          </div>
          <button type="button" className="btn secondary" onClick={() => setScreen('rewards')}>
            {tr('rewards')}
          </button>
        </div>
      </header>

      <main className="map-main">
        <div className="map-intro">
          <GuideCharacter characterId={activeProfile.characterId} />
          <div>
            <h1>{tr('adventureMap')}</h1>
            <p>{tr('chooseWorld')}</p>
          </div>
        </div>

        <div className="world-path">
          {WORLDS.map((world, index) => {
            const unlocked =
              !world.locked && activeProfile.unlockedWorlds.includes(world.id)
            return (
              <button
                key={world.id}
                type="button"
                className={`world-node ${unlocked ? 'is-open' : 'is-locked'}`}
                style={{ ['--world-color' as string]: world.themeColor }}
                disabled={!unlocked}
                onClick={() => {
                  if (!unlocked) return
                  setActiveWorldId(world.id)
                  setScreen('world')
                }}
              >
                <span className="world- ord">{index + 1}</span>
                <span className="world-body">
                  <strong>{tr(world.titleKey as TranslationKey)}</strong>
                  <span>{tr(world.descriptionKey as TranslationKey)}</span>
                  {!unlocked && (
                    <em>
                      {tr('worldLockedBadge')} · {tr('comingSoon')}
                    </em>
                  )}
                </span>
              </button>
            )
          })}
        </div>
      </main>
    </div>
  )
}
