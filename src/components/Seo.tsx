import { Head } from 'vite-react-ssg'

const SITE_URL = 'https://mia.example.com' // TODO: replace with the production domain
const TITLE = 'Mia — Marketing Intelligence Platform'
const DESCRIPTION =
  'Mia connects your marketing data, finds the signals that matter, and shows you what to do next — without the dashboard overwhelm. Marketing intelligence for ambitious teams.'
const OG_IMAGE = `${SITE_URL}/og-image.png`

// JSON-LD structured data helps Google understand the product (rich results).
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Mia',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Marketing Intelligence Platform',
  operatingSystem: 'Web',
  description: DESCRIPTION,
  url: SITE_URL,
  offers: { '@type': 'Offer', category: 'SaaS' },
  publisher: {
    '@type': 'Organization',
    name: 'Mia',
    url: SITE_URL,
    areaServed: ['Cape Town', 'London'],
  },
}

type SeoProps = {
  title?: string
  description?: string
  path?: string
}

export default function Seo({
  title = TITLE,
  description = DESCRIPTION,
  path = '/',
}: SeoProps) {
  const canonical = `${SITE_URL}${path}`
  return (
    <Head>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta name="robots" content="index, follow" />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Mia" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={OG_IMAGE} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Head>
  )
}
