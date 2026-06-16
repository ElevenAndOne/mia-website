import { Section, Container, Eyebrow, Heading, Serif, Lead, Body } from '../primitives'

const tiers = [
  {
    name: 'Visibility',
    metal: 'Bronze',
    desc: 'Bring your raw marketing data into one place.',
    question: '“What\'s happening?”',
  },
  {
    name: 'Understanding',
    metal: 'Silver',
    desc: 'Connect channels, campaigns and customer behaviour to uncover deeper insight.',
    question: '“Why is it happening?”',
  },
  {
    name: 'Prediction',
    metal: 'Gold',
    desc: 'Use pattern recognition and machine learning to forecast opportunities and optimise growth.',
    question: '“What should happen next?”',
  },
]

/* Stylised eye glyph at the top of each maturity card (matches the Figma design). */
function EyeIcon() {
  return (
    <svg width="52" height="34" viewBox="0 0 56 40" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="text-ink">
      <path d="M6 22C16 8 40 8 50 22C40 36 16 36 6 22Z" />
      <circle cx="28" cy="22" r="6" fill="currentColor" stroke="none" />
      <path d="M28 8V2" />
      <path d="M16 11L13 5" />
      <path d="M40 11L43 5" />
      <path d="M8 16L3 12" />
      <path d="M48 16L53 12" />
    </svg>
  )
}

export default function DataMaturity() {
  return (
    <Section id="maturity">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">06 · data maturity</Eyebrow>
          <Heading size="h2" className="mt-5">Data → Decisions → Growth</Heading>
          <Lead className="mt-5">Mia does more than just send you reports.</Lead>
        </div>
        <div className="mt-xxlg grid gap-xbg md:grid-cols-3">
          {tiers.map((tier, i) => (
            <div key={i} className="flex flex-col rounded-lg border border-periwinkle/45 bg-white p-xlg">
              <div className="flex items-start justify-between">
                <EyeIcon />
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-muted">
                  TIER 0{i + 1}
                </span>
              </div>
              <Serif className="mt-6 block text-h2">{tier.name}</Serif>
              <Heading as="h3" size="h4" className="mt-2">{tier.metal}</Heading>
              <Body className="mt-3 text-[15px]">{tier.desc}</Body>
              <div className="mt-auto border-t border-line pt-5">
                <Serif className="block text-h4 text-ink-soft">{tier.question}</Serif>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
