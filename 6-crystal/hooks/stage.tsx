import type { ClientModule } from 'claude-code'

import { COLUMNS, drawCrystal, type Ink, type Pose } from './crystal'
import { TIPS } from './tips'

export type StageProps = {
  /** The tip that the next click shows. */
  nextTip: number
  /** Whether a bubble fits above the crystal; without it the tip goes to a toast. */
  hasRoom: boolean
}

type State = { pose: Pose; tip: number | undefined }

const TICK_MS = 120
const SPIN_TICKS = 14
const HAPPY_TICKS = 22
const BUBBLE_TICKS = 125
/** At rest it turns by one facet, then stays still for a while. */
const REST_TICKS = 80
const TURN_TICKS = 10
const FACET = Math.PI / 3
const YAW = 0.35
const PINK = '#FF3D7F'
const STILL: Pose = { yaw: YAW, face: '>_ ', spark: 0 }

const INKS: Record<Ink, { color: string; bold?: boolean }> = {
  edge: { color: 'text' },
  facet: { color: 'inactive' },
  face: { color: PINK, bold: true },
  spark: { color: PINK },
}

function poseAt(tick: number, clickedAt: number | undefined): Pose {
  const since = clickedAt === undefined ? Infinity : tick - clickedAt
  if (since < HAPPY_TICKS) {
    const spin = Math.min(1, since / SPIN_TICKS)
    return {
      yaw: YAW + spin * FACET * 6,
      face: '^_^',
      spark: since < SPIN_TICKS ? 1 + (Math.floor(since / 2) % 3) : 0,
    }
  }
  const turn = Math.min(1, (tick % REST_TICKS) / TURN_TICKS)
  return { ...STILL, yaw: YAW + turn * FACET, face: tick % 20 < 3 ? '>  ' : '>_ ' }
}

const isSame = (a: State | undefined, b: State): boolean =>
  JSON.stringify(a) === JSON.stringify(b)

function start(surface: Parameters<ClientModule<StageProps, State>>[1], latest: { props: StageProps }): void {
  let tick = TURN_TICKS
  let clickedAt: number | undefined
  let tip: number | undefined
  let next: number | undefined

  const show = (): void => {
    const pose = surface.isMotionReduced ? STILL : poseAt(tick, clickedAt)
    const state = { pose, tip }
    if (!isSame(surface.state, state)) surface.setState(state)
  }
  surface.every(TICK_MS, () => {
    tick += 1
    if (clickedAt !== undefined && tick - clickedAt > BUBBLE_TICKS) tip = undefined
    if (surface.isWindowFocused) show()
  })
  surface.onPointer(event => {
    if (event.type !== 'down' || event.button !== 'left') return
    const { hasRoom, nextTip } = latest.props
    const index = (next ?? nextTip) % TIPS.length
    next = (index + 1) % TIPS.length
    clickedAt = tick
    tip = hasRoom ? index : undefined
    surface.post({ shown: index, isToast: !hasRoom })
    show()
  })
  surface.setState({ pose: STILL, tip: undefined })
}

/** The props as last handed in, for the listeners, which are set once. */
const latestOf = new WeakMap<object, { props: StageProps }>()

const Stage: ClientModule<StageProps, State> = (props, surface) => {
  const { Box, Text } = surface.elements
  const latest = latestOf.get(surface) ?? { props }
  latest.props = props
  latestOf.set(surface, latest)
  if (surface.state === undefined) start(surface, latest)
  const { pose, tip } = surface.state ?? { pose: STILL, tip: undefined }

  return (
    <Box flexDirection="column" alignItems="flex-end">
      {tip !== undefined && (
        <Box borderStyle="round" borderColor={PINK} paddingX={1}>
          <Text wrap="wrap">{TIPS[tip]}</Text>
        </Box>
      )}
      <Box flexDirection="column" width={COLUMNS}>
        {drawCrystal(pose).map(parts => (
          <Text wrap="clip">
            {parts.map(({ text, ink }) => (
              <Text {...INKS[ink]}>{text}</Text>
            ))}
          </Text>
        ))}
      </Box>
    </Box>
  )
}

export default Stage
