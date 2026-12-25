import path from 'node:path';
import type { NextConfig } from 'next';

const srcPath = path.join(__dirname, 'src');
const bffBaseUrl = process.env.BUYER_API_BASE_URL ?? 'http://localhost:8091';
const cdnBaseUrl = (process.env.NEXT_PUBLIC_CDN_BASE_URL ?? '').trim().replace(/\/$/, '');

const nextConfig: NextConfig = {
  output: 'standalone',
  assetPrefix: cdnBaseUrl || undefined,
  outputFileTracingExcludes: {
    '*': ['./docs/**/*', './infra/**/*', './scripts/**/*'],
  },
  reactStrictMode: true,
  poweredByHeader: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // All commerce/brand media is served from public/assets or CDN.
    // Do not run Next.js image optimization — browser hits the URL directly.
    unoptimized: true,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async headers() {
    return [
      {
        // Static commerce media is content-addressed by filename; safe to cache hard.
        source: '/assets/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/returns-policy',
        destination: '/help?policy=returns-policy',
        permanent: true,
      },
      {
        source: '/shipping-policy',
        destination: '/help?policy=shipping-policy',
        permanent: true,
      },
      {
        source: '/situations',
        destination: '/moments',
        permanent: true,
      },
      {
        source: '/situations/:path*',
        destination: '/moments/:path*',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/bff/v1/:path*',
        destination: `${bffBaseUrl.replace(/\/$/, '')}/bff/v1/:path*`,
      },
    ];
  },
  turbopack: {
    resolveAlias: {
      '@': srcPath,
    },
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': srcPath,
    };
    return config;
  },
};

export default nextConfig;
