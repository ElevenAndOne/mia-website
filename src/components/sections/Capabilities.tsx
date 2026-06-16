import { Section, Container, Eyebrow, Heading, Serif, Body } from '../primitives'

const cards = [
  { title: 'Unified marketing view', desc: 'See performance across channels in one connected intelligence layer.' },
  { title: 'Campaign diagnostics', desc: "Understand what's working, what's underperforming, and why." },
  { title: 'Customer journey intelligence', desc: 'Map performance across Reach, Act, Convert and Engage — not isolated channel metrics.' },
  { title: 'AI recommendations', desc: 'Receive clear, practical recommendations based on your data and objectives.' },
  { title: 'Budget & channel optimisation', desc: 'Identify where spend should increase, decrease or shift.' },
  { title: 'Weekly intelligence reports', desc: 'Start each week knowing what deserves attention, action and investment.' },
]

/* Small globe glyph in the card's icon chip (matches the Figma capability cards). */
function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" strokeLinecap="round" />
      <path d="M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18" />
    </svg>
  )
}

export default function Capabilities() {
  return (
    <Section id="features">
      <Container>
        <Eyebrow>04 · Capabilities</Eyebrow>
        <Heading size="h2" className="mt-5 max-w-[34rem]">Marketing intelligence without the <Serif>complexity.</Serif></Heading>
        <div className="mt-xxlg grid gap-xbg sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <div key={i} className="rounded-lg border border-mauve/45 bg-white p-xlg">
              <div className="flex items-start justify-between">
                <span className="grid size-9 place-items-center rounded-md bg-mauve/15 text-mauve">
                  <GlobeIcon />
                </span>
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-muted">
                  F.0{i + 1}
                </span>
              </div>
              <Heading as="h3" size="h4" className="mt-5">{card.title}</Heading>
              <Body className="mt-2 text-[15px]">{card.desc}</Body>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
