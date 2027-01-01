/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // Only clear replacements. Other discontinued URLs should return 404.
    return [
      { source: '/cold-email-outreach', destination: '/services/outreach', permanent: true },
      { source: '/lead-generation', destination: '/services/outreach', permanent: true },
    ]
  },
}
export default nextConfig
