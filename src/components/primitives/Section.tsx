import type { Base } from './types'

/*
  Full-bleed section wrapper — owns the vertical rhythm. Pair with <Container>.
*/
export function Section({
  id,
  className = '',
  children,
}: Base & { id?: string }) {
  return (
    <section id={id} className={`section ${className}`}>
      {children}
    </section>
  )
}
