import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Avatar } from './Avatar'
import { BadgeIcon } from './BadgeIcon'
import { BADGES } from '../data/badges'
import { ROBOTOPIA_MISSIONS } from '../data/missions'
import type { Language } from '../types'
import type { TranslationKey } from '../i18n/translations'

export function ParentPanel() {
  const {
    state,
    setScreen,
    tr,
    language,
    setLanguage,
    setParentPin,
    setSoundEnabled,
    resetProfile,
    setProfileLanguage,
    renameProfile,
  } = useApp()

  const [unlocked, setUnlocked] = useState(false)
  const [pinInput, setPinInput] = useState('')
  const [pinError, setPinError] = useState(false)
  const [newPin, setNewPin] = useState('')
  const [message, setMessage] = useState('')
  const [tab, setTab] = useState<'progress' | 'settings'>('progress')

  const tryUnlock = () => {
    if (pinInput === state.settings.parentPin) {
      setUnlocked(true)
      setPinError(false)
      setPinInput('')
    } else {
      setPinError(true)
    }
  }

  if (!unlocked) {
    return (
      <div className="screen parent-screen">
        <div className="parent-gate">
          <h1>{tr('parentPanel')}</h1>
          <p>{tr('parentPinPrompt')}</p>
          <p className="muted">{tr('parentPinHint')}</p>
          <input
            type="password"
            inputMode="numeric"
            maxLength={4}
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
            onKeyDown={(e) => e.key === 'Enter' && tryUnlock()}
            aria-label={tr('parentPinPrompt')}
          />
          {pinError && <p className="error-text">{tr('parentPinWrong')}</p>}
          <div className="btn-row">
            <button type="button" className="btn primary" onClick={tryUnlock}>
              {tr('unlock')}
            </button>
            <button type="button" className="btn ghost" onClick={() => setScreen('welcome')}>
              {tr('back')}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="screen parent-screen">
      <header className="panel-header">
        <button type="button" className="btn ghost" onClick={() => setScreen('welcome')}>
          {tr('back')}
        </button>
        <h1>{tr('parentTitle')}</h1>
        <div className="tabs">
          <button
            type="button"
            className={tab === 'progress' ? 'is-active' : ''}
            onClick={() => setTab('progress')}
          >
            {tr('parentProgress')}
          </button>
          <button
            type="button"
            className={tab === 'settings' ? 'is-active' : ''}
            onClick={() => setTab('settings')}
          >
            {tr('parentSettings')}
          </button>
        </div>
      </header>

      {message && <p className="toast">{message}</p>}

      {tab === 'progress' && (
        <div className="parent-profiles">
          {state.profiles.map((profile) => {
            const badges = BADGES.filter((b) => profile.badges.includes(b.id))
            const completed = profile.completedMissions.filter((id) =>
              ROBOTOPIA_MISSIONS.some((m) => m.id === id),
            ).length

            return (
              <article key={profile.id} className="parent-profile-card">
                <div className="parent-profile-head">
                  <Avatar characterId={profile.characterId} size={72} />
                  <div>
                    <h2>{profile.name}</h2>
                    <p>
                      {tr('lastActive')}:{' '}
                      {profile.lastActiveAt
                        ? new Date(profile.lastActiveAt).toLocaleString(
                            language === 'pl' ? 'pl-PL' : 'en-GB',
                          )
                        : tr('neverActive')}
                    </p>
                  </div>
                </div>
                <ul className="stat-list">
                  <li>
                    {tr('completedMissions')}: {completed}/{ROBOTOPIA_MISSIONS.length}
                  </li>
                  <li>
                    {tr('totalStars')}: {profile.stars}
                  </li>
                  <li>
                    {tr('totalXp')}: {profile.xp}
                  </li>
                  <li>
                    {tr('earnedBadges')}: {profile.badges.length}
                  </li>
                </ul>
                <div className="badge-row">
                  {badges.length === 0 && <p className="muted">{tr('noBadgesYet')}</p>}
                  {badges.map((b) => (
                    <div key={b.id} className="badge-chip" title={tr(b.titleKey as TranslationKey)}>
                      <BadgeIcon icon={b.icon} size={28} />
                      <span>{tr(b.titleKey as TranslationKey)}</span>
                    </div>
                  ))}
                </div>
                <div className="parent-actions">
                  <label>
                    {tr('language')}
                    <select
                      value={profile.language}
                      onChange={(e) =>
                        setProfileLanguage(profile.id, e.target.value as Language)
                      }
                    >
                      <option value="pl">{tr('polish')}</option>
                      <option value="en">{tr('english')}</option>
                    </select>
                  </label>
                  <label>
                    {tr('editName')}
                    <input
                      defaultValue={profile.name}
                      maxLength={16}
                      onBlur={(e) => renameProfile(profile.id, e.target.value)}
                    />
                  </label>
                  <button
                    type="button"
                    className="btn danger"
                    onClick={() => {
                      if (window.confirm(tr('resetConfirm'))) {
                        resetProfile(profile.id)
                        setMessage(tr('resetDone'))
                      }
                    }}
                  >
                    {tr('resetProgress')}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {tab === 'settings' && (
        <div className="parent-settings">
          <label>
            {tr('language')}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
            >
              <option value="pl">{tr('polish')}</option>
              <option value="en">{tr('english')}</option>
            </select>
          </label>

          <label className="toggle-row">
            <span>{tr('sound')}</span>
            <button
              type="button"
              className="btn secondary"
              onClick={() => setSoundEnabled(!state.settings.soundEnabled)}
            >
              {state.settings.soundEnabled ? tr('soundOn') : tr('soundOff')}
            </button>
          </label>

          <div className="pin-change">
            <h3>{tr('changePin')}</h3>
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={newPin}
              placeholder={tr('newPin')}
              onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
            />
            <button
              type="button"
              className="btn primary"
              disabled={newPin.length !== 4}
              onClick={() => {
                setParentPin(newPin)
                setNewPin('')
                setMessage(tr('pinSaved'))
              }}
            >
              {tr('savePin')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
