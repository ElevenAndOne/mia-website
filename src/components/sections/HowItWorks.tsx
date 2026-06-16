import { Section, Container, TwoCol, Eyebrow, Heading, Serif, Body, Badge, Placeholder } from '../primitives'

const STEPS = [
  { step: 'STEP 01', title: 'Connect', subtitle: 'Bring your marketing data together.', body: 'Connect the platforms you already use — ads, analytics, CRM, email, website and campaign tools.' },
  { step: 'STEP 02', title: 'Understand', subtitle: "Mia analyses what's happening.", body: 'MIA reviews performance across your customer journey, identifying patterns, gaps, opportunities and risks.' },
  { step: 'STEP 03', title: 'Improve', subtitle: 'Build intelligence over time.', body: 'The more MIA learns from your campaigns, customers and objectives, the sharper its recommendations become.' },
  { step: 'STEP 04', title: 'Recommend', subtitle: 'Get clear next steps.', body: 'MIA translates insight into action — showing your team what to optimise, where to focus, and what to do next.' },
]

export default function HowItWorks() {
  return (
    <Section id="how-it-works">
      <Container>
        <Eyebrow>03 · How it works</Eyebrow>
        <Heading size="h1" className="mt-5 max-w-[40rem]">From scattered data to <Serif>clear action.</Serif></Heading>
        {STEPS.map((step) => (
          <TwoCol key={step.step} className="mt-xxlg">
            <div>
              <Eyebrow>{step.step}</Eyebrow>
              <Heading size="h2" className="mt-5">{step.title}</Heading>
              <Heading as="h3" size="h4" className="mt-3 text-ink-soft">{step.subtitle}</Heading>
              <Body className="mt-4">{step.body}</Body>
            </div>
            <Placeholder label={step.title} className="aspect-[540/316] w-full" />
          </TwoCol>
        ))}
      </Container>
    </Section>
  )
}
