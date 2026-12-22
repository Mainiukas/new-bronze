import type { ReactNode } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useT } from '../i18n'
import { LockedNotice } from './LockPill'
import { VerifyNotice } from './VerifyEmail'
import { useAccountAccess } from '../hooks/useAccountAccess'
import { PageTitle } from './theme/Ornaments'

interface ComingSoonProps {
  title: string
  /** The page's empty state, in a line (it has nothing in it yet). */
  empty: string
  /** One line describing what the page will hold. */
  blurb: string
  icon: ReactNode
  /** Needs an account: guests also see a lock with the way in. */
  locked?: string
  /** Also needs a verified email (online features): unverified players see how to verify. */
  needsVerifiedEmail?: boolean
}

/** Shared layout for tabs that aren't built yet: the title, then a panel saying so. */
export function ComingSoon({ title, empty, blurb, icon, locked, needsVerifiedEmail = false }: ComingSoonProps) {
  const t = useT()
  const { signedIn } = useAuth()
  const access = useAccountAccess()
  return (
    <section className="mx-auto flex max-w-2xl animate-fade-up flex-col items-center px-4 py-12 text-center sm:py-16">
      <PageTitle className="text-4xl sm:text-5xl">
        {title}
      </PageTitle>

      <div className="plate mt-8 flex w-full flex-col items-center px-5 py-8 sm:px-8">
        <span aria-hidden="true" className="mb-4 text-4xl text-parchment-300">
          {icon}
        </span>
        <p className="heading max-w-md text-xl leading-snug">{empty}</p>
        <p className="mt-2 text-sm text-parchment-300">{t.common.comingSoon}</p>
        <p className="mt-5 max-w-md text-parchment-200">{blurb}</p>
        {locked && !signedIn && <LockedNotice>{locked}</LockedNotice>}
        {needsVerifiedEmail && access === 'unverified' && <VerifyNotice />}
      </div>
    </section>
  )
}
