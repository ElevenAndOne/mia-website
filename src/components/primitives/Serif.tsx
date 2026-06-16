import type { Base } from './types'

/* Italic Instrument-Serif accent word used inside headings ("decisions.", "giants."). */
export function Serif({ children, className = '' }: Base) {
  return (
    <em className={`font-serif ${className}`.trim()} style={{ fontStyle: 'italic' }}>
      {children}
    </em>
  )
}
