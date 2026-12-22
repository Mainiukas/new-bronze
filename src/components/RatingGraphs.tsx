import { useState } from 'react'
import { useT } from '../i18n'
import { RATED_PLAYER_COUNTS, type RatedPlayers } from '../rating/config'
import type { OnlineProfile as Profile } from '../server/types'
import { RatingGraph } from './RatingGraph'

/** The rating graph, one per player count played (a tab for each when there are several). */
export type GraphPoints = NonNullable<Profile['graphs'][RatedPlayers]>

export function RatingGraphs({ graphs, legacy }: { graphs: Profile['graphs']; legacy?: GraphPoints }) {
  const t = useT()
  const o = t.online
  const pr = o.profile
  const counts = RATED_PLAYER_COUNTS.filter((n) => graphs[n]?.length)
  const [chosen, setChosen] = useState<RatedPlayers | null>(null)
  const shown = chosen && counts.includes(chosen) ? chosen : counts[0]
  if (!shown && legacy?.length) return <RatingGraph points={legacy} label={pr.graphLabel(legacy.length)} />
  if (!shown) return <p className="text-sm text-parchment-400">{pr.graphEmpty}</p>
  const points = graphs[shown]!
  return (
    <>
      {counts.length > 1 && (
        <div role="tablist" aria-label={pr.graphTitle} className="flex gap-1">
          {counts.map((n) => (
            <button
              key={n}
              type="button"
              role="tab"
              aria-selected={n === shown}
              onClick={() => setChosen(n)}
              className={`min-h-8 rounded-md border px-2.5 text-xs font-semibold ${n === shown ? 'border-brass-300/70 bg-brass-300/15 text-parchment-50' : 'border-bronze-500/30 text-parchment-300 hover:text-parchment-50'}`}
            >
              {o.rating.players(n)}
            </button>
          ))}
        </div>
      )}
      <RatingGraph points={points} label={`${o.rating.players(shown)}: ${pr.graphLabel(points.length)}`} />
    </>
  )
}
