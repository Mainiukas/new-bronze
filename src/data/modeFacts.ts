import { mapRingFor } from '../rules/match'
import { BOARD } from './board'
import type { GameModeId } from './gameModes'

/** Towns you can build in on a mode's map. */
export function townsInMode(id: GameModeId): number {
  const ring = mapRingFor(id)
  return BOARD.locations.filter((l) => l.type === 'city' && (l.ring ?? 1) <= ring).length
}
