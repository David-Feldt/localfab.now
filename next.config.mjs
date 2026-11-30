/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/toronto', destination: '/', permanent: false },
      { source: '/sf', destination: '/', permanent: false },
    ]
  },
}

export default nextConfig
