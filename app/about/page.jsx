import AboutPage from '../../components/AboutPage.jsx'
import '../../styles/about.css'
import { pageMetadata } from '../../lib/seo.js'

export const metadata = pageMetadata({
  path: '/about',
  title: 'About ZARRAR | Our Vision and Founder',
  description: 'Meet Sierrah Ashton, founder of ZARRAR, and learn our approach to personal websites, LinkedIn growth and targeted outreach.',
})
export default function Page() { return <AboutPage /> }
