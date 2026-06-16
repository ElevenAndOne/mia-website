import type { Base } from './types'

/* Responsive two-column layout. `reverse` flips the column order on desktop. */
export function TwoCol({
  className = '',
  reverse = false,
  children,
}: Base & { reverse?: boolean }) {
  return (
    <div
      className={`grid items-center gap-x-xlg gap-y-xlg md:grid-cols-2 ${
        reverse ? '[&>*:first-child]:md:order-2' : ''
      } ${className}`.trim()}
    >
      {children}
    </div>
  )
}
