import { abs } from '../lib/seo.js'

export default function robots() {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: abs('/sitemap.xml') }
}
