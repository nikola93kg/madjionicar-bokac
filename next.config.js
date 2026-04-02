/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'images.unsplash.com',
      'i.ibb.co',
      'img.youtube.com'
    ],
    formats: ['image/avif', 'image/webp']
  },
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true
}

module.exports = nextConfig
