import { Accent, ButtonPrimary, ButtonOutline, Eyebrow } from './ui'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* warm gradient wash behind the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[680px] opacity-80"
        style={{
          background:
            'radial-gradient(120% 80% at 12% 0%, #f7d9c4 0%, rgba(247,217,196,0) 55%), radial-gradient(100% 70% at 90% 5%, #e4ddf0 0%, rgba(228,221,240,0) 50%)',
        }}
      />

      <div className="container-page relative grid items-center gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24 lg:gap-16">
        {/* Copy */}
        <div className="max-w-xl">
          <Eyebrow className="text-ink/70">Marketing Intelligence Platform</Eyebrow>
          <h1 className="mt-5 font-medium leading-[1.02] tracking-[-0.03em] text-ink text-[clamp(2.75rem,7vw,4.25rem)]">
            Turn your marketing data into{' '}
            <Accent>decisions.</Accent>
          </h1>
          <p className="mt-6 text-lg text-ink/85 text-pretty md:text-xl">
            Mia connects your marketing data, finds the signals that matter, and shows you
            what to do next — without the dashboard overwhelm.
          </p>
          <p className="mt-4 max-w-md text-[15px] text-ink/65 text-pretty">
            Built for businesses that want sharper decisions, better campaigns, and clearer
            growth without needing a full data team.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonPrimary href="#book-demo">Book a Mia demo</ButtonPrimary>
            <ButtonOutline
              href="#how-it-works"
              className="border-ink/20 text-ink hover:border-ink/40"
            >
              See how it works
            </ButtonOutline>
          </div>
        </div>

        {/* Visual: real chat panel + classical bust overlapping its lower edge */}
        <div className="relative">
          <img
            src="/assets/hero-chat.png"
            alt="Mia assistant — “Hello Greg. What can I help with?”"
            width="770"
            height="436"
            loading="eager"
            className="relative z-10 w-full rounded-2xl shadow-2xl"
          />
          <img
            src="/assets/hero-bust.png"
            alt="Fragment of a classical marble bust"
            width="280"
            height="220"
            loading="eager"
            className="pointer-events-none absolute -bottom-12 right-6 z-20 w-36 select-none drop-shadow-xl sm:w-44 md:w-52"
          />
        </div>
      </div>
    </section>
  )
}
