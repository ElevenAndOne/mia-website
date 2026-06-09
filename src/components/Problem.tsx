import { useEffect, useState } from 'react'
import { Accent, AccentHeading, Eyebrow } from './ui'

// The dozens of questions exist in the source file; the design surfaces them one
// at a time inside a single dark "assistant input" card. We rotate through a few
// for life, starting on the design's default so the static HTML matches the frame.
const QUESTIONS = [
  "What's actually working?",
  'Where are we wasting budget?',
  'What are our top performing channels?',
  'How can we optimize our conversion rates?',
  'Which campaigns are creating real growth?',
  'What should we do next?',
]

function QuestionCard() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % QUESTIONS.length), 2600)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="w-full rounded-3xl bg-[#171c26] p-7 shadow-xl ring-1 ring-white/5 md:p-8">
      <p className="min-h-[2.5rem] text-2xl font-medium text-cream md:text-[28px]">
        {QUESTIONS[i]}
      </p>
      <div className="mt-10 flex items-center justify-between">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="size-9 rounded-full bg-white/5" />
          <span className="size-9 rounded-full bg-white/5" />
          <span className="size-9 rounded-full bg-white/5" />
        </div>
        <span className="grid size-12 place-items-center rounded-full bg-lime text-night" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </div>
  )
}

export default function Problem() {
  return (
    <section id="problem" className="py-20 md:py-28">
      <div className="container-page grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="max-w-xl">
          <Eyebrow>01 · The problem</Eyebrow>
          <AccentHeading className="mt-5 text-[clamp(2rem,5vw,3.6rem)]">
            Your marketing data is everywhere. Your <Accent>answers</Accent> aren't.
          </AccentHeading>
          <div className="mt-8 space-y-4 text-lg text-ink/75">
            <p>
              Most businesses are running campaigns across multiple platforms — Meta, Google,
              email, CRM, websites, landing pages and analytics tools.
            </p>
            <p>Each platform shows you its own version of the truth.</p>
            <p>But none of them tell you the full story.</p>
            <p className="text-ink/55">So teams are left asking:</p>
          </div>
        </div>

        <div className="md:pl-6">
          <QuestionCard />
        </div>
      </div>
    </section>
  )
}
