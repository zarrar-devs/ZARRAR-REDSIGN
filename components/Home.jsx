'use client'
import Hero from './Hero.jsx'
import Showcase from './Showcase.jsx'
import Founder from './Founder.jsx'
import Services from './Services.jsx'
import Reviews from './Reviews.jsx'
import { useSiteReady } from './SiteContext.js'

export default function Home() {
  return (<><Hero active={useSiteReady()} /><Showcase /><Founder /><Services /><Reviews /></>)
}
