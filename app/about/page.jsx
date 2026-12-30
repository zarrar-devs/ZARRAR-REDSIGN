import AboutPage from '../../components/AboutPage.jsx'
import JsonLd from '../../components/JsonLd.jsx'
import { abs, breadcrumbs, pageMeta } from '../../lib/seo.js'
import { FOUNDER } from '../../config.js'
import '../../styles/about.css'

export const metadata = pageMeta({
  title: 'About and founder’s vision — ZARRAR',
  description: 'Why Luna Ray started ZARRAR and where it is going: a market where good work decides who gets chosen, not who shouts the loudest.',
  path: '/about',
  image: '/og-about.jpg',
})

const profile = {
  '@context': 'https://schema.org', '@type': 'ProfilePage', url: abs('/about'),
  mainEntity: { '@type': 'Person', '@id': abs('/about#founder'), name: FOUNDER.name },
}
export default function Page() { return <><JsonLd data={[profile, breadcrumbs(['About', '/about'])]} /><AboutPage /></> }
