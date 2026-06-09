import { Eyebrow } from './ui'

type Tier = {
  no: string
  metal: string
  name: string
  body: string
  question: string
  icon: string
  color: string
}

const TIERS: Tier[] = [
  {
    no: 'TIER 01',
    metal: 'Bronze',
    name: 'Visibility',
    body: 'Bring your raw marketing data into one place.',
    question: '“What’s happening?”',
    icon: '/assets/icon-visibility.png',
    color: 'text-mauve',
  },
  {
    no: 'TIER 02',
    metal: 'Silver',
    name: 'Understanding',
    body: 'Connect channels, campaigns and customer behaviour to uncover deeper insight.',
    question: '“Why is it happening?”',
    icon: '/assets/icon-understanding.png',
    color: 'text-accent',
  },
  {
    no: 'TIER 03',
    metal: 'Gold',
    name: 'Prediction',
    body: 'Use pattern recognition and machine learning to forecast opportunities and optimise growth.',
    question: '“What should happen next?”',
    icon: '/assets/icon-prediction.png',
    color: 'text-rose',
  },
]

export default function Maturity() {
  return (
    <section id="maturity" className="py-20 md:py-28">
      <div className="container-page">
        <Eyebrow>06 · Data maturity</Eyebrow>
        <h2 className="mt-5 text-[clamp(2rem,5vw,3.6rem)] font-medium tracking-[-0.02em] text-ink">
          Data <span className="text-ink/40">→</span> Decisions <span className="text-ink/40">→</span> Growth
        </h2>
        <p className="mt-4 max-w-xl text-lg text-ink/70">
          Mia does more than just send you reports. It moves your business up the data
          maturity curve, one tier at a time.
        </p>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {TIERS.map((t) => (
            <article
              key={t.no}
              className="flex flex-col rounded-2xl border border-sky/40 p-6 transition-shadow hover:shadow-lg"
            >
              <div className="relative grid h-44 place-items-center rounded-xl bg-white">
                <span className="absolute right-3 top-3 font-mono text-[11px] tracking-wide text-sky">
                  {t.no}
                </span>
                <img
                  src={t.icon}
                  alt=""
                  aria-hidden="true"
                  width="96"
                  height="96"
                  loading="lazy"
                  className="h-24 w-auto object-contain"
                />
              </div>
              <h3 className={`mt-6 font-serif text-4xl ${t.color}`} style={{ fontStyle: 'italic' }}>
                {t.name}
              </h3>
              <span className="mt-2 font-mono text-[12px] font-medium text-sky">{t.metal}</span>
              <p className="mt-3 flex-1 text-[15px] text-ink/70">{t.body}</p>
              <div className="mt-5 border-t border-ink/10 pt-4">
                <p className={`font-serif text-xl ${t.color}`} style={{ fontStyle: 'italic' }}>
                  {t.question}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
