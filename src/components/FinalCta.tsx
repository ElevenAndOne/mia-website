import { Accent, ButtonPrimary, ButtonOutline } from './ui'

export default function FinalCta() {
  return (
    <section id="book-demo" className="bg-cream px-4 py-16 md:py-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-white p-8 shadow-xl ring-1 ring-ink/5 md:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-lime/30 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-accent/20 blur-2xl"
          />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.5fr_auto] md:gap-12">
            <div>
              <h2 className="max-w-2xl text-balance text-[clamp(1.9rem,4.5vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.02em] text-ink">
                Ready to unlock the <Accent>intelligence</Accent> inside your marketing data?
              </h2>
              <p className="mt-5 max-w-xl text-lg text-ink/65">
                See how Mia can help your business turn scattered performance data into clear
                growth decisions.
              </p>
            </div>
            <div className="flex flex-col items-stretch gap-3 md:items-end">
              <ButtonPrimary href="mailto:hello@mia.example.com?subject=Mia%20demo">
                Book a Mia demo
              </ButtonPrimary>
              <ButtonOutline href="#top" className="justify-center border-sky/40 text-sky hover:border-sky">
                Get early access
              </ButtonOutline>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
