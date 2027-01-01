import { notFound } from 'next/navigation'
import ServiceRoute from '../../../components/ServiceRoute.jsx'
import { SERVICES, SITE } from '../../../config.js'

const find = (id) => SERVICES.items.find((s) => s.id === id)

export const generateStaticParams = () => SERVICES.items.map((s) => ({ id: s.id }))

export async function generateMetadata({ params }) {
  const { id } = await params
  const service = find(id)
  if (!service) return {}

  const title = service.seoTitle || service.title
  const description = service.seoDescription || service.tagline
  const canonical = `${SITE.url}/services/${service.id}`
  const images = [{
    url: service.ogImage || '/og-personal.jpg',
    width: 1200,
    height: 630,
    alt: `ZARRAR ${service.title} service`,
  }]

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      siteName: SITE.brand,
      locale: 'en_GB',
      title: `${title} | ZARRAR`,
      description,
      url: canonical,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ZARRAR`,
      description,
      images: images.map((image) => image.url),
    },
  }
}

export default async function Page({ params }) {
  const { id } = await params
  const service = find(id)
  if (!service) notFound()

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.seoTitle || service.title,
    description: service.seoDescription || service.tagline,
    url: `${SITE.url}/services/${service.id}`,
    provider: {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.brand,
      url: `${SITE.url}/`,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <ServiceRoute id={id} />
    </>
  )
}
