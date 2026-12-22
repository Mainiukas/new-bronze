import { formatDuration, type GameMode } from '../data/gameModes'
import { townsInMode } from '../data/modeFacts'
import { useT } from '../i18n'
import { timeControl } from '../rules/config/game'
import { mapRingFor, roundsPerEra } from '../rules/match'
import { formatClock } from './brass/clock'
import { ModeMap } from './ModeMap'

interface ModeCardProps {
  mode: GameMode
  selected: boolean
  onSelect: () => void
  /** Players in the match being set up (rounds and clocks follow it). */
  players: number
}

/**
 * A game mode to pick: the map it's played on, how long it takes, and what
 * it's like in numbers. Built on a visually hidden radio input, so the group
 * gets native keyboard support (Tab in, arrow keys to change) and
 * screen-reader semantics. Narrow containers put the map on the left.
 */
export function ModeCard({ mode, selected, onSelect, players }: ModeCardProps) {
  const t = useT()
  const clock = timeControl(mode.id, players)
  // Normal has a clock only online.
  const facts = [
    t.setup.towns(townsInMode(mode.id)),
    t.setup.roundsPerEra(roundsPerEra(mode.id, players)),
    ...(mode.id === 'normal' ? [] : [t.modes.clock(formatClock(clock.baseMs), clock.incrementMs / 1000)]),
  ]
  return (
    <label
      className={`relative grid cursor-pointer grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-4 rounded-lg border p-3 transition-colors duration-150 select-none has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brass-300 @2xl:grid-cols-1 @2xl:content-start @2xl:p-5 ${
        selected ? 'border-brass-400 bg-soot-800' : 'border-bronze-400/25 bg-soot-900 hover:border-bronze-300/60'
      }`}
    >
      <input type="radio" name="game-mode" value={mode.id} checked={selected} onChange={onSelect} className="sr-only" />
      <ModeMap ring={mapRingFor(mode.id)} className="w-full @2xl:mx-auto @2xl:h-44 @2xl:w-auto" />
      <span className="flex min-w-0 flex-col">
        <span className="flex flex-wrap items-baseline justify-between gap-x-3">
          <span className="heading text-2xl leading-tight">{t.modes[mode.id].name}</span>
          <span className="text-sm whitespace-nowrap text-parchment-300 tabular-nums">{formatDuration(mode.durationMinutes)}</span>
        </span>
        <span className="mt-1 text-sm leading-snug text-parchment-200">{t.modes[mode.id].description}</span>
        <span className="mt-2 flex flex-wrap gap-x-3 text-sm text-parchment-400 tabular-nums @2xl:mt-3 @2xl:block @2xl:border-t @2xl:border-bronze-400/20 @2xl:pt-3 @2xl:leading-6">
          {facts.map((fact) => (
            <span key={fact} className="@2xl:block">
              {fact}
            </span>
          ))}
        </span>
      </span>
      {/* The picked one: a filled radio mark, so it isn't told apart by colour alone. */}
      <span
        aria-hidden="true"
        className={`absolute right-3 bottom-3 grid size-5 place-items-center rounded-full border-2 bg-soot-900 @2xl:top-4 @2xl:right-auto @2xl:bottom-auto @2xl:left-4 ${selected ? 'border-brass-400' : 'border-bronze-400/50'}`}
      >
        {selected && <span className="size-2.5 rounded-full bg-brass-400" />}
      </span>
    </label>
  )
}
