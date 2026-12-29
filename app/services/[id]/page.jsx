import { notFound } from 'next/navigation'
import ServiceRoute from '../../../components/ServiceRoute.jsx'
import { SERVICES } from '../../../config.js'

const find = (id) => SERVICES.items.find((s) => s.id === id)
export const generateStaticParams = () => SERVICES.items.map((s) => ({ id: s.id }))

export async function generateMetadata({ params }) {
  const s = find((await params).id)
  if (!s) return {}
  const title = `${s.seoTitle || s.title} — ZARRAR`
  const description = s.seoDescription || s.tagline
  const images = s.ogImage ? [s.ogImage] : undefined
  return { title, description, openGraph: { title, description, type: 'website', images }, twitter: { card: images ? 'summary_large_image' : 'summary', title, description, images } }
}

export default async function Page({ params }) {
  const { id } = await params
  if (!find(id)) notFound()
  return <ServiceRoute id={id} />
}
