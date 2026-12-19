const assetHost = new URL(process.env.NEXT_PUBLIC_ASSET_BASE_URL || 'https://admin.sladesignshop.com');

/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || '.next',
  images: {
    // Smaller images need a running Next.js server. Set this to "true" on a host without one to serve the originals.
    unoptimized: process.env.NEXT_IMAGE_UNOPTIMIZED === 'true',
    // The backend gives every upload a new name, so a resized image can be kept for a month.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: ['/storage/**', '/images/**'].map(pathname => ({
      protocol: assetHost.protocol.replace(':', ''),
      hostname: assetHost.hostname,
      port: assetHost.port,
      pathname,
    })),
  },
};

module.exports = nextConfig;
