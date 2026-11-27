import { useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { getMissionsForWorld } from '../data/missions'
import { WORLDS } from '../data/worlds'
import type { TranslationKey } from '../i18n/translations'

export function WorldScreen() {
  const {
    tr,
    activeWorldId,
    activeProfile,
    setScreen,
    setActiveMissionId,
  } = useApp()

  const world = WORLDS.find((w) => w.id === activeWorldId)
  const missions = activeWorldId ? getMissionsForWorld(activeWorldId) : []

  useEffect(() => {
    if (!world || !activeProfile) setScreen('map')
  }, [world, activeProfile, setScreen])

  if (!world || !activeProfile) return null

  const isMissionUnlocked = (order: number, id: string) => {
    if (activeProfile.completedMissions.includes(id)) return true
    if (order === 1) return true
    const prev = missions.find((m) => m.order === order - 1)
    return prev ? activeProfile.completedMissions.includes(prev.id) : false
  }

  const difficultyLabel = (d: 1 | 2 | 3) =>
    tr(`difficulty${d}` as TranslationKey)

  return (
    <div className="screen world-screen">
      <header className="panel-header">
        <button
          type="button"
          className="btn ghost"
          onClick={() => setScreen('map')}
        >
          {tr('back')}
        </button>
        <div>
          <h1>{tr(world.titleKey as TranslationKey)}</h1>
          <p>{tr(world.descriptionKey as TranslationKey)}</p>
        </div>
      </header>

      <div className="mission-grid">
        {missions.map((mission) => {
          const unlocked = isMissionUnlocked(mission.order, mission.id)
          const progress = activeProfile.missionProgress[mission.id]
          const done = progress?.completed

          return (
            <button
              key={mission.id}
              type="button"
              className={`mission-card ${done ? 'is-done' : ''} ${
                unlocked ? '' : 'is-locked'
              }`}
              disabled={!unlocked}
              onClick={() => {
                if (!unlocked) return
                setActiveMissionId(mission.id)
                setScreen('mission')
              }}
            >
              <span className="mission-num">
                {tr('mission')} {mission.order}
              </span>
              <strong>{tr(mission.titleKey as TranslationKey)}</strong>
              <span className="mission-diff">
                {tr('difficulty')}: {difficultyLabel(mission.difficulty)}
              </span>
              {done && (
                <span className="mission-stars">
                  {'★'.repeat(progress.stars)}
                  {'☆'.repeat(3 - progress.stars)}
                </span>
              )}
              {!unlocked && <em>{tr('missionLocked')}</em>}
            </button>
          )
        })}
      </div>
    </div>
  )
}
