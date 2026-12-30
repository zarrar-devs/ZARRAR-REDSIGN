import Home from '../components/Home.jsx'
import { robots } from '../lib/seo.js'

export const metadata = { robots, alternates: { canonical: '/' } }
export default function Page() { return <Home /> }
