import { Section, Container, TwoCol, Eyebrow, Heading, Serif, Body, Placeholder } from '../primitives'

export default function WhyMia() {
  return (
    <Section>
      <Container>
        <TwoCol>
          <div className="max-w-xl">
            <Eyebrow>05 · Why MIA</Eyebrow>
            <Heading size="h2" className="mt-5">Mia doesn't just show you data. <Serif>It helps you think.</Serif></Heading>
            <Body className="mt-6">{"Traditional dashboards show numbers.\n\nMIA connects those numbers to your business objectives.\n\nThat means your team can stop asking, “What does this metric mean?” and start asking, “What should we do next?”"}</Body>
          </div>
          <Placeholder label="Visual" className="aspect-[588/344] w-full" />
        </TwoCol>
      </Container>
    </Section>
  )
}
