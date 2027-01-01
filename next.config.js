/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      // Legacy service URLs that have a clear replacement in the redesigned site.
      { source: '/web-development', destination: '/services/portfolio', permanent: true },
      { source: '/cold-email-outreach', destination: '/services/outreach', permanent: true },
      { source: '/lead-generation', destination: '/services/outreach', permanent: true },
      { source: '/social-media-management', destination: '/services/linkedin', permanent: true },
      // Legacy audience pages now served by the general personal-website service.
      { source: '/authors', destination: '/services/portfolio', permanent: true },
      { source: '/entrepreneurs', destination: '/services/portfolio', permanent: true },
      { source: '/speakers', destination: '/services/portfolio', permanent: true },
      // Keep old navigation destinations useful without creating extra pages.
      { source: '/services', destination: '/#services', permanent: true },
      { source: '/contact', destination: '/#contact', permanent: true },
    ];
  },
};

module.exports = nextConfig;
