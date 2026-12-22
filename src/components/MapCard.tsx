import thumbUrl from '../../assets/map-thumb.jpg'
import { BOARD } from '../data/board'
import type { GameMap } from '../data/maps'
import { useT } from '../i18n'
import { IconCheck, IconLock } from './icons'
import { MapPreview } from './MapPreview'
import { useFirstPaintDone } from './theme/firstPaint'

interface MapCardProps {
  map: GameMap
  selected: boolean
  onSelect: () => void
}

/**
 * Compact, selectable map option for the match setup: a thumbnail (the
 * painted board, or a drawn preview), the name, players and towns. Like
 * ModeCard, it wraps a visually hidden radio input.
 */
export function MapCard({ map, selected, onSelect }: MapCardProps) {
  const t = useT()
  const towns = map.style === 'illustrated' ? BOARD.locations.filter((l) => l.type === 'city').length : map.board.towns.length
  // The thumbnail is a picture: it loads once the page's text is on screen.
  const painted = useFirstPaintDone()
  return (
    <label
      className={`group relative flex min-h-16 cursor-pointer items-center gap-3 rounded-xl border p-2 pr-3 transition duration-200 ease-out select-none has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ember-400 ${
        selected
          ? 'border-brass-400 bg-soot-800'
          : 'border-bronze-500/25 hover:border-bronze-300/60'
      }`}
    >
      <input type="radio" name="map" value={map.id} checked={selected} onChange={onSelect} className="sr-only" />

      <span
        aria-hidden="true"
        className={`relative block aspect-[16/10] w-20 shrink-0 overflow-hidden rounded-md border bg-soot-950 bg-[linear-gradient(to_right,rgb(232_181_124/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(232_181_124/0.06)_1px,transparent_1px)] bg-size-[10%_16%] ${
          selected ? 'border-brass-300/50' : 'border-bronze-500/25'
        }`}
      >
        {map.style === 'illustrated' ? (
          <img src={painted ? thumbUrl : undefined} alt="" loading="lazy" decoding="async" className="h-full w-full scale-[1.12] object-cover" draggable={false} />
        ) : (
          <span className="block h-full w-full p-0.5">
            <MapPreview board={map.board} active={selected} />
          </span>
        )}
      </span>

      <span className="flex min-w-0 flex-col">
        <span
          className={`font-heading text-base leading-tight font-semibold ${selected ? 'text-parchment-50' : 'text-parchment-200'}`}
        >
          {map.name}
        </span>
        <span className="text-xs text-parchment-300">
          {t.setup.playersRange(map.players.min, map.players.max)} · {t.setup.towns(towns)}
        </span>
        <span className="text-xs font-semibold text-bronze-200/80">{t.maps[map.id].terrain}</span>
      </span>

      <span
        aria-hidden="true"
        className={`absolute -top-2 -right-2 grid size-6 place-items-center rounded-full border-2 border-soot-900 bg-brass-400 text-soot-950 transition duration-200 ${
          selected ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
        }`}
      >
        <IconCheck className="size-3.5" strokeWidth={3} />
      </span>
    </label>
  )
}

/** The place of the maps still being drawn: locked, not selectable. */
export function LockedMapCard() {
  const t = useT()
  return (
    <div
      aria-disabled="true"
      className="relative flex min-h-16 items-center gap-3 overflow-hidden rounded-xl border border-dashed border-bronze-500/30 bg-soot-950/45 p-2 pr-3 text-parchment-400 select-none"
    >
      <span aria-hidden="true" className="grid aspect-[16/10] w-20 shrink-0 place-items-center rounded-md border border-bronze-500/20 bg-soot-950/80">
        <IconLock className="size-6 text-bronze-300/70" />
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="font-heading text-base leading-tight font-semibold text-parchment-300">{t.setup.moreMaps}</span>
        <span className="text-xs leading-snug">{t.setup.moreMapsText}</span>
      </span>
    </div>
  )
}
