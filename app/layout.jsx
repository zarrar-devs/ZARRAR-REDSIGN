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
import JsonLd from '../components/JsonLd.jsx'
import { FOUNDER, SITE, SOCIALS } from '../config.js'
import { abs, pageMeta } from '../lib/seo.js'

const title = 'ZARRAR — We build your digital footprint, client pipeline and authority'
const description = 'ZARRAR builds websites that make founders and experts easy to find, easy to trust and easy to choose.'
export const metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.brand,
  ...pageMeta({ title, shareTitle: 'ZARRAR — Websites that get you chosen', description, path: '/' }),
  alternates: undefined, // canonical har page khud deta hai (404 par nahi chahiye)
  robots: undefined, // 404 par Next khud noindex lagata hai
}

const orgId = abs('/#organization')
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization', '@id': orgId, name: SITE.brand, url: abs('/'), logo: abs('/icon-512.png'),
      email: SITE.email, description,
      founder: { '@id': abs('/about#founder') },
    },
    { '@type': 'Person', '@id': abs('/about#founder'), name: FOUNDER.name, jobTitle: FOUNDER.role, url: abs('/about'), sameAs: SOCIALS.filter((x) => x.name === 'linkedin' && x.href).map((x) => x.href), worksFor: { '@id': orgId } },
    { '@type': 'WebSite', '@id': abs('/#website'), name: SITE.brand, alternateName: 'zarrar.co', url: abs('/'), inLanguage: 'en', publisher: { '@id': orgId } },
  ],
}
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#070707' }

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="is-loading" suppressHydrationWarning>
      <head>
        <style>{'html.is-loading,html.is-loading body{background:#070707}'}</style>
      </head>
      <body><JsonLd data={schema} /><Shell>{children}</Shell></body>
    </html>
  )
}
