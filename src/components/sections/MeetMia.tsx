import { Section, Container, Eyebrow, Heading, Serif, Lead, Placeholder } from '../primitives'

export default function MeetMia() {
  return (
    <Section>
      <Container wide>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Placeholder label="Mia" className="aspect-square w-[22rem] max-w-full" />
          <Eyebrow className="mt-xlg">01 · The problem</Eyebrow>
          <Heading size="h2" className="mt-5">Meet Mia. <Serif className="block">Your one source of truth</Serif></Heading>
          <Lead className="mt-5">MIA is a marketing intelligence platform that reads your campaign data, connects performance across channels.</Lead>
        </div>
      </Container>
    </Section>
  )
}
