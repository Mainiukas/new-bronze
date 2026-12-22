import { useEffect, useEffectEvent, useState } from 'react'
import type { SeatClock } from '../components/brass/clock'
import { timeControl } from '../rules/config/game'
import { currentPlayerId } from '../rules/engine'
import { flagSeat, type BrassMatch } from '../rules/match'
import { isGameModeId } from '../data/gameModes'

const TICK_MS = 250

interface LocalClock {
  /** Each person's clock, for the turn order. Undefined in an untimed match. */
  clocks?: Record<number, SeatClock>
  /** The match's clocks once `seat` has confirmed moves; the increment comes when their turn is over. */
  charge: (seat: number, turnOver: boolean) => readonly number[] | undefined
}

/**
 * The chess clocks of a Blitz or Bullet match on this device. The clock of
 * the person to move runs until they confirm (Undo doesn't give time back),
 * and stands still while `held` (a dialog is open, or the device is changing
 * hands). Out of time: a computer plays their seat from there, and they
 * finish last, as online.
 */
export function useLocalClock(match: BrassMatch, enabled: boolean, held: boolean, onFlag: (match: BrassMatch, seat: number) => void): LocalClock {
  const { state } = match
  const saved = enabled ? match.clocks : undefined
  // Time used since this position began (a new position starts again from 0).
  const [used, setUsed] = useState({ state, ms: 0 })
  const spent = used.state === state ? used.ms : 0
  const seat = saved && !state.finished && !state.players[currentPlayerId(state)].isAI ? currentPlayerId(state) : null
  const running = seat !== null && !held

  const tick = useEffectEvent((ms: number) => {
    if (seat === null || !saved) return
    if (spent + ms >= saved[seat]) onFlag(flagSeat(match, seat), seat)
    else setUsed({ state, ms: spent + ms })
  })
  useEffect(() => {
    if (!running) return
    let last = performance.now()
    const timer = window.setInterval(() => {
      const now = performance.now()
      tick(now - last)
      last = now
    }, TICK_MS)
    return () => window.clearInterval(timer)
  }, [running])

  if (!saved || !isGameModeId(match.modeId)) return { charge: () => match.clocks }
  const control = timeControl(match.modeId, saved.length)
  const clocks: Record<number, SeatClock> = {}
  saved.forEach((ms, i) => {
    if (state.players[i].isAI && !match.flagged?.includes(i)) return
    clocks[i] = { ms: i === seat ? ms - spent : ms, total: control.baseMs, running: i === seat && running, timeouts: 0 }
  })
  return {
    clocks,
    charge: (player, turnOver) => saved.map((ms, i) => (i === player ? Math.max(1, ms - spent) + (turnOver ? control.incrementMs : 0) : ms)),
  }
}
