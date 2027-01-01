import { absoluteUrl } from '../lib/seo.js'
import { SERVICES } from '../config.js'

// Only canonical, indexable pages. Do not include retired URLs or preview hosts.
export default function sitemap() {
  return ['/', '/about', ...SERVICES.items.map(s => `/services/${s.id}`)]
    .map(path => ({ url: absoluteUrl(path) }))
}
