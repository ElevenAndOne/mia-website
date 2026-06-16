import type { Base } from './types'

/* Small mono chip, e.g. "F.01", "TIER 01", "STEP 01". */
export function Badge({ children, className = '' }: Base) {
  return (
    <span
      className={`inline-flex items-center rounded-sm border border-line bg-white px-2 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-muted ${className}`.trim()}
    >
      {children}
    </span>
  )
}
