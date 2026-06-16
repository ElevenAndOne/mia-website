import type { Base } from './types'

/* Centred max-width column (default 1352px, or `wide` → 1496px). */
export function Container({
  wide = false,
  className = '',
  children,
}: Base & { wide?: boolean }) {
  return <div className={`container ${wide ? 'wide' : ''} ${className}`.trim()}>{children}</div>
}
