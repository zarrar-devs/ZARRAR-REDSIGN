import AboutPage from '../../components/AboutPage.jsx'
import '../../styles/about.css'
import { FOUNDER, SITE } from '../../config.js'

const title = 'About ZARRAR | Sierrah Ashton, Founder'
const description = 'Meet Sierrah Ashton, founder of ZARRAR, and learn how we help experts build their digital presence, authority and client pipeline.'
const founderUrl = FOUNDER.linkedin

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE.url}/about` },
  openGraph: {
    type: 'website',
    siteName: 'ZARRAR',
    locale: 'en_GB',
    title: `${title} | ZARRAR`,
    description,
    url: `${SITE.url}/about`,
    images: [{ url: '/og-personal.jpg', width: 1200, height: 630, alt: 'ZARRAR and its founder' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | ZARRAR`,
    description,
    images: ['/og-personal.jpg'],
  },
}

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: title,
  description,
  url: `${SITE.url}/about`,
  mainEntity: {
    '@type': 'Person',
    '@id': `${SITE.url}/about#founder`,
    name: FOUNDER.name,
    jobTitle: FOUNDER.role,
    url: `${SITE.url}/about`,
    sameAs: [founderUrl],
    worksFor: { '@id': `${SITE.url}/#organization` },
  },
  about: { '@id': `${SITE.url}/#organization` },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <AboutPage />
    </>
  )
}
