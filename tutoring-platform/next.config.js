/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['wrsxonrfwawzowvsqfsh.supabase.co'],
  },
  i18n: {
    locales: ['ar', 'fr', 'en'],
    defaultLocale: 'ar',
    localeDetection: false,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
}

module.exports = nextConfig