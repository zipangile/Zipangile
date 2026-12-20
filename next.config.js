/** @type {import('next').NextConfig} */
const isGithubActions = process.env.GITHUB_ACTIONS === 'true';

// Static export: Next `headers()` does not apply. Security headers
// (CSP, frame denial, nosniff, referrer/permissions policy, HSTS) are
// served by `serve` from public/serve.json, which lands in out/.
const nextConfig = {
  output: 'export',
  basePath: isGithubActions ? '/Zipangile' : '',
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  poweredByHeader: false,
  // Anti-clone: no source maps in production.
  productionBrowserSourceMaps: false,
};

module.exports = nextConfig;
