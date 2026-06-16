import { Section, Container, TwoCol, Eyebrow, Heading, Serif, Lead, Body, ButtonPrimary, ButtonOutline, Placeholder } from '../primitives'

/*
  Hero — Figma "Gradient Section". Two-column: copy left, visual right.
  Wireframe: the warm gradient is reduced to a faint neutral wash.
*/
export default function Hero() {
  return (
    <Section id="top" className="overflow-hidden">
      {/* warm coral + olive radial wash — the Figma "Gradient" rectangle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[895px]"
        style={{
          background:
            'radial-gradient(48% 58% at 4% -8%, rgba(225,93,68,0.42) 0%, rgba(225,93,68,0.10) 40%, transparent 70%), radial-gradient(58% 62% at -6% 56%, rgba(186,188,114,0.30) 0%, transparent 62%), radial-gradient(50% 54% at 103% 20%, rgba(186,188,114,0.18) 0%, transparent 60%), radial-gradient(90% 80% at 28% -10%, rgba(238,222,200,0.50) 0%, transparent 72%)',
        }}
      />
      <Container className="relative">
        <TwoCol className="md:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-xl">
            <Eyebrow>Marketing Intelligence Platform</Eyebrow>
            <Heading as="h1" size="h1" className="mt-5">
              Turn your marketing data into <Serif>decisions.</Serif>
            </Heading>
            <Lead className="mt-6">
              MIA connects your marketing data, finds the signals that matter, and shows you what to do
              next — without the dashboard overwhelm.
            </Lead>
            <Body className="mt-4 max-w-[30rem]">
              Built for businesses that want sharper decisions, better campaigns, and clearer growth
              without needing a full data team.
            </Body>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonPrimary href="#book-demo">Book a MIA demo</ButtonPrimary>
              <ButtonOutline href="#how-it-works">See how it works</ButtonOutline>
            </div>
          </div>

          <Placeholder label="Hero visual" className="aspect-[588/452] w-full" />
        </TwoCol>
      </Container>
    </Section>
  )
}
