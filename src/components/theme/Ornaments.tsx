import type { ReactNode } from 'react'
import dividerUrl from '../../../assets/ui/ornaments/divider.svg'

/* The brass ornaments (assets/ui/ornaments). Decorative: hidden from assistive tech. */

/** The brass rule with a cog in the middle, centred; give it a max-width class. */
export function Divider({ className = '' }: { className?: string }) {
  return (
    <img
      src={dividerUrl}
      alt=""
      aria-hidden="true"
      width={600}
      height={40}
      draggable={false}
      className={`pointer-events-none mx-auto block h-auto w-full ${className}`}
    />
  )
}

/** Between the sections of a big dialog: a rule over every section but the first (put `group/section` on the section). */
export function SectionDivider() {
  return <hr className="mb-6 border-bronze-400/25 group-first/section:hidden" />
}

/** A rule with a word in it ("or" between sign-in options). */
export function LabelledDivider({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div role="separator" aria-label={label} className={`flex items-center gap-3 text-sm text-parchment-300 ${className}`}>
      <span className="h-px flex-1 bg-bronze-400/30" />
      {label}
      <span className="h-px flex-1 bg-bronze-400/30" />
    </div>
  )
}

/** A thin brass ring around something round (an avatar, an achievement's badge). */
export function Seal({ children, dim = false, className = '' }: { children: ReactNode; dim?: boolean; className?: string }) {
  return <span className={`inline-grid shrink-0 place-items-center rounded-full ring-1 ${dim ? 'ring-parchment-500/40' : 'ring-brass-400'} ${className}`}>{children}</span>
}

/** A page's title. */
export function PageTitle({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h1 id={id} className={`page-title ${className}`}>
      {children}
    </h1>
  )
}
