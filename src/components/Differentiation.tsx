import { Accent, AccentHeading, Eyebrow } from './ui'

function Stars() {
  // Dense, multicolour star cloud — concentrated to the right around the quote card.
  const stars = [
    { x: '54%', y: '6%', s: 16, c: 'text-teal' },
    { x: '63%', y: '20%', s: 12, c: 'text-gold' },
    { x: '72%', y: '4%', s: 20, c: 'text-accent' },
    { x: '80%', y: '15%', s: 14, c: 'text-sky' },
    { x: '88%', y: '6%', s: 22, c: 'text-rose' },
    { x: '95%', y: '20%', s: 16, c: 'text-gold' },
    { x: '90%', y: '38%', s: 13, c: 'text-teal' },
    { x: '97%', y: '52%', s: 18, c: 'text-accent' },
    { x: '84%', y: '60%', s: 12, c: 'text-sky' },
    { x: '93%', y: '72%', s: 20, c: 'text-gold' },
    { x: '78%', y: '82%', s: 14, c: 'text-rose' },
    { x: '88%', y: '90%', s: 16, c: 'text-teal' },
    { x: '66%', y: '92%', s: 12, c: 'text-accent' },
    { x: '6%', y: '16%', s: 18, c: 'text-gold' },
    { x: '4%', y: '74%', s: 16, c: 'text-rose' },
  ]
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {stars.map((st, i) => (
        <svg
          key={i}
          className={`absolute ${st.c}`}
          style={{ left: st.x, top: st.y, width: st.s, height: st.s }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 0c.8 6 4 9.2 12 12-8 2.8-11.2 6-12 12-.8-6-4-9.2-12-12C8 9.2 11.2 6 12 0Z" />
        </svg>
      ))}
    </div>
  )
}

export default function Differentiation() {
  return (
    <section className="relative py-20 md:py-28">
      <Stars />
      <div className="container-page relative grid items-center gap-12 md:grid-cols-2">
        <div className="max-w-xl">
          <Eyebrow>05 · Why Mia</Eyebrow>
          <AccentHeading className="mt-5 text-[clamp(2rem,5vw,3.6rem)]">
            Mia doesn't just show you data. It helps you{' '}
            <Accent className="text-pink">think.</Accent>
          </AccentHeading>
          <div className="mt-6 space-y-3 text-lg text-ink/80">
            <p>Traditional dashboards show numbers.</p>
            <p>Mia connects those numbers to your business objectives.</p>
            <p>
              That means your team can stop asking, “What does this metric mean?” and start
              asking, “What should we do next?”
            </p>
          </div>
        </div>

        {/* Quote card over portrait */}
        <figure className="relative">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-mauve to-rose shadow-2xl">
            <img
              src="/assets/think-portrait.jpg"
              alt="A marketer reviewing results with Mia"
              width="560"
              height="440"
              loading="lazy"
              className="h-72 w-full object-cover object-top opacity-95 md:h-80"
            />
            <figcaption className="bg-gradient-to-br from-pink to-rose p-7">
              <span className="font-serif text-5xl leading-none text-white/70" style={{ fontStyle: 'italic' }} aria-hidden="true">
                “
              </span>
              <blockquote className="-mt-4 font-serif text-2xl leading-snug text-cream md:text-[28px]" style={{ fontStyle: 'italic' }}>
                Dashboards show what happened. Mia helps you decide what happens next.
              </blockquote>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  )
}
