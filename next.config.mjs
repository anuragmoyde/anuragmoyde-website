/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion', 'react-hook-form', 'zod'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
}

export default nextConfig 