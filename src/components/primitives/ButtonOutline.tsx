import type { Base } from './types'

type LinkProps = Base & { href?: string }

export function ButtonOutline({ children, href = '#', className = '' }: LinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 rounded-md border border-ink/30 px-5 py-3 text-[15px] font-medium text-ink/70 transition-colors hover:border-ink/50 hover:text-ink ${className}`.trim()}
    >
      {children}
    </a>
  )
}
