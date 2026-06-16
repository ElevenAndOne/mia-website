import { Section, Container, Lead, Placeholder } from '../primitives'

/*
  "Turns complexity" — Figma periwinkle Section. A logo placeholder + a line of
  copy sit centred near the top; a classical statue (campaigns-statue.png) bleeds
  in from the bottom-left across the full-bleed periwinkle field.
*/
export default function TurnsComplexity() {
  return (
    <Section className="relative overflow-hidden bg-periwinkle">
      {/* statue bleeding off the bottom-left edge */}
      <img
        src="/assets/campaigns-statue.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute bottom-0 left-0 w-[clamp(15rem,28vw,30rem)] select-none"
      />
      <Container className="relative">
        <div className="mx-auto flex min-h-[28rem] max-w-3xl flex-col items-center text-center">
          <Placeholder label="Logo" className="aspect-[360/98] w-[22rem] max-w-full" />
          <Lead className="mt-xlg text-ink">It turns complexity into clear, practical recommendations.</Lead>
        </div>
      </Container>
    </Section>
  )
}
