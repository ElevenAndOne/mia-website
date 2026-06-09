import { Accent, AccentHeading, Eyebrow } from './ui'

// The "Mia" gem — a square tile with the concentric peach/purple pixel pattern
// and a black "Mia" chip at its centre, exported from the Figma file.
function Gem() {
  return (
    <div className="grid place-items-center py-4" aria-hidden="true">
      <img
        src="/assets/mia-gem.png"
        alt=""
        width="240"
        height="240"
        loading="lazy"
        className="size-40 select-none rounded-[2rem] shadow-2xl md:size-48"
      />
    </div>
  )
}

export default function MeetMia() {
  return (
    <section id="mission" className="py-24 md:py-32">
      <div className="container-page">
        <Gem />
        <div className="mx-auto mt-8 max-w-2xl text-center">
          <Eyebrow className="justify-center">02 · The promise</Eyebrow>
          <AccentHeading className="mt-5 text-[clamp(2rem,5vw,3.25rem)]">
            Meet Mia.
            <br />
            Your one <Accent>source of truth</Accent>
          </AccentHeading>
          <p className="mx-auto mt-6 max-w-xl text-lg text-ink/80">
            Mia is a marketing intelligence platform that reads your campaign data and
            connects performance across every channel.
          </p>
          <p className="mt-4 text-lg font-medium text-ink">
            It turns complexity into clear, practical recommendations.
          </p>
        </div>
      </div>
    </section>
  )
}
