import { notFound } from 'next/navigation'
import ServiceRoute from '../../../components/ServiceRoute.jsx'
import JsonLd from '../../../components/JsonLd.jsx'
import { SERVICES, SITE } from '../../../config.js'
import { abs, breadcrumbs, pageMeta } from '../../../lib/seo.js'

const find = (id) => SERVICES.items.find((s) => s.id === id)
export const generateStaticParams = () => SERVICES.items.map((s) => ({ id: s.id }))

export async function generateMetadata({ params }) {
  const s = find((await params).id)
  if (!s) return {}
  const title = `${s.seoTitle || s.title} — ZARRAR`
  const description = s.seoDescription || s.tagline
  return pageMeta({ title, description, path: `/services/${s.id}`, image: s.ogImage })
}

export default async function Page({ params }) {
  const { id } = await params
  const s = find(id)
  if (!s) notFound()
  const service = {
    '@context': 'https://schema.org', '@type': 'Service',
    name: s.title, description: s.seoDescription || s.tagline, url: abs(`/services/${id}`),
    provider: { '@type': 'Organization', '@id': abs('/#organization'), name: SITE.brand, url: abs('/') },
  }
  return <><JsonLd data={[service, breadcrumbs([s.title, `/services/${id}`])]} /><ServiceRoute id={id} /></>
}
