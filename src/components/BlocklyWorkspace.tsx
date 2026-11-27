import { useEffect, useRef } from 'react'
import * as Blockly from 'blockly/core'
import * as En from 'blockly/msg/en'
import 'blockly/blocks'
import type { BlockType, Language } from '../types'
import { buildToolbox, commandsFromWorkspace, registerKodersiBlocks } from '../blockly/blocks'
import { t } from '../i18n/translations'

Blockly.setLocale(En as unknown as { [key: string]: string })

interface BlocklyWorkspaceProps {
  language: Language
  availableBlocks: BlockType[]
  onReady: (api: BlocklyApi) => void
}

export interface BlocklyApi {
  getCommands: () => string[]
  clear: () => void
  dispose: () => void
}

export function BlocklyWorkspace({
  language,
  availableBlocks,
  onReady,
}: BlocklyWorkspaceProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const workspaceRef = useRef<Blockly.WorkspaceSvg | null>(null)
  const onReadyRef = useRef(onReady)
  onReadyRef.current = onReady

  const blocksKey = availableBlocks.join(',')

  useEffect(() => {
    if (!containerRef.current) return

    registerKodersiBlocks({
      moveForward: t(language, 'moveForward'),
      turnLeft: t(language, 'turnLeft'),
      turnRight: t(language, 'turnRight'),
    })

    if (workspaceRef.current) {
      workspaceRef.current.dispose()
      workspaceRef.current = null
    }

    const workspace = Blockly.inject(containerRef.current, {
      toolbox: buildToolbox(availableBlocks),
      trashcan: true,
      scrollbars: true,
      move: {
        scrollbars: true,
        drag: true,
        wheel: true,
      },
      grid: {
        spacing: 20,
        length: 3,
        colour: '#cfe8e4',
        snap: true,
      },
      zoom: {
        controls: true,
        wheel: true,
        startScale: 1,
        maxScale: 1.4,
        minScale: 0.7,
      },
      renderer: 'geras',
    })

    workspaceRef.current = workspace

    const api: BlocklyApi = {
      getCommands: () => commandsFromWorkspace(workspace) as string[],
      clear: () => workspace.clear(),
      dispose: () => workspace.dispose(),
    }

    ;(window as unknown as { __kodersiBlockly?: Blockly.WorkspaceSvg }).__kodersiBlockly =
      workspace

    onReadyRef.current(api)

    const resize = () => Blockly.svgResize(workspace)
    resize()
    window.addEventListener('resize', resize)

    return () => {
      window.removeEventListener('resize', resize)
      const w = window as unknown as { __kodersiBlockly?: Blockly.WorkspaceSvg }
      if (w.__kodersiBlockly === workspace) delete w.__kodersiBlockly
      workspace.dispose()
      workspaceRef.current = null
    }
    // availableBlocks captured via blocksKey
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language, blocksKey])

  return <div className="blockly-host" ref={containerRef} />
}
