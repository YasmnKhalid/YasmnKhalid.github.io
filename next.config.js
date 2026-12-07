/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production';

const nextConfig = {
  // Only export static files in production builds, allowing full dynamic functionality during 'npm run dev'
  ...(isProd ? { output: 'export', trailingSlash: true } : {}),
  // *.dev.ts files (the Keystatic API) are only routable in dev, so they never ship to prod
  pageExtensions: isProd ? ['tsx', 'ts', 'jsx', 'js'] : ['dev.ts', 'tsx', 'ts', 'jsx', 'js'],
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
