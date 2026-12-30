import { SERVICES } from '../config.js'
import { abs } from '../lib/seo.js'

export default function sitemap() {
  return ['/', '/about', ...SERVICES.items.map((s) => `/services/${s.id}`)].map((p) => ({ url: abs(p) }))
}
