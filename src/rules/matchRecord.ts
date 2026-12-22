/** One finished match as the Statistics page keeps it: read off the final position and its log. */

import { INDUSTRY_ORDER, type IndustryId } from './tileTable'
import type { GameState } from './state'

export interface MatchRecord {
  id: string
  /** When it finished (ms). */
  at: number
  /** Played on the game server (it has a replay under its id). */
  online: boolean
  modeId: string
  players: number
  /** 1 for the winner. */
  place: number
  score: number
  /** Over the whole match, both eras. */
  links: number
  sales: number
  loans: number
  /** Buildings built, by kind. */
  built: Record<IndustryId, number>
}

const zero = () => Object.fromEntries(INDUSTRY_ORDER.map((id) => [id, 0])) as Record<IndustryId, number>

export function matchRecord(state: GameState, seat: number, about: Pick<MatchRecord, 'id' | 'at' | 'online' | 'modeId' | 'place'>): MatchRecord {
  const record: MatchRecord = { ...about, players: state.players.length, score: state.players[seat].vp, links: 0, sales: 0, loans: 0, built: zero() }
  for (const entry of state.log) {
    if (!('player' in entry) || entry.player !== seat) continue
    if (entry.kind === 'build') record.built[entry.industry]++
    else if (entry.kind === 'network') record.links += entry.links.length
    else if (entry.kind === 'sell') record.sales++
    else if (entry.kind === 'loan') record.loans++
  }
  return record
}

/** A record read back from storage or the server, or null if it isn't one. */
export function parseMatchRecord(raw: unknown): MatchRecord | null {
  if (typeof raw !== 'object' || raw === null) return null
  const r = raw as Partial<MatchRecord>
  const count = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)
  if (typeof r.id !== 'string' || typeof r.modeId !== 'string') return null
  if (!count(r.at) || !count(r.players) || !count(r.place) || !count(r.score) || r.place < 1) return null
  const built = zero()
  for (const id of INDUSTRY_ORDER) if (count(r.built?.[id])) built[id] = r.built[id]
  const { id, at, modeId, players, place, score } = r
  return { id, at, modeId, players, place, score, online: r.online === true, links: count(r.links) ? r.links : 0, sales: count(r.sales) ? r.sales : 0, loans: count(r.loans) ? r.loans : 0, built }
}
