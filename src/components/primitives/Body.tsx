import type { Base } from './types'

/* Body copy. Respects literal newlines from the Figma copy (whitespace-pre-line). */
export function Body({ children, className = '' }: Base) {
  return (
    <p className={`whitespace-pre-line text-[1rem] leading-[1.6] text-muted text-pretty ${className}`.trim()}>
      {children}
    </p>
  )
}
