import { Section, Container, TwoCol, Eyebrow, Heading, Serif, Body, Placeholder } from '../primitives'

export default function Problem() {
  return (
    <Section>
      <Container>
        <TwoCol>
          <div>
            <Eyebrow>01 · The problem</Eyebrow>
            <Heading size="h2" className="mt-5">Your marketing data is everywhere. <Serif>Your answers aren't.</Serif></Heading>
            <Body className="mt-6">{"Most businesses are running campaigns across multiple platforms — Meta, Google, email, CRM, websites, landing pages and analytics tools.\n\nEach platform shows you its own version of the truth.\n\nBut none of them tell you the full story.\n\nSo teams are left asking:"}</Body>
          </div>
          <Placeholder label="Diagram" className="aspect-[588/344] w-full" />
        </TwoCol>
      </Container>
    </Section>
  )
}
