import Home from '../components/Home.jsx'
import { pageMetadata } from '../lib/seo.js'

export const metadata = pageMetadata({
  path: '/',
  title: 'ZARRAR | Personal Websites, LinkedIn Growth & Cold Outreach',
  description: 'ZARRAR helps founders and experts build personal websites, grow their LinkedIn presence and start targeted outreach conversations.',
})
export default function Page() { return <Home /> }
