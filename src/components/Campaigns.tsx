// Editorial sky band — orange "Campaigns" pill above a classical figure that
// rises from the bottom edge, flanked by etched clouds (exported from Figma).
export default function Campaigns() {
  return (
    <section aria-label="Campaigns" className="relative overflow-hidden bg-sky pt-16 md:pt-24">
      {/* etched clouds */}
      <img
        src="/assets/cloud-left.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -left-8 top-10 w-56 select-none md:w-72"
      />
      <img
        src="/assets/cloud-right.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -right-6 top-20 w-72 select-none md:w-96"
      />

      <div className="container-page relative z-10 flex flex-col items-center text-center">
        <span className="inline-flex items-center rounded-2xl bg-accent px-6 py-2.5 text-xl font-medium text-night shadow-lg">
          Campaigns
        </span>
        <p className="mt-5 max-w-md text-pretty text-lg font-medium text-night/80">
          It turns complexity into clear, practical recommendations.
        </p>
        <img
          src="/assets/campaigns-statue.png"
          alt="Classical painted figure of a youth gazing upward"
          width="240"
          height="320"
          loading="lazy"
          className="pointer-events-none mt-8 -mb-12 h-72 w-auto select-none object-contain object-bottom drop-shadow-2xl md:-mb-20 md:h-[26rem]"
        />
      </div>
    </section>
  )
}
