import { useEffect, useRef, type ComponentType, type Dispatch, type SetStateAction } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { PLAYER_STYLE } from '../components/game/glyphs'
import { IconBook, IconComputer, IconGlobe, IconLock, IconPlay, IconUsers, type IconProps } from '../components/icons'
import { FriendsPanel } from '../components/FriendsPanel'
import { AchievementsCard, StatisticsCard } from '../components/LobbyCards'
import { MatchSetupPanel, type MatchSetup } from '../components/MatchSetupPanel'
import { ModeCard } from '../components/ModeCard'
import type { PlayerStats } from '../data/achievements'
import type { Era } from '../data/board'
import { GAME_MODES, type GameModeId } from '../data/gameModes'
import type { MapId } from '../data/maps'
import { accountPath, PATHS } from '../data/navigation'
import { opponentsOf, seatCount, withOpponents, type Opponents, type SavedSetup } from '../data/matchSetup'
import type { PlayerColor } from '../game/types'
import { useAccountAccess } from '../hooks/useAccountAccess'
import { useOpenAuth } from '../hooks/useOpenAuth'
import { displayName, useT, type Messages } from '../i18n'

/** What the Continue banner shows about the match in progress. */
export interface SavedMatchSummary {
  modeId: GameModeId
  /** The map's name (a proper name: the same in every language). */
  map: string
  round: number
  totalRounds: number
  era: Era | null
  players: { name: string; color: PlayerColor; isAI: boolean }[]
}

/** Location state that asks this page to bring the play panel into view (the sidebar's PLAY). */
export interface PlayFocusState {
  focusPlay: number
}

interface MainMenuProps {
  modeId: GameModeId
  onModeChange: (id: GameModeId) => void
  mapId: MapId
  onMapChange: (id: MapId) => void
  setup: SavedSetup
  onSetupChange: Dispatch<SetStateAction<SavedSetup>>
  onStart: (setup: MatchSetup) => void
  /** A match in progress that can be resumed, if any. */
  savedMatch: SavedMatchSummary | null
  onContinue: () => void
  onAbandon: () => void
  /** A saved match from an older version of the game, which can't be resumed. */
  outdatedSave: boolean
  onDiscardOutdated: () => void
  stats: PlayerStats
}

/**
 * The lobby's Play page, like chess.com's and colonist.io's home screens:
 * the match in progress, quick-play mode cards, opponents and the match
 * setup with Start match in the centre; friends, statistics and
 * achievements in a social column on the right (below, on smaller screens).
 * Selection state is owned by App so it survives page switches.
 */
export function MainMenu({
  modeId,
  onModeChange,
  mapId,
  onMapChange,
  setup,
  onSetupChange,
  onStart,
  savedMatch,
  onContinue,
  onAbandon,
  outdatedSave,
  onDiscardOutdated,
  stats,
}: MainMenuProps) {
  const t = useT()
  const titleRef = useRef<HTMLHeadingElement>(null)
  const location = useLocation()
  const focusPlay = (location.state as PlayFocusState | null)?.focusPlay

  // PLAY in the sidebar: back to the top, with focus on the play panel's heading.
  useEffect(() => {
    if (!focusPlay) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    titleRef.current?.focus({ preventScroll: true })
  }, [focusPlay])

  const count = seatCount(setup, mapId)

  return (
    <div className="grid min-h-full grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_20rem]">
      {/* Centre: play */}
      <section aria-labelledby="play-title" className="min-w-0 px-4 pt-5 pb-8 sm:px-6 lg:px-8 lg:pt-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-6">
          {savedMatch && <ContinueBanner match={savedMatch} onContinue={onContinue} onAbandon={onAbandon} />}

          {outdatedSave && (
            <div role="status" className="plate flex flex-col gap-3 border-rust-400/50 px-5 py-4 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <p className="eyebrow text-rust-300">{t.lobby.outdatedTitle}</p>
                <p className="mt-0.5 text-sm text-parchment-200">{t.lobby.outdatedBody}</p>
              </div>
              <button type="button" className="btn btn-ghost px-5" onClick={onDiscardOutdated}>
                {t.lobby.discard}
              </button>
            </div>
          )}

          <header>
            <h1
              id="play-title"
              ref={titleRef}
              tabIndex={-1}
              className="page-title rounded text-4xl sm:text-5xl"
            >
              {t.nav.play}
            </h1>
          </header>

          {/* Mode cards: side by side when there's room, stacked otherwise */}
          <fieldset className="@container">
            <legend className="sr-only">{t.lobby.gameMode}</legend>
            <div className="grid gap-3 @2xl:grid-cols-3 @2xl:gap-4">
              {GAME_MODES.map((gameMode) => (
                <ModeCard
                  key={gameMode.id}
                  mode={gameMode}
                  selected={gameMode.id === modeId}
                  players={count}
                  onSelect={() => onModeChange(gameMode.id)}
                />
              ))}
            </div>
          </fieldset>

          <TutorialCard />

          <OpponentsControl
            value={opponentsOf(setup.seats, count)}
            onChange={(opponents) => onSetupChange((prev) => ({ ...prev, seats: withOpponents(prev.seats, count, opponents) }))}
          />

          <MatchSetupPanel
            modeId={modeId}
            mapId={mapId}
            onMapChange={onMapChange}
            setup={setup}
            onSetupChange={onSetupChange}
            replacesMatch={savedMatch !== null}
            onStart={onStart}
          />
        </div>
      </section>

      {/* Right: social column (full height beside the centre on desktop, stacked below it otherwise) */}
      <aside aria-label={t.lobby.social} className="relative min-w-0 lg:sticky lg:top-0 lg:h-dvh">
        <div aria-hidden="true" className="plate absolute inset-0 hidden rounded-none border-y-0 border-r-0 lg:block" />
        <div className="no-scrollbar relative flex flex-col gap-4 px-4 pb-8 sm:px-6 md:grid md:grid-cols-2 md:items-start lg:flex lg:items-stretch lg:h-full lg:overflow-y-auto lg:p-4">
          <div className="md:row-span-2">
            <FriendsPanel />
          </div>
          <StatisticsCard stats={stats} />
          <AchievementsCard stats={stats} />
        </div>
      </aside>
    </div>
  )
}

/** "Continue match": the saved match (mode, map, round, era, players) with Resume and Abandon. */
function ContinueBanner({ match, onContinue, onAbandon }: { match: SavedMatchSummary; onContinue: () => void; onAbandon: () => void }) {
  const t = useT()
  return (
    <section
      aria-labelledby="continue-title"
      className="plate flex animate-fade-up flex-col gap-4 border-brass-300/50 px-5 py-4 sm:flex-row sm:items-center"
    >
      <div className="flex shrink-0 -space-x-2" aria-hidden="true">
        {match.players.map((player, i) => (
          <span
            key={i}
            className="grid size-10 place-items-center rounded-full border-2 border-soot-900 text-sm font-semibold text-soot-950"
            style={{ background: PLAYER_STYLE[player.color].hex }}
          >
            {displayName(t, player.name).trim().charAt(0)}
          </span>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <p id="continue-title" className="eyebrow">
          {t.lobby.continueMatch}
        </p>
        <p className="mt-0.5 font-heading text-xl leading-tight font-semibold text-parchment-50">
          {t.modes[match.modeId].name} · {match.map}
        </p>
        <p className="text-sm text-parchment-300">
          {t.match.roundOf(match.round, match.totalRounds)}
          {match.era && <> · {t.match.era[match.era]}</>} · {match.players.map((p) => displayName(t, p.name)).join(', ')}
        </p>
      </div>
      <div className="flex gap-2">
        <button type="button" className="btn btn-ghost px-4" onClick={onAbandon}>
          {t.lobby.abandon}
        </button>
        <button type="button" className="btn btn-primary px-6" onClick={onContinue}>
          <IconPlay className="size-4" />
          {t.lobby.resume}
        </button>
      </div>
    </section>
  )
}

const OPPONENT_OPTIONS: { value: keyof Messages['lobby']['opponents']; Icon: ComponentType<IconProps> }[] = [
  { value: 'computer', Icon: IconComputer },
  { value: 'pass', Icon: IconUsers },
  { value: 'online', Icon: IconGlobe },
]

/**
 * Who you play: a preset for the seats below (you against computers, or
 * everyone human on this device), or Online, which opens online play.
 */
function OpponentsControl({ value, onChange }: { value: Opponents; onChange: (value: Exclude<Opponents, 'mixed'>) => void }) {
  const t = useT()
  const access = useAccountAccess()
  const navigate = useNavigate()
  const openAuth = useOpenAuth()
  return (
    <fieldset className="@container animate-fade-up [animation-delay:160ms]">
      <legend className="mb-2 flex w-full items-baseline justify-between gap-3">
        <span className="font-heading text-lg font-semibold text-parchment-50">{t.lobby.opponentsTitle}</span>
        {value === 'mixed' && <span className="text-xs text-parchment-400">{t.lobby.mixed}</span>}
      </legend>
      <div className="plate grid grid-cols-3 gap-1 rounded-xl p-1">
        {OPPONENT_OPTIONS.map(({ value: option, Icon }) => {
          const label = t.lobby.opponents[option]
          const online = option === 'online'
          const checked = value === option
          // Online opens online play. Guests: a lock that opens the log-in screen;
          // signed in without a verified email: the lock leads to verifying it.
          if (online) {
            return (
              <button
                key={option}
                type="button"
                onClick={() => (access === 'guest' ? openAuth('login') : access === 'ready' ? navigate(PATHS.online) : navigate(accountPath('security')))}
                className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-center text-sm font-semibold text-parchment-400 transition hover:bg-soot-700/60 hover:text-parchment-100 @xl:flex-row @xl:gap-2 @xl:text-base"
              >
                <Icon className="size-5 shrink-0" />
                <span className="leading-tight">{label}</span>
                {access !== 'ready' && (
                  <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-brass-300/50 bg-soot-950/80 px-2 py-0.5 text-xs leading-tight text-balance text-brass-200">
                    <IconLock className="size-3" strokeWidth={2.4} />
                    {access === 'guest' ? t.common.logInToUse : t.verifyEmail.needed}
                  </span>
                )}
              </button>
            )
          }
          return (
            <label
              key={option}
              className={`relative flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-center text-sm font-semibold transition has-focus-visible:outline-2 has-focus-visible:outline-ember-400 @xl:flex-row @xl:gap-2 @xl:text-base ${
                checked
                    ? 'cursor-pointer bg-soot-600 text-parchment-50'
                    : 'cursor-pointer text-parchment-300 hover:bg-soot-700/60 hover:text-parchment-50'
              }`}
            >
              <input
                type="radio"
                name="opponents"
                value={option}
                checked={checked}
                onChange={() => onChange(option)}
                className="sr-only"
              />
              <Icon className={`size-5 shrink-0 ${checked ? 'text-brass-300' : ''}`} />
              <span className="leading-tight">{label}</span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

/** The way into the tutorial: a guided practice game against one Easy bot. */
function TutorialCard() {
  const t = useT()
  const navigate = useNavigate()
  return (
    <button
      type="button"
      onClick={() => navigate(PATHS.tutorial)}
      className="plate flex animate-fade-up items-center gap-3 rounded-xl px-4 py-3 text-left transition [animation-delay:120ms] hover:border-bronze-300/60"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-bronze-400/40 text-parchment-200" aria-hidden="true">
        <IconBook className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-heading text-base font-semibold text-parchment-50">{t.tutorial.cta}</span>
        <span className="block text-sm text-parchment-300">{t.tutorial.ctaText}</span>
      </span>
      <IconPlay className="size-4 shrink-0 text-brass-300" aria-hidden="true" />
    </button>
  )
}
