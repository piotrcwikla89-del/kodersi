import { useApp } from '../context/AppContext'
import { CHARACTERS, ROBOTS } from '../data/characters'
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
          <CharacterViewer
            characterId={profile.characterId}
            className="picker-stage-view"
            autoRotate
            cameraPosition={[2.4, 1.55, 3]}
          />
          <CharacterViewer
            robotId={profile.robotId}
            className="picker-stage-view"
            autoRotate
            cameraPosition={[2.2, 1.3, 2.8]}
          />
        </div>

        <h3>{tr('heroModel')}</h3>
        <div className="picker-grid">
          {CHARACTERS.map((c) => {
            const selected = profile.characterId === c.id
            return (
              <button
                key={c.id}
                type="button"
                className={`picker-card text-only ${selected ? 'is-selected' : ''}`}
                onClick={() => updateProfileField(profileId, { characterId: c.id })}
              >
                <span className={`picker-swatch char-${c.id}`} aria-hidden />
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
                className={`picker-card text-only ${selected ? 'is-selected' : ''}`}
                onClick={() => updateProfileField(profileId, { robotId: r.id })}
              >
                <span className={`picker-swatch robot-${r.id}`} aria-hidden />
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
