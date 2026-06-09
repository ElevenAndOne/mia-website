// The product-demo section in the design is simply the real intelligence
// dashboard presented full-width on the cream background.
export default function Demo() {
  return (
    <section aria-label="Product demo" className="pb-8 pt-2 md:pb-12">
      <div className="container-page">
        <p className="mb-5 font-mono text-[12px] text-ink-muted">Product demo · [Linear]</p>
        <div className="overflow-hidden rounded-2xl shadow-2xl ring-1 ring-ink/10">
          <img
            src="/assets/demo-dashboard.png"
            alt="Mia intelligence dashboard showing connected channel performance"
            width="1150"
            height="617"
            loading="lazy"
            className="w-full"
          />
        </div>
      </div>
    </section>
  )
}
