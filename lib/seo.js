// One production origin for canonical URLs, social cards and the sitemap.
// Vercel redirects www.zarrar.co to this apex domain.
export const SITE_URL = 'https://zarrar.co'
export const absoluteUrl = (path = '/') => new URL(path, SITE_URL).toString()

export function pageMetadata({ path, title, description, image }) {
  const url = absoluteUrl(path)
  const images = image ? [{ url: absoluteUrl(image) }] : undefined
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: 'ZARRAR', type: 'website', ...(images ? { images } : {}) },
    twitter: { card: images ? 'summary_large_image' : 'summary', title, description, ...(images ? { images: images.map(i => i.url) } : {}) },
  }
}
