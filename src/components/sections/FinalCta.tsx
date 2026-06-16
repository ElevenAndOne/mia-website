import { Section, Container, Heading, Body, ButtonPrimary, ButtonOutline } from '../primitives'

export default function FinalCta() {
  return (
    <Section id="book-demo">
      <Container wide>
        <div className="rounded-xl border border-line bg-white p-xxlg shadow-[0_24px_60px_-32px_rgba(15,19,26,0.25)]">
          <div className="grid items-end gap-xlg md:grid-cols-[1.3fr_1fr]">
            <div>
              <Heading size="h3" className="max-w-[34rem]">Ready to unlock the intelligence inside your marketing data?</Heading>
              <Body className="mt-5 max-w-xl">See how MIA can help your business turn scattered performance data into clear growth decisions.</Body>
            </div>
            <div className="flex flex-col items-start gap-4 md:items-end">
              <ButtonPrimary href="#book-demo">Book a MIA demo</ButtonPrimary>
              <ButtonOutline href="#early-access">Get early access</ButtonOutline>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
