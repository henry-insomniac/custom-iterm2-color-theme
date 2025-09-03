/** @type {import('next').NextConfig} */
const nextConfig = {
  // 移除 output: 'export' 以支持 Vercel 动态部署
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  // 优化构建性能
  experimental: {
    optimizePackageImports: ['react', 'react-dom']
  }
}

module.exports = nextConfig