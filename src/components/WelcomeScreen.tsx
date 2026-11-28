import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Avatar } from './Avatar'
import { GuideCharacter } from './GuideCharacter'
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
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draftName, setDraftName] = useState('')
  const { renameProfile } = useApp()

  const onLang = (lang: Language) => setLanguage(lang)

  return (
    <div className="screen welcome-screen">
      <div className="welcome-sky" />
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
            <GuideCharacter mood="cheer" className="welcome-guide" />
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
                    <Avatar avatarId={profile.avatarId} size={96} />
                    <span className="profile-name">{profile.name}</span>
                    <span className="profile-meta">
                      {hasProgress
                        ? `${tr('stars')}: ${profile.stars} · ${tr('xp')}: ${profile.xp}`
                        : tr('startAdventure')}
                    </span>
                  </button>
                  {editingId === profile.id ? (
                    <div className="profile-edit">
                      <input
                        value={draftName}
                        onChange={(e) => setDraftName(e.target.value)}
                        maxLength={16}
                        aria-label={tr('editName')}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          renameProfile(profile.id, draftName)
                          setEditingId(null)
                        }}
                      >
                        {tr('save')}
                      </button>
                      <button type="button" onClick={() => setEditingId(null)}>
                        {tr('cancel')}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="text-btn"
                      onClick={() => {
                        setEditingId(profile.id)
                        setDraftName(profile.name)
                      }}
                    >
                      {tr('editName')}
                    </button>
                  )}
                </article>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}
