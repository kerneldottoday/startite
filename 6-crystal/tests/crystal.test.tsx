import { expect, mock, test } from 'claude-code/testing'
import type { On } from 'claude-code'
import type { Engine } from 'claude-code/testing'

import { COLUMNS, drawCrystal, ROWS } from '../hooks/crystal'
import { TIPS } from '../hooks/tips'

const CELL = {
  plugin: 'startite-crystal',
  component: 'BesidePrompt',
  surface: 'terminal',
  requestId: 'beside',
  props: { maxColumns: 40, floatRows: 20, floatColumns: 100, isWorking: false, view: {} },
} as const
const RUN = {
  command: 'crystal',
  args: '',
  origin: { kind: 'composer' },
  presentation: { isFullscreen: true, columns: 120 },
} as const
const CLICK = { type: 'down', x: 30, y: 2, button: 'left' } as const
const inside = (text: string | RegExp) => ({ in: 'crystal', type: 'Text', text })

async function begin($: Engine, on: On, stored: Record<string, unknown> = {}): Promise<void> {
  mock.store(on, stored)
  on('command.register', () => ({ value: { command: 'crystal' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
}

test('every pose keeps its size', () => {
  for (let yaw = 0; yaw < 7; yaw += 0.1) {
    for (let spark = 0; spark < 4; spark++) {
      const rows = drawCrystal({ yaw, face: '>_ ', spark }).map(parts => parts.map(p => p.text).join(''))
      expect(rows.length).toBe(ROWS)
      expect(rows.every(row => row.length === COLUMNS)).toBe(true)
    }
  }
})

test('/crystal shows it, then hides it', async ($, on) => {
  await begin($, on)
  for (const count of [0, 1, 0]) {
    const ui = await $.ui.mount(CELL)
    expect((await ui.findAll({ type: 'Client' })).length).toBe(count)
    await ui.unmount()
    await $.command.run(RUN)
  }
})

test('each click gives the next tip, and the bubble goes away', async ($, on) => {
  await begin($, on, { isShown: true, nextTip: TIPS.length - 1 })
  const ui = await $.ui.mount(CELL)
  expect(await ui.find(inside('>_ '))).toBeDefined()

  for (const tip of [TIPS.at(-1), TIPS[0], TIPS[1]]) {
    await ui.pointer(CLICK)
    await ui.advance(240)
    expect(await ui.find(inside(tip ?? 'none'))).toBeDefined()
    expect(await ui.find(inside('^_^'))).toBeDefined()
  }
  await ui.advance(20_000)
  expect(await ui.find(inside(TIPS[1] ?? 'none'))).toBeUndefined()
  await ui.unmount()
})

test('with no room for a bubble the tip is a toast', async ($, on) => {
  const toasts: string[] = []
  on('ui.toast', (_, e) => {
    toasts.push(e.text)
    return { value: undefined }
  })
  await begin($, on, { isShown: true })
  const ui = await $.ui.mount({ ...CELL, props: { ...CELL.props, floatRows: 3 } })
  await ui.pointer(CLICK)
  await ui.advance(240)
  expect(await ui.find(inside(TIPS[0] ?? 'none'))).toBeUndefined()
  expect(toasts).toEqual([TIPS[0]])
  await ui.unmount()
})
