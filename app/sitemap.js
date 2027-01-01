import { SERVICES, SITE } from '../config.js';

// Only canonical, indexable URLs belong in this sitemap.
export default function sitemap() {
  return [
    { url: `${SITE.url}/` },
    { url: `${SITE.url}/about` },
    ...SERVICES.items.map((service) => ({
      url: `${SITE.url}/services/${service.id}`,
    })),
  ];
}
