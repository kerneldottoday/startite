/** The tip that the crystal's next click shows, counted from 0. */
export type CrystalTip = number

declare module 'claude-code' {
  interface PluginState {
    'startite-crystal': { isShown: boolean; nextTip: CrystalTip }
  }
}
