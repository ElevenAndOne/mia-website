import { Container } from '../primitives'

const GROUPS = [
  {
    heading: 'Product',
    links: ['How it works', 'Features', 'Data maturity', 'Integrations'],
  },
  {
    heading: 'Company',
    links: ['Mission', 'About', 'Careers', 'Contact'],
  },
  {
    heading: 'Resources',
    links: ['Blog', 'Case studies', 'Documentation', 'Changelog'],
  },
]

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-paper">
      {/* olive grain field standing in for the Figma "Vector 29" footer shape —
          a stepped silhouette rising from left (low) to right (high). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[66%] bg-accent/60"
        style={{ clipPath: 'polygon(0 58%, 32% 58%, 32% 36%, 66% 36%, 66% 16%, 100% 16%, 100% 100%, 0 100%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[66%] opacity-[0.14]"
        style={{
          clipPath: 'polygon(0 58%, 32% 58%, 32% 36%, 66% 36%, 66% 16%, 100% 16%, 100% 100%, 0 100%)',
          backgroundImage: 'radial-gradient(circle, #000 0.5px, transparent 0.6px)',
          backgroundSize: '3px 3px',
        }}
      />
      <Container className="relative py-xhg">
        <div className="grid gap-xlg md:grid-cols-[1.4fr_repeat(3,1fr)]">
          {/* Brand + tagline */}
          <div className="max-w-xs">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-[20px] font-medium leading-none text-paper">
              Mia
            </span>
            <p className="mt-5 whitespace-pre-line text-[15px] leading-[1.5] text-muted">
              {'Marketing intelligence for ambitious teams.\nBuilt to turn complexity into clarity.'}
            </p>
          </div>

          {/* Link columns */}
          {GROUPS.map((g) => (
            <nav key={g.heading} aria-label={g.heading}>
              <h2 className="text-h4 font-heading font-medium text-ink">{g.heading}</h2>
              <ul className="mt-4 flex flex-col gap-2">
                {g.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-[15px] text-muted transition-colors hover:text-ink">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-xhg flex flex-col gap-2 border-t border-line pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 MIA. All rights reserved.</p>
          <p className="font-mono">v.1.0 · Cape Town · London</p>
        </div>
      </Container>
    </footer>
  )
}
