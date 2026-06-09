type Column = { heading: string; links: string[] }

const COLUMNS: Column[] = [
  { heading: 'Product', links: ['How it works', 'Features', 'Data maturity', 'Integrations'] },
  { heading: 'Company', links: ['Mission', 'About', 'Careers', 'Contact'] },
  { heading: 'Resources', links: ['Blog', 'Case studies', 'Documentation', 'Changelog'] },
]

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream">
      <div className="container-page py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <div className="flex items-center">
              <span className="grid h-11 w-12 place-items-center rounded-2xl bg-ink text-[20px] font-medium leading-none text-cream">
                Mia
              </span>
            </div>
            <p className="mt-4 text-[15px] text-ink/70">
              Marketing intelligence for ambitious teams. Built to turn complexity into clarity.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="font-mono text-[12px] font-medium uppercase tracking-wide text-ink">
                {col.heading}
              </h2>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[15px] text-ink/65 transition-colors hover:text-ink">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ink/10 pt-6 text-[13px] text-ink/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Mia. All rights reserved.</p>
          <p className="font-mono">v.1.0 · Cape Town · London</p>
        </div>
      </div>
    </footer>
  )
}
