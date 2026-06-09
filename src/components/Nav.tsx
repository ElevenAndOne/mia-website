import { useEffect, useState } from 'react'
import { ButtonPrimary } from './ui'

const LINKS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Maturity', href: '#maturity' },
  { label: 'Mission', href: '#mission' },
]

function Wordmark() {
  return (
    <a href="#top" className="flex items-center" aria-label="Mia home">
      <span className="grid h-11 w-12 place-items-center rounded-2xl bg-ink text-[20px] font-medium leading-none text-cream">
        Mia
      </span>
    </a>
  )
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? 'border-ink/10 bg-cream/85 backdrop-blur-md' : 'border-transparent bg-cream/70 backdrop-blur-sm'
      }`}
    >
      <nav className="container-page flex h-[72px] items-center justify-between" aria-label="Primary">
        <Wordmark />

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[15px] text-ink/80 transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <ButtonPrimary href="#book-demo">Book a demo</ButtonPrimary>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-md text-ink md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <>
                <path d="M3 7h18" strokeLinecap="round" />
                <path d="M3 12h18" strokeLinecap="round" />
                <path d="M3 17h18" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-ink/10 bg-cream md:hidden">
          <ul className="container-page flex flex-col py-4">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base text-ink/90"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <ButtonPrimary href="#book-demo" className="w-full justify-center">
                Book a demo
              </ButtonPrimary>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
