import { Accent, AccentHeading, Eyebrow } from './ui'
import { DashboardMock } from './Mocks'

type Accent = 'sky' | 'accent' | 'teal' | 'lime'

type Step = {
  no: string
  title: string
  lead: string
  body: string
  accent: Accent
}

const STEPS: Step[] = [
  {
    no: 'STEP 01',
    title: 'Connect',
    lead: 'Bring your marketing data together.',
    body: 'Connect the platforms you already use — ads, analytics, CRM, email, website and campaign tools.',
    accent: 'sky',
  },
  {
    no: 'STEP 02',
    title: 'Understand',
    lead: "Mia analyses what's happening.",
    body: 'Mia reviews performance across your customer journey, identifying patterns, gaps, opportunities and risks.',
    accent: 'accent',
  },
  {
    no: 'STEP 03',
    title: 'Improve',
    lead: 'Build intelligence over time.',
    body: 'The more Mia learns from your campaigns, customers and objectives, the sharper its recommendations become.',
    accent: 'teal',
  },
  {
    no: 'STEP 04',
    title: 'Recommend',
    lead: 'Get clear next steps.',
    body: 'Mia translates insight into action — showing your team what to optimise, where to focus, and what to do next.',
    accent: 'lime',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-paper py-20 md:py-28">
      <div className="container-page">
        <Eyebrow>03 · How it works</Eyebrow>
        <AccentHeading className="mt-5 max-w-2xl text-[clamp(2rem,5vw,3.6rem)]">
          From scattered data to <Accent>clear action.</Accent>
        </AccentHeading>

        <div className="mt-16 flex flex-col gap-16 md:gap-24">
          {STEPS.map((step, i) => (
            <div
              key={step.no}
              className="grid items-center gap-8 md:grid-cols-2 md:gap-14"
            >
              <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                <p className="font-mono text-[12px] text-ink-muted">{step.no}</p>
                <h3 className="mt-3 text-4xl font-medium tracking-[-0.02em] text-ink md:text-5xl">
                  {step.title}
                </h3>
                <p className="mt-4 text-xl font-medium text-ink">{step.lead}</p>
                <p className="mt-3 max-w-md text-ink/70">{step.body}</p>
              </div>
              <div className={i % 2 === 1 ? 'md:order-1' : ''}>
                <DashboardMock accent={step.accent} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
