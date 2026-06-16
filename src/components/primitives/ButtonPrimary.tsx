import type { Base } from './types'

type LinkProps = Base & { href?: string }

export function ButtonPrimary({ children, href = '#book-demo', className = '' }: LinkProps) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-[15px] font-medium text-darkness transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`.trim()}
    >
      {children}
      <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
        →
      </span>
    </a>
  )
}
