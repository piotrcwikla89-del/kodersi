import * as Blockly from 'blockly/core'

export function registerKodersiBlocks(labels: {
  moveForward: string
  turnLeft: string
  turnRight: string
}): void {
  Blockly.Blocks['kodersi_move_forward'] = {
    init(this: Blockly.Block) {
      this.appendDummyInput().appendField(labels.moveForward)
      this.setPreviousStatement(true, null)
      this.setNextStatement(true, null)
      this.setColour('#0D7377')
      this.setTooltip(labels.moveForward)
    },
  }

  Blockly.Blocks['kodersi_turn_left'] = {
    init(this: Blockly.Block) {
      this.appendDummyInput().appendField(labels.turnLeft)
      this.setPreviousStatement(true, null)
      this.setNextStatement(true, null)
      this.setColour('#2A9D8F')
      this.setTooltip(labels.turnLeft)
    },
  }

  Blockly.Blocks['kodersi_turn_right'] = {
    init(this: Blockly.Block) {
      this.appendDummyInput().appendField(labels.turnRight)
      this.setPreviousStatement(true, null)
      this.setNextStatement(true, null)
      this.setColour('#E9C46A')
      this.setTooltip(labels.turnRight)
    },
  }
}

export function commandsFromWorkspace(workspace: Blockly.Workspace): string[] {
  const top = workspace.getTopBlocks(true)
  if (top.length === 0) return []

  // Prefer a single stack; use the first top block chain
  const commands: string[] = []
  let block: Blockly.Block | null = top[0]

  while (block) {
    switch (block.type) {
      case 'kodersi_move_forward':
        commands.push('move_forward')
        break
      case 'kodersi_turn_left':
        commands.push('turn_left')
        break
      case 'kodersi_turn_right':
        commands.push('turn_right')
        break
      default:
        break
    }
    block = block.getNextBlock()
  }

  return commands
}

export function buildToolbox(available: string[]): Blockly.utils.toolbox.ToolboxDefinition {
  const contents: Blockly.utils.toolbox.FlyoutItemInfo[] = []

  if (available.includes('move_forward')) {
    contents.push({ kind: 'block', type: 'kodersi_move_forward' })
  }
  if (available.includes('turn_left')) {
    contents.push({ kind: 'block', type: 'kodersi_turn_left' })
  }
  if (available.includes('turn_right')) {
    contents.push({ kind: 'block', type: 'kodersi_turn_right' })
  }

  return {
    kind: 'flyoutToolbox',
    contents,
  }
}
