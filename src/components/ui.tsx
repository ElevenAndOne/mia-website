import type { ReactNode } from 'react'

// Small shared primitives used across sections.

type WithChildren = { children: ReactNode; className?: string }
type LinkProps = WithChildren & { href?: string }

// Section eyebrow label, e.g. "01 · The problem" — preceded by the short
// orange rule that sits before every eyebrow in the Figma design.
export function Eyebrow({ children, className = '' }: WithChildren) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${className}`}>
      <span aria-hidden="true" className="h-px w-6 shrink-0 bg-accent" />
      {children}
    </p>
  )
}

// Primary CTA — olive-lime pill with dark text and a trailing arrow.
export function ButtonPrimary({ children, href = '#book-demo', className = '' }: LinkProps) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2 rounded-lg bg-lime px-5 py-3 text-[15px] font-medium text-night transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-night ${className}`}
    >
      {children}
      <span className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
        →
      </span>
    </a>
  )
}

// Secondary / ghost CTA — underlined text link.
export function ButtonGhost({ children, href = '#how-it-works', className = '' }: LinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 text-[15px] font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink ${className}`}
    >
      {children}
    </a>
  )
}

// Outlined secondary CTA — bordered pill matching the primary button's shape.
// Colour is supplied via className (border + text), e.g. the ink "See how it
// works" and sky "Get early access" buttons in the design.
export function ButtonOutline({ children, href = '#', className = '' }: LinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-[15px] font-medium transition-colors ${className}`}
    >
      {children}
    </a>
  )
}

// Two-tone heading helper: renders sans text with an italic-serif accent word.
export function AccentHeading({ children, className = '' }: WithChildren) {
  return (
    <h2 className={`font-sans font-medium leading-[1.05] tracking-[-0.02em] text-balance ${className}`}>
      {children}
    </h2>
  )
}

// The italic-serif accent span used inside headings.
export function Accent({ children, className = 'text-accent' }: WithChildren) {
  return (
    <em className={`font-serif ${className}`} style={{ fontStyle: 'italic' }}>
      {children}
    </em>
  )
}
