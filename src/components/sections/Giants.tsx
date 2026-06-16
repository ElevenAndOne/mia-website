import { Section, Container, Heading, Serif } from '../primitives'

/*
  Giants — Figma Section: the heading sits on a soft grey field with a faint
  placeholder watermark behind it, and a grey highlight block under the oversized
  italic "giants."
*/
export default function Giants() {
  return (
    <Section id="mission" className="relative overflow-hidden bg-[#dcdad5]">
      {/* faint placeholder watermark — matches the Figma grey image fill */}
      <img
        src="/assets/placeholder.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 w-[min(68rem,92%)] -translate-x-1/2 -translate-y-1/2 opacity-40 select-none"
      />
      <Container className="relative">
        {/* asymmetric, overlapping editorial composition (Figma): a compact bold
            sans block top-left, the oversized italic "giants." dropping in from the
            right and overlapping it, with a grey highlight slab behind. */}
        <div className="relative mx-auto max-w-[50rem]">
          <Heading size="h2" className="max-w-[34rem]">
            World-class marketing intelligence should not belong only to
          </Heading>
          <div className="-mt-4 flex justify-end sm:-mt-6">
            <Serif className="relative isolate inline-block text-[clamp(4rem,12vw,9rem)] leading-[0.8]">
              <span
                aria-hidden="true"
                className="absolute inset-x-[-0.08em] inset-y-[0.28em] -z-10 bg-[#b4b3ae]/70"
              />
              giants.
            </Serif>
          </div>
        </div>
      </Container>
    </Section>
  )
}
