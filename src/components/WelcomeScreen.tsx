import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Avatar } from './Avatar'
import { GuideCharacter } from './GuideCharacter'
import { CharacterPicker } from './CharacterPicker'
import type { Language } from '../types'

export function WelcomeScreen() {
  const {
    state,
    tr,
    language,
    setLanguage,
    selectProfile,
    setScreen,
  } = useApp()
  const [pickerProfileId, setPickerProfileId] = useState<string | null>(null)

  const onLang = (lang: Language) => setLanguage(lang)
  const previewCharacter = state.profiles[0]?.characterId ?? 'casual'

  return (
    <div className="screen welcome-screen">
      <div className="welcome-sky" aria-hidden>
        <span className="sparkle" style={{ top: '14%', left: '22%' }} />
        <span className="sparkle" style={{ top: '22%', left: '68%', animationDelay: '0.6s' }} />
        <span className="sparkle" style={{ top: '38%', left: '48%', animationDelay: '1.2s' }} />
        <span className="sparkle" style={{ top: '18%', left: '84%', animationDelay: '1.8s' }} />
        <span className="sparkle" style={{ top: '48%', left: '12%', animationDelay: '0.9s' }} />
      </div>
      <div className="welcome-hills" aria-hidden>
        <span className="hill h1" />
        <span className="hill h2" />
        <span className="hill h3" />
      </div>
      <header className="welcome-header">
        <div className="lang-switch" role="group" aria-label={tr('language')}>
          <button
            type="button"
            className={language === 'pl' ? 'is-active' : ''}
            onClick={() => onLang('pl')}
          >
            PL
          </button>
          <button
            type="button"
            className={language === 'en' ? 'is-active' : ''}
            onClick={() => onLang('en')}
          >
            EN
          </button>
        </div>
        <button
          type="button"
          className="parent-link"
          onClick={() => setScreen('parent')}
        >
          {tr('parentPanel')}
        </button>
      </header>

      <main className="welcome-main">
        <div className="brand-block">
          <div className="brand-hero">
            <GuideCharacter characterId={previewCharacter} className="welcome-guide" />
            <div className="brand-copy">
              <h1 className="brand-title">{tr('appName')}</h1>
              <p className="brand-tagline">{tr('appTagline')}</p>
            </div>
          </div>
        </div>

        <section className="profile-pick" aria-label={tr('chooseProfile')}>
          <h2>{tr('chooseProfile')}</h2>
          <div className="profile-grid">
            {state.profiles.map((profile) => {
              const hasProgress = profile.completedMissions.length > 0 || profile.xp > 0
              return (
                <article key={profile.id} className="profile-card">
                  <button
                    type="button"
                    className="profile-select"
                    onClick={() => selectProfile(profile.id)}
                  >
                    <Avatar characterId={profile.characterId} size={110} />
                    <span className="profile-name">{profile.name}</span>
                    <span className="profile-meta">
                      {hasProgress
                        ? `${tr('stars')}: ${profile.stars} · ${tr('xp')}: ${profile.xp}`
                        : tr('startAdventure')}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="text-btn"
                    onClick={() => setPickerProfileId(profile.id)}
                  >
                    {tr('chooseLook')}
                  </button>
                </article>
              )
            })}
          </div>
        </section>
      </main>

      {pickerProfileId && (
        <CharacterPicker
          profileId={pickerProfileId}
          onClose={() => setPickerProfileId(null)}
        />
      )}
    </div>
  )
}
