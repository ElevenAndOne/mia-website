import { Section, Container, Eyebrow, Placeholder } from '../primitives'

export default function DashboardShowcase() {
  return (
    <Section>
      <Container wide>
        <div className="text-center">
          <Eyebrow>Product demo [Linear]</Eyebrow>
        </div>
        <Placeholder className="mt-xlg aspect-[1352/728] w-full" />
      </Container>
    </Section>
  )
}
