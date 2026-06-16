import type { Base } from './types'

/* Large intro paragraph. */
export function Lead({ children, className = '' }: Base) {
  return <p className={`text-lead text-ink-soft text-pretty ${className}`.trim()}>{children}</p>
}
