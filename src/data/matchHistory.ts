/**
 * The matches finished on this device, one by one, for the Statistics page.
 * Each belongs to the account that was signed in, or to the guest; a guest's
 * matches move to the account they log in to, like the rest of their record.
 */

import { readStorage, STORAGE_KEYS, writeStorage } from '../lib/storage'
import { parseMatchRecord, type MatchRecord } from '../rules/matchRecord'

/** `owner`: the account's id, or null for the guest. */
type Kept = MatchRecord & { owner: string | null }

/** The oldest go first when there are more. */
export const HISTORY_LIMIT = 300

function read(): Kept[] {
  const saved = readStorage(STORAGE_KEYS.history)
  if (!Array.isArray(saved)) return []
  return saved.flatMap((raw: unknown) => {
    const record = parseMatchRecord(raw)
    if (!record) return []
    const owner = (raw as { owner?: unknown }).owner
    return [{ ...record, owner: typeof owner === 'string' ? owner : null }]
  })
}

/** This player's matches on this device, oldest first. */
export const localMatches = (owner: string | null): MatchRecord[] => read().filter((m) => m.owner === owner)

export function keepMatch(owner: string | null, record: MatchRecord): void {
  writeStorage(STORAGE_KEYS.history, [...read(), { ...record, owner }].slice(-HISTORY_LIMIT))
}

/** The guest logged in: their matches are the account's now. */
export function claimGuestMatches(owner: string): void {
  const all = read()
  if (all.some((m) => m.owner === null)) writeStorage(STORAGE_KEYS.history, all.map((m) => (m.owner === null ? { ...m, owner } : m)))
}
