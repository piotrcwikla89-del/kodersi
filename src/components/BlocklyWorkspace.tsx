import { useEffect, useRef } from 'react'
import * as Blockly from 'blockly/core'
import { javascriptGenerator } from 'blockly/javascript'
import 'blockly/blocks'
import type { BlockType, Language } from '../types'
import { buildToolbox, commandsFromWorkspace, registerKodersiBlocks } from '../blockly/blocks'
import { t } from '../i18n/translations'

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

  useEffect(() => {
    if (!containerRef.current) return

    registerKodersiBlocks({
      moveForward: t(language, 'moveForward'),
      turnLeft: t(language, 'turnLeft'),
      turnRight: t(language, 'turnRight'),
    })

    // Keep generator stubs so Blockly does not warn
    javascriptGenerator.forBlock['kodersi_move_forward'] = () => 'move_forward;\n'
    javascriptGenerator.forBlock['kodersi_turn_left'] = () => 'turn_left;\n'
    javascriptGenerator.forBlock['kodersi_turn_right'] = () => 'turn_right;\n'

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
      theme: Blockly.Themes.Classic,
    })

    workspaceRef.current = workspace

    const api: BlocklyApi = {
      getCommands: () => commandsFromWorkspace(workspace) as string[],
      clear: () => workspace.clear(),
      dispose: () => workspace.dispose(),
    }

    onReady(api)

    const resize = () => Blockly.svgResize(workspace)
    resize()
    window.addEventListener('resize', resize)

    return () => {
      window.removeEventListener('resize', resize)
      workspace.dispose()
      workspaceRef.current = null
    }
  }, [language, availableBlocks, onReady])

  return <div className="blockly-host" ref={containerRef} />
}
