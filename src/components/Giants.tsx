import { Accent } from './ui'

// Full-bleed grayscale engraving with the oversized "giants." accent.
// Matches the Figma: light etched battle scene, dark heading, gold accent.
export default function Giants() {
  return (
    <section className="relative isolate overflow-hidden bg-cream py-28 md:py-40">
      <img
        src="/assets/giants.jpg"
        alt="Engraving of a classical battle scene"
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-90 grayscale"
      />
      {/* soft scrim keeps the dark heading legible over the busy etching */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(70% 60% at 50% 45%, rgba(240,238,233,0.55) 0%, rgba(240,238,233,0.15) 55%, rgba(240,238,233,0) 100%)',
        }}
      />
      <div className="container-page relative text-center">
        <h2 className="mx-auto max-w-4xl text-balance text-[clamp(2.25rem,6vw,4.75rem)] font-medium leading-[1.04] tracking-[-0.02em] text-ink">
          World-class marketing intelligence should not belong only to{' '}
          <Accent className="mt-3 inline-block rounded-2xl bg-accent px-5 pb-3 pt-1 text-gold text-[clamp(3.5rem,13vw,10rem)] leading-none shadow-[0_8px_30px_rgba(0,0,0,0.25)]">
            giants.
          </Accent>
        </h2>
      </div>
    </section>
  )
}
