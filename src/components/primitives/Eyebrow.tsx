import type { Base } from './types'

/* Small uppercase label above a heading. `noRule` drops the leading rule. */
export function Eyebrow({ children, className = '', noRule = false }: Base & { noRule?: boolean }) {
  return <p data-layer="eyebrow" className={`eyebrow ${noRule ? 'no-rule' : ''} ${className}`.trim()}>{children}</p>
}
