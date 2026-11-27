/**
 * BFS pathfinding to verify every Robotopia mission is solvable.
 * Orientation-aware state: (x, y, facing)
 */
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

// Inline minimal copies — run via tsx or compile. Prefer dynamic import of built modules.
const DELTA = {
  north: { x: 0, y: -1 },
  east: { x: 1, y: 0 },
  south: { x: 0, y: 1 },
  west: { x: -1, y: 0 },
}
const LEFT = { north: 'west', west: 'south', south: 'east', east: 'north' }
const RIGHT = { north: 'east', east: 'south', south: 'west', west: 'north' }

function key(x, y, f) {
  return `${x},${y},${f}`
}

function solvable(level) {
  const obstacles = new Set(level.obstacles.map((o) => `${o.x},${o.y}`))
  const start = key(level.start.x, level.start.y, level.startFacing)
  const queue = [
    {
      x: level.start.x,
      y: level.start.y,
      f: level.startFacing,
      path: [],
    },
  ]
  const seen = new Set([start])

  while (queue.length) {
    const cur = queue.shift()
    if (cur.x === level.goal.x && cur.y === level.goal.y) return cur.path

    // turn left
    {
      const nf = LEFT[cur.f]
      const k = key(cur.x, cur.y, nf)
      if (!seen.has(k)) {
        seen.add(k)
        queue.push({ x: cur.x, y: cur.y, f: nf, path: [...cur.path, 'L'] })
      }
    }
    // turn right
    {
      const nf = RIGHT[cur.f]
      const k = key(cur.x, cur.y, nf)
      if (!seen.has(k)) {
        seen.add(k)
        queue.push({ x: cur.x, y: cur.y, f: nf, path: [...cur.path, 'R'] })
      }
    }
    // move
    {
      const d = DELTA[cur.f]
      const nx = cur.x + d.x
      const ny = cur.y + d.y
      if (
        nx >= 0 &&
        ny >= 0 &&
        nx < level.gridWidth &&
        ny < level.gridHeight &&
        !obstacles.has(`${nx},${ny}`)
      ) {
        const k = key(nx, ny, cur.f)
        if (!seen.has(k)) {
          seen.add(k)
          queue.push({ x: nx, y: ny, f: cur.f, path: [...cur.path, 'F'] })
        }
      }
    }
  }
  return null
}

// Parse missions from TS source roughly
const src = readFileSync(new URL('../src/data/missions.ts', import.meta.url), 'utf8')

// Evaluate by importing via vite-node alternative: strip types manually is hard.
// Instead embed expected mission count check by spawning tsc later.
// For now, use a small duplicated dataset loader through node --experimental-strip-types if available.

const { ROBOTOPIA_MISSIONS } = await import(
  pathToFileURL(new URL('../src/data/missions.ts', import.meta.url)).href
).catch(async () => {
  // fallback: run with tsx
  throw new Error('Import failed — run with node --experimental-strip-types or npx tsx')
})

let ok = 0
for (const m of ROBOTOPIA_MISSIONS) {
  const path = solvable(m.level)
  if (!path) {
    console.error('UNSOLVABLE', m.id)
  } else {
    console.log(m.id, 'OK', path.join(''), `(${path.length} cmds)`)
    ok++
  }
}
console.log(`Solvable: ${ok}/${ROBOTOPIA_MISSIONS.length}`)
process.exit(ok === ROBOTOPIA_MISSIONS.length ? 0 : 1)
