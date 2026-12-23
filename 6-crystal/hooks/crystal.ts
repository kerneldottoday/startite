/** The Startite crystal, small enough to sit beside the prompt. Pure: one pose in, rows of coloured parts out. */

export const COLUMNS = 11
export const ROWS = 6
const CENTER = 5
const FACE_ROW = 3
/** Half the crystal's width on each row; 0 is a tip. */
const HALF = [0, 2, 4, 4, 2, 0] as const

export type Ink = 'edge' | 'facet' | 'face' | 'spark'
export type Part = { text: string; ink: Ink }
export type Pose = {
  /** Turn around the vertical axis, in radians. */
  yaw: number
  face: string
  /** 0 for none, else which step of the sparkle to draw. */
  spark: number
}

const SPARKS = [
  [],
  [[1, 1], [4, 9]],
  [[0, 2], [1, 9], [5, 8]],
  [[0, 8], [4, 1], [5, 2]],
] as const

type Cell = { glyph: string; ink: Ink }

/** Where the front edges between facets cross a row, for a six-sided prism. */
function edgesAt(half: number, yaw: number): number[] {
  return Array.from({ length: 6 }, (_, k) => yaw + (k * Math.PI) / 3)
    .filter(angle => Math.sin(angle) > 0.05)
    .map(angle => Math.round(Math.cos(angle) * (half - 0.4)))
    .filter(x => Math.abs(x) < half - 1)
}

/** Edges lean toward the nearer tip. */
function slant(x: number, isTop: boolean): string {
  if (x === 0) return '|'
  return x < 0 === isTop ? '/' : '\\'
}

function drawRow(row: number, half: number, yaw: number): Map<number, Cell> {
  if (half === 0) {
    return new Map([[CENTER, { glyph: row === 0 ? '^' : 'v', ink: 'edge' }]])
  }
  const isWide = half === 4
  const isTop = row < FACE_ROW
  const cells = new Map<number, Cell>()
  for (const x of edgesAt(half, yaw)) {
    cells.set(CENTER + x, { glyph: isWide ? ':' : slant(x, isTop), ink: 'facet' })
  }
  for (const x of [-half, half]) {
    cells.set(CENTER + x, { glyph: isWide ? '|' : slant(x, isTop), ink: 'edge' })
  }
  return cells
}

/** Neighbouring cells of one ink become one part. */
function toParts(cells: ReadonlyMap<number, Cell>): Part[] {
  const parts: Part[] = []
  for (let x = 0; x < COLUMNS; x++) {
    const { glyph, ink } = cells.get(x) ?? { glyph: ' ', ink: 'edge' as const }
    const last = parts.at(-1)
    if (last?.ink === ink) last.text += glyph
    else parts.push({ text: glyph, ink })
  }
  return parts
}

export function drawCrystal({ yaw, face, spark }: Pose): Part[][] {
  const start = CENTER - Math.floor(face.length / 2)
  return HALF.map((half, row) => {
    const cells = drawRow(row, half, yaw)
    if (row === FACE_ROW) {
      cells.delete(start - 1)
      cells.delete(start + face.length)
      for (const [i, glyph] of [...face].entries()) {
        cells.set(start + i, { glyph, ink: 'face' })
      }
    }
    for (const [y, x] of SPARKS[spark % SPARKS.length] ?? []) {
      if (y === row && !cells.has(x)) cells.set(x, { glyph: '*', ink: 'spark' })
    }
    return toParts(cells)
  })
}
