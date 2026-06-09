import type { ReactNode } from 'react'
import { Accent, AccentHeading, Eyebrow } from './ui'

// Icons (simple line glyphs inside colored tiles, matching the design's accents)
const Globe = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5">
    <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" />
  </svg>
)
const Bars = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5">
    <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" strokeLinecap="round" />
  </svg>
)
const Activity = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
    <path d="M2 12h4l3 8 4-16 3 8h6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const Target = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5">
    <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" fill="currentColor" />
  </svg>
)
const Trend = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5">
    <path d="M3 17l6-6 4 4 7-7M15 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const Calendar = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5">
    <rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 9h18M8 3v4M16 3v4" strokeLinecap="round" />
  </svg>
)

type Feature = {
  id: string
  title: string
  body: string
  icon: ReactNode
  tile: string // icon tile bg
  ring: string // card border colour
  highlight?: boolean
}

const FEATURES: Feature[] = [
  { id: 'F.01', title: 'Unified marketing view', body: 'See performance across channels in one connected intelligence layer.', icon: Globe, tile: 'bg-mauve text-night', ring: 'ring-mauve/50' },
  { id: 'F.02', title: 'Campaign diagnostics', body: "Understand what's working, what's underperforming, and why.", icon: Bars, tile: 'bg-peach text-night', ring: 'ring-peach' },
  { id: 'F.03', title: 'Customer journey intelligence', body: 'Map performance across Reach, Act, Convert and Engage — not isolated channel metrics.', icon: Activity, tile: 'bg-white text-night', ring: 'ring-teal', highlight: true },
  { id: 'F.04', title: 'AI recommendations', body: 'Receive clear, practical recommendations based on your data and objectives.', icon: Target, tile: 'bg-sky text-night', ring: 'ring-sky/50' },
  { id: 'F.05', title: 'Budget & channel optimisation', body: 'Identify where spend should increase, decrease or shift.', icon: Trend, tile: 'bg-lime text-night', ring: 'ring-lime/60' },
  { id: 'F.06', title: 'Weekly intelligence reports', body: 'Start each week knowing what deserves attention, action and investment.', icon: Calendar, tile: 'bg-rose text-cream', ring: 'ring-rose/45' },
]

export default function Features() {
  return (
    <section id="features" className="bg-cream py-20 md:py-28">
      <div className="container-page">
        <Eyebrow>04 · Capabilities</Eyebrow>
        <AccentHeading className="mt-5 max-w-2xl text-ink text-[clamp(2rem,5vw,3.6rem)]">
          Marketing intelligence without the <Accent>complexity.</Accent>
        </AccentHeading>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <li
              key={f.id}
              className={`rounded-2xl p-6 ring-1 transition-colors ${
                f.highlight ? 'bg-teal ' + f.ring : 'bg-transparent hover:bg-ink/[0.02] ' + f.ring
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`grid size-9 place-items-center rounded-xl ${f.tile}`} aria-hidden="true">
                  {f.icon}
                </span>
                <span className={`font-mono text-[11px] ${f.highlight ? 'text-night/50' : 'text-ink-muted'}`}>
                  {f.id}
                </span>
              </div>
              <h3 className={`mt-8 text-xl font-medium ${f.highlight ? 'text-night' : 'text-ink'}`}>
                {f.title}
              </h3>
              <p className={`mt-2 text-[15px] ${f.highlight ? 'text-night/70' : 'text-ink/65'}`}>
                {f.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
