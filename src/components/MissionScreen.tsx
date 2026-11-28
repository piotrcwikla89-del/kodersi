import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useApp } from '../context/AppContext'
import { getMissionById, getNextMission } from '../data/missions'
import { GameBoard } from './GameBoard'
import { BlocklyWorkspace, type BlocklyApi } from './BlocklyWorkspace'
import { executeProgram } from '../game/robotEngine'
import { BadgeIcon } from './BadgeIcon'
import { BADGES } from '../data/badges'
import type { Direction, Position, RobotCommand } from '../types'
import type { TranslationKey } from '../i18n/translations'
import { GuideCharacter } from './GuideCharacter'

type Phase = 'idle' | 'running' | 'success' | 'fail'

export function MissionScreen() {
  const {
    tr,
    language,
    activeMissionId,
    activeProfile,
    setScreen,
    setActiveMissionId,
    attemptMission,
    finishMission,
  } = useApp()

  const mission = activeMissionId ? getMissionById(activeMissionId) : undefined
  const blocklyRef = useRef<BlocklyApi | null>(null)

  const [robot, setRobot] = useState<Position>({ x: 0, y: 0 })
  const [facing, setFacing] = useState<Direction>('north')
  const [phase, setPhase] = useState<Phase>('idle')
  const [failReason, setFailReason] = useState<string>('')
  const [hintOpen, setHintOpen] = useState(false)
  const [hintIndex, setHintIndex] = useState(0)
  const [bump, setBump] = useState(false)
  const [earnedStars, setEarnedStars] = useState(0)
  const [earnedXp, setEarnedXp] = useState(0)
  const [newBadges, setNewBadges] = useState<string[]>([])
  const runToken = useRef(0)

  useEffect(() => {
    if (!mission) return
    setRobot({ ...mission.level.start })
    setFacing(mission.level.startFacing)
    setPhase('idle')
    setFailReason('')
    setHintOpen(false)
    setHintIndex(0)
    setBump(false)
    setNewBadges([])
    blocklyRef.current?.clear()
  }, [mission])

  const onBlocklyReady = useCallback((api: BlocklyApi) => {
    blocklyRef.current = api
  }, [])

  const availableBlocks = useMemo(
    () => mission?.level.availableBlocks ?? [],
    [mission],
  )

  useEffect(() => {
    if (!mission || !activeProfile) setScreen('world')
  }, [mission, activeProfile, setScreen])

  if (!mission || !activeProfile) return null

  const resetBoard = () => {
    runToken.current += 1
    setRobot({ ...mission.level.start })
    setFacing(mission.level.startFacing)
    setPhase('idle')
    setFailReason('')
    setBump(false)
  }

  const resetAll = () => {
    resetBoard()
    blocklyRef.current?.clear()
  }

  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

  const runProgram = async () => {
    if (phase === 'running') return
    const commands = (blocklyRef.current?.getCommands() ?? []) as RobotCommand[]

    if (commands.length === 0) {
      setPhase('fail')
      setFailReason(tr('failEmpty'))
      return
    }

    attemptMission(mission.id)
    resetBoard()
    setPhase('running')

    const token = ++runToken.current
    const result = executeProgram(commands, mission.level)

    // Animate from step 1 (step 0 is initial)
    for (let i = 1; i < result.steps.length; i++) {
      if (token !== runToken.current) return
      const step = result.steps[i]
      setRobot({ ...step.position })
      setFacing(step.facing)
      if (!step.success) {
        setBump(true)
        await sleep(280)
        setBump(false)
      }
      await sleep(420)
    }

    if (token !== runToken.current) return

    if (result.success) {
      const stars = mission.starsOnComplete
      const xp = mission.xpReward
      const badges = finishMission(mission.id, stars, xp, commands.length)
      setEarnedStars(stars)
      setEarnedXp(xp)
      setNewBadges(badges)
      setPhase('success')
    } else {
      let reason = tr('failMiss')
      if (result.hitObstacle) reason = tr('failObstacle')
      if (result.outOfBounds) reason = tr('failBounds')
      setFailReason(reason)
      setPhase('fail')
    }
  }

  const next = getNextMission(mission.id)
  const hints = mission.level.hintKeys

  return (
    <div className="screen mission-screen">
      <header className="mission-header">
        <button
          type="button"
          className="btn ghost"
          onClick={() => {
            runToken.current += 1
            setScreen('world')
          }}
        >
          {tr('back')}
        </button>
        <div className="mission-title-block">
          <span>
            {tr('mission')} {mission.order}
          </span>
          <h1>{tr(mission.titleKey as TranslationKey)}</h1>
        </div>
        <button
          type="button"
          className="btn secondary"
          onClick={() => {
            if (!hintOpen) {
              setHintOpen(true)
              setHintIndex(0)
            } else if (hintIndex < hints.length - 1) {
              setHintIndex((i) => i + 1)
            } else {
              setHintOpen(false)
            }
          }}
        >
          {hintOpen ? tr('hideHint') : tr('showHint')}
        </button>
      </header>

      <div className="mission-story">
        <GuideCharacter characterId={activeProfile.characterId} mood="happy" />
        <div>
          <p>
            <strong>{tr('story')}:</strong> {tr(mission.storyKey as TranslationKey)}
          </p>
          <p>
            <strong>{tr('task')}:</strong> {tr(mission.goalKey as TranslationKey)}
          </p>
          {hintOpen && (
            <p className="hint-box">
              <strong>{tr('hint')}:</strong>{' '}
              {tr(hints[hintIndex] as TranslationKey)}
            </p>
          )}
        </div>
      </div>

      <div className="mission-workspace">
        <section className="board-panel" aria-label={tr('goal')}>
          <GameBoard
            level={mission.level}
            robot={robot}
            facing={facing}
            robotId={activeProfile.robotId}
            bump={bump}
            celebrating={phase === 'success'}
          />
          <div className="mission-controls">
            <button
              type="button"
              className="btn primary"
              onClick={() => void runProgram()}
              disabled={phase === 'running'}
            >
              {phase === 'running' ? tr('running') : tr('start')}
            </button>
            <button type="button" className="btn secondary" onClick={resetAll}>
              {tr('reset')}
            </button>
          </div>
          {phase === 'fail' && (
            <div className="feedback fail">
              <strong>{tr('failTitle')}</strong>
              <p>{failReason}</p>
              <button type="button" className="btn secondary" onClick={resetBoard}>
                {tr('tryAgain')}
              </button>
            </div>
          )}
          {phase === 'idle' && <p className="press-start">{tr('pressStart')}</p>}
        </section>

        <section className="editor-panel" aria-label={tr('program')}>
          <h2>{tr('program')}</h2>
          <BlocklyWorkspace
            key={`${mission.id}-${language}`}
            language={language}
            availableBlocks={availableBlocks}
            onReady={onBlocklyReady}
          />
        </section>
      </div>

      {phase === 'success' && (
        <div className="modal-backdrop" role="dialog" aria-modal>
          <div className="modal success-modal">
            <GuideCharacter characterId={activeProfile.characterId} mood="cheer" />
            <h2>{tr('successTitle')}</h2>
            <p>{tr('successBody')}</p>
            <p>
              {tr('starsEarned')}: {'★'.repeat(earnedStars)}
            </p>
            <p>
              {tr('xpEarned')}: +{earnedXp}
            </p>
            {newBadges.length > 0 && (
              <div className="new-badges">
                <strong>{tr('newBadge')}</strong>
                {newBadges.map((id) => {
                  const badge = BADGES.find((b) => b.id === id)
                  if (!badge) return null
                  return (
                    <div key={id} className="badge-chip">
                      <BadgeIcon icon={badge.icon} size={28} />
                      <span>{tr(badge.titleKey as TranslationKey)}</span>
                    </div>
                  )
                })}
              </div>
            )}
            {!next && <p className="finale">{tr('allMissionsDone')}</p>}
            <div className="btn-row">
              {next && (
                <button
                  type="button"
                  className="btn primary"
                  onClick={() => setActiveMissionId(next.id)}
                >
                  {tr('nextMission')}
                </button>
              )}
              <button
                type="button"
                className="btn secondary"
                onClick={() => {
                  setPhase('idle')
                  resetBoard()
                }}
              >
                {tr('replay')}
              </button>
              <button
                type="button"
                className="btn ghost"
                onClick={() => setScreen('world')}
              >
                {tr('backToWorld')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
