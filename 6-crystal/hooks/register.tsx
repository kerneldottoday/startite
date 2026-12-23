import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import { COLUMNS } from './crystal'
import { TIPS } from './tips'

const CLIENT = 'crystal'
const BUBBLE_COLUMNS = 36
/** The crystal and the tallest bubble, less the rows of the prompt itself. */
const BUBBLE_ROWS = 8

const isShown = atom({ plugin: 'startite-crystal', key: 'isShown' } as const, false)
const nextTip = atom({ plugin: 'startite-crystal', key: 'nextTip' } as const, 0)

const isTip = (value: unknown): value is number =>
  Number.isInteger(value) && Number(value) >= 0 && Number(value) < TIPS.length

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'crystal',
      description: 'Show or hide the Startite crystal. Click it for a tip',
      immediate: true,
    })
    const shown = await $.store.get('isShown')
    const tip = await $.store.get('nextTip')
    await update($, isShown, () => shown === true)
    await update($, nextTip, () => (isTip(tip) ? tip : 0))

    return next(e)
  })

  on('command.run', { command: 'crystal' }, async $ => {
    const willShow = !(await read($, isShown))
    await update($, isShown, () => willShow)
    await $.store.set('isShown', willShow)

    return {
      text: willShow
        ? 'The crystal is beside your prompt. Click it for a tip. (Not there? Run /tui fullscreen, or widen the window.)'
        : 'The crystal is hidden. /crystal brings it back.',
      isTextDisplayOnly: true,
    }
  })

  on('ui.message', async ($, e, next) => {
    const { shown, isToast } = (e.data ?? {}) as { shown?: unknown; isToast?: unknown }
    if (e.element !== CLIENT || !isTip(shown)) return next(e)

    const following = (shown + 1) % TIPS.length
    await update($, nextTip, () => following)
    await $.store.set('nextTip', following)
    if (isToast === true) $.ui.toast(TIPS[shown] ?? '')

    return {}
  })

  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    if (e.surface !== 'terminal' && e.surface !== 'desktop') return next(e)
    const { maxColumns, floatRows, floatColumns } = e.props
    if (!(await read($, isShown)) || maxColumns < COLUMNS) return next(e)

    const { Box, Client } = $.ui.resolve(e)
    const props = { nextTip: await read($, nextTip), hasRoom: floatRows >= BUBBLE_ROWS }

    return (
      <Box width={COLUMNS} height={1}>
        <Box position="absolute" bottom={0} right={0}>
          <Client
            key="crystal"
            module="./stage.tsx"
            width={Math.max(COLUMNS, Math.min(BUBBLE_COLUMNS, floatColumns))}
            props={props}
          />
        </Box>
      </Box>
    )
  })
}
