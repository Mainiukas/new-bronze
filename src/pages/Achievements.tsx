import { AchievementList } from '../components/AchievementList'
import { LockPill } from '../components/LockPill'
import { PageTitle } from '../components/theme/Ornaments'
import { ACHIEVEMENTS, type PlayerStats } from '../data/achievements'
import { useAuth } from '../hooks/useAuth'
import { useI18n } from '../i18n'

/** Lifetime stats and achievements: your account's when signed in, this device's as a guest. */
export function Achievements({ stats }: { stats: PlayerStats }) {
  const { t } = useI18n()
  const { signedIn, configured } = useAuth()
  const unlockedCount = ACHIEVEMENTS.filter((a) => stats.unlocked[a.id]).length
  const tiles = [
    { label: t.stats.matches, value: stats.matches },
    { label: t.stats.wins, value: stats.wins },
    { label: t.stats.bestScore, value: stats.bestScore },
    { label: t.stats.goodsShipped, value: stats.goodsShipped },
  ]

  return (
    <section className="mx-auto flex max-w-5xl animate-fade-up flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="flex flex-col gap-2">
        <PageTitle className="text-4xl sm:text-5xl">{t.nav.achievements}</PageTitle>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-parchment-200">
          <span className="font-semibold text-parchment-50 tabular-nums">
            {unlockedCount} / {t.achievements.unlocked(ACHIEVEMENTS.length)}
          </span>
          {signedIn ? (
            t.achievements.savedAccount
          ) : (
            <>
              {t.achievements.savedDevice}
              <LockPill label={configured ? t.achievements.logInToSave : t.common.logInToUse} />
            </>
          )}
        </p>
      </header>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {tiles.map((tile) => (
          <div key={tile.label} className="plate px-4 py-3">
            <dt className="eyebrow">{tile.label}</dt>
            <dd className="font-heading text-3xl font-semibold text-parchment-50 tabular-nums">{tile.value}</dd>
          </div>
        ))}
      </dl>

      {unlockedCount === 0 && (
        <p className="plate px-5 py-4 text-center font-heading text-xl leading-snug font-semibold text-balance text-parchment-50">
          {t.pages.achievements.empty}
        </p>
      )}

      <AchievementList stats={stats} />
    </section>
  )
}
