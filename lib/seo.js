import { SITE } from '../config.js'

export const abs = (path = '/') => new URL(path, SITE.url).href

/* Google ko bari image aur poora snippet dikhane ki ijazat */
export const robots = { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } }

/* Har page ka title, description, canonical aur share preview ek jagah se */
export function pageMeta({ title, shareTitle = title, description, path, image = '/og.jpg' }) {
  return {
    title,
    description,
    robots,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle, description, url: path, siteName: SITE.brand, locale: 'en_US', type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: shareTitle, type: 'image/jpeg' }],
    },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images: [{ url: image, alt: shareTitle }] },
  }
}

export const breadcrumbs = (...trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...trail].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
})
