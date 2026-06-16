import type { Base } from './types'

/* Bordered surface card. */
export function Card({ children, className = '' }: Base) {
  return (
    <div className={`rounded-lg border border-line bg-white p-xlg ${className}`.trim()}>{children}</div>
  )
}
