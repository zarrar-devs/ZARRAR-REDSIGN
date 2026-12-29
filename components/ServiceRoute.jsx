'use client'
import PersonalSite from './PersonalSite.jsx'
import ServicePage from './ServicePage.jsx'
import OutreachPage from './OutreachPage.jsx'
import LinkedinPage from './LinkedinPage.jsx'
import { SERVICES } from '../config.js'
import { useSiteReady } from './SiteContext.js'

export default function ServiceRoute({ id }) {
  const s = SERVICES.items.find((x) => x.id === id)
  const ready = useSiteReady()
  if (id === 'portfolio') return <PersonalSite s={s} ready={ready} />
  if (id === 'outreach') return <OutreachPage s={s} ready={ready} />
  if (id === 'linkedin') return <LinkedinPage s={s} ready={ready} />
  return <ServicePage key={id} s={s} ready={ready} />
}
