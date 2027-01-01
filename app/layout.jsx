import '@fontsource/anton/400.css'
import '@fontsource/space-grotesk/600.css'
import '@fontsource/inter-tight/500.css'
import '@fontsource/inter-tight/600.css'
import '@fontsource-variable/bricolage-grotesque/opsz.css'
import '@fontsource/instrument-serif/400-italic.css'
import '../styles/index.css'
import '../styles/site.css'
import '../styles/work.css'
import '../styles/founder.css'
import '../styles/reviews.css'
import '../styles/services.css'
import '../styles/servicepage.css'
import '../styles/footer.css'
import '../styles/forms.css'
import '../styles/nav.css'
import '../styles/canvas.css'
import '../components/Loader/Loader.css'
import '../styles/mobile.css'
import Shell from '../components/Shell.jsx'
import { FOUNDER, SITE } from '../config.js'

const description = 'Build credibility and grow your pipeline with a personal website, LinkedIn management and targeted B2B lead generation from ZARRAR.'

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `Personal Websites, LinkedIn & Lead Generation | ${SITE.brand}`,
    template: `%s | ${SITE.brand}`,
  },
  description,
  applicationName: SITE.brand,
  category: 'Business services',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: SITE.brand,
    title: `Personal Websites, LinkedIn & Lead Generation | ${SITE.brand}`,
    description,
    url: `${SITE.url}/`,
    images: [{ url: '/og-personal.jpg', width: 1200, height: 630, alt: 'ZARRAR personal website design and digital presence services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Personal Websites, LinkedIn & Lead Generation | ${SITE.brand}`,
    description,
    images: ['/og-personal.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23070707'/%3E%3Cpath d='M18 20h28v5L26 41h20v5H18v-5l20-16H18z' fill='%23fff'/%3E%3Ccircle cx='48' cy='47' r='4' fill='%23e5131d'/%3E%3C/svg%3E",
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#070707',
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.brand,
      url: `${SITE.url}/`,
      description,
      founder: { '@id': `${SITE.url}/about#founder` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE.url}/about#founder`,
      name: FOUNDER.name,
      jobTitle: FOUNDER.role,
      url: `${SITE.url}/about`,
      sameAs: [FOUNDER.linkedin],
      worksFor: { '@id': `${SITE.url}/#organization` },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      name: SITE.brand,
      url: `${SITE.url}/`,
      inLanguage: 'en',
      publisher: { '@id': `${SITE.url}/#organization` },
    },
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="is-loading" suppressHydrationWarning>
      <head>
        <style>{'html.is-loading,html.is-loading body{background:#070707}'}</style>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
