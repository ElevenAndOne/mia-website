const INTEGRATIONS = ['Meta Ads', 'Google Ads', 'GA4', 'HubSpot', 'Salesforce', 'Klaviyo', 'Shopify']

export default function TrustStrip() {
  return (
    <section aria-label="Integrations" className="border-y border-ink/10 bg-cream/60">
      <div className="container-page flex flex-col items-center gap-5 py-7 md:flex-row md:gap-10">
        <p className="font-mono text-[12px] whitespace-nowrap text-ink-muted">Connects with</p>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 md:justify-start">
          {INTEGRATIONS.map((name) => (
            <li key={name} className="text-base font-medium text-ink/75">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
