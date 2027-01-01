import { notFound } from 'next/navigation'
import ServiceRoute from '../../../components/ServiceRoute.jsx'
import { SERVICES } from '../../../config.js'
import { pageMetadata } from '../../../lib/seo.js'

const find = (id) => SERVICES.items.find((s) => s.id === id)
export const dynamicParams = false
export const generateStaticParams = () => SERVICES.items.map((s) => ({ id: s.id }))

const seo = {
  linkedin: {
    title: 'LinkedIn Management & Growth | ZARRAR',
    description: 'Build authority on LinkedIn with profile optimisation, content creation, publishing and engagement tailored to founders and experts.',
  },
  portfolio: {
    title: 'Personal Website Design for Founders & Experts | ZARRAR',
    description: 'Explore ZARRAR’s personal website design for founders, CEOs and authors. Bring your story, work and proof together on your own domain.',
  },
  outreach: {
    title: 'B2B Cold Email Outreach & Lead Generation | ZARRAR',
    description: 'Build a targeted client pipeline with researched prospects, personalised cold email sequences, follow-ups and reply handling.',
  },
}
export async function generateMetadata({ params }) {
  const { id } = await params
  const s = find(id)
  if (!s) notFound()
  return pageMetadata({ path: `/services/${id}`, ...seo[id], image: s.ogImage })
}
export default async function Page({ params }) {
  const { id } = await params
  if (!find(id)) notFound()
  return <ServiceRoute id={id} />
}
