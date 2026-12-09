const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/shop/refurbished-washing-machines', destination: '/services/washing-machine', permanent: true },
      { source: '/shop/refurbished-refrigerators', destination: '/services/refrigerator', permanent: true },
      { source: '/shop', destination: '/services', permanent: true },
      { source: '/shop/:path*', destination: '/services', permanent: true },
      { source: '/about/quality-inspection', destination: '/about#pricing', permanent: true },
      { source: '/about/pricing-policy', destination: '/about#pricing', permanent: true },
      { source: '/contact/book-technician', destination: '/contact#book', permanent: true },
      { source: '/contact/faq', destination: '/contact#faq', permanent: true },
      { source: '/lg-service-bangalore', destination: '/services', permanent: true },
    ];
  },
  outputFileTracingRoot: path.join(__dirname),
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

module.exports = nextConfig;
