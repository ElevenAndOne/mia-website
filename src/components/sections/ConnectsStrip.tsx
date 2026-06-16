import { Section, Container, Eyebrow } from '../primitives'

export default function ConnectsStrip() {
  return (
    <Section className="!py-0 border-y border-line">
      <Container className="py-xlg">
        <div className="flex flex-col gap-md md:flex-row md:items-center md:justify-between">
          <Eyebrow noRule>Connects with</Eyebrow>
          <div className="flex flex-wrap gap-x-xbg gap-y-sm">
            <span className="font-heading text-[15px] font-medium text-ink">Meta Ads</span>
            <span className="font-heading text-[15px] font-medium text-ink">Google Ads</span>
            <span className="font-heading text-[15px] font-medium text-ink">GA4</span>
            <span className="font-heading text-[15px] font-medium text-ink">HubSpot</span>
            <span className="font-heading text-[15px] font-medium text-ink">Salesforce</span>
            <span className="font-heading text-[15px] font-medium text-ink">Klaviyo</span>
            <span className="font-heading text-[15px] font-medium text-ink">Shopify</span>
          </div>
        </div>
      </Container>
    </Section>
  )
}
