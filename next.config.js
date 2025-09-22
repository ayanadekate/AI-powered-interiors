/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.replicate.delivery' },
      { protocol: 'https', hostname: '**.replicatecdn.com' },
      { protocol: 'https', hostname: '**.replicate.com' }
    ]
  }
};

export default nextConfig;


