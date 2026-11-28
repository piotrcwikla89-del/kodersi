import { useApp } from '../context/AppContext'
import { CHARACTERS, ROBOTS, getCharacter, getRobot } from '../data/characters'
import { CharacterViewer } from './three/CharacterViewer'
import type { TranslationKey } from '../i18n/translations'

interface CharacterPickerProps {
  profileId: string
  onClose: () => void
}

export function CharacterPicker({ profileId, onClose }: CharacterPickerProps) {
  const { state, tr, renameProfile, updateProfileField } = useApp()
  const profile = state.profiles.find((p) => p.id === profileId)
  if (!profile) return null

  const hero = getCharacter(profile.characterId)
  const robot = getRobot(profile.robotId)

  return (
    <div className="modal-backdrop" role="dialog" aria-modal>
      <div className="modal picker-modal">
        <header className="picker-header">
          <h2>{tr('chooseLook')}</h2>
          <button type="button" className="btn ghost" onClick={onClose}>
            {tr('close')}
          </button>
        </header>

        <p className="picker-hint">{tr('chooseLookHint')}</p>

        <div className="picker-stage">
          <div
            className="picker-stage-view cute-stage"
            style={{ ['--avatar-accent' as string]: hero.accent }}
          >
            <img
              src={hero.spritePath}
              alt=""
              style={{ filter: hero.spriteFilter }}
              className="cute-stage-img"
              draggable={false}
            />
            <strong>{tr(hero.nameKey as TranslationKey)}</strong>
          </div>
          <div
            className="picker-stage-view cute-stage robot-stage"
            style={{ ['--avatar-accent' as string]: robot.accent }}
          >
            <CharacterViewer
              robotId={profile.robotId}
              className="picker-robot-3d"
              autoRotate
              cameraPosition={[2.2, 1.3, 2.8]}
            />
            <strong>{tr(robot.nameKey as TranslationKey)}</strong>
          </div>
        </div>

        <h3>{tr('heroModel')}</h3>
        <div className="picker-grid">
          {CHARACTERS.map((c) => {
            const selected = profile.characterId === c.id
            return (
              <button
                key={c.id}
                type="button"
                className={`picker-card cute-pick ${selected ? 'is-selected' : ''}`}
                onClick={() => updateProfileField(profileId, { characterId: c.id })}
                style={{ ['--avatar-accent' as string]: c.accent }}
              >
                <span className="cute-pick-frame">
                  <img
                    src={c.spritePath}
                    alt=""
                    style={{ filter: c.spriteFilter }}
                    draggable={false}
                  />
                </span>
                <strong>{tr(c.nameKey as TranslationKey)}</strong>
              </button>
            )
          })}
        </div>

        <h3>{tr('robotModel')}</h3>
        <div className="picker-grid robots">
          {ROBOTS.map((r) => {
            const selected = profile.robotId === r.id
            return (
              <button
                key={r.id}
                type="button"
                className={`picker-card cute-pick ${selected ? 'is-selected' : ''}`}
                onClick={() => updateProfileField(profileId, { robotId: r.id })}
                style={{ ['--avatar-accent' as string]: r.accent }}
              >
                <span className="cute-pick-frame robot">
                  <img src={r.spritePath} alt="" draggable={false} />
                </span>
                <strong>{tr(r.nameKey as TranslationKey)}</strong>
              </button>
            )
          })}
        </div>

        <div className="picker-name">
          <label>
            {tr('editName')}
            <input
              defaultValue={profile.name}
              maxLength={16}
              onBlur={(e) => renameProfile(profileId, e.target.value)}
            />
          </label>
        </div>

        <button type="button" className="btn primary" onClick={onClose}>
          {tr('save')}
        </button>
      </div>
    </div>
  )
}
