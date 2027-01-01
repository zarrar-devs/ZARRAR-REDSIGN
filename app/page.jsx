import Home from '../components/Home.jsx'
import { SITE } from '../config.js'

const title = 'Personal Websites, LinkedIn Management & B2B Lead Generation'
const description = 'Build credibility and grow your pipeline with a personal website, LinkedIn management and targeted B2B lead generation from ZARRAR.'

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE.url}/` },
  openGraph: {
    type: 'website',
    siteName: 'ZARRAR',
    locale: 'en_GB',
    title: `${title} | ZARRAR`,
    description,
    url: `${SITE.url}/`,
    images: [{ url: '/og-personal.jpg', width: 1200, height: 630, alt: 'ZARRAR personal website design and digital presence services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | ZARRAR`,
    description,
    images: ['/og-personal.jpg'],
  },
}

export default function Page() {
  return <Home />
}
