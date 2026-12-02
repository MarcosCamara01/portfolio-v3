const withMDX = require('@next/mdx')();

/** @type {import('next').NextConfig} */
module.exports = withMDX({
  pageExtensions: ['ts', 'tsx', 'mdx'],
  reactStrictMode: true,
  // `npm run lighthouse` builds into its own folder so it can run next to `next dev`.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // Post images live in /public. If a post ever needs a remote one, list that exact URL
  // in images.remotePatterns, not the whole host: anyone can make /_next/image optimize
  // any URL that matches there, and every new one is a billed transformation.
  experimental: {
    // The stylesheet is small, so it goes into the HTML instead of blocking first paint
    // on a separate request.
    inlineCss: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // The 2024 checklist was merged into the 2025 guide. `statusCode` instead of
      // `permanent` because `permanent: true` answers with a 308, not a 301.
      {
        source: '/2024/get-the-best-performance-on-nextjs-app',
        destination: '/2025/stop-calling-next-js-slow-master-these-optimization-techniques',
        statusCode: 301,
      },
      // /about was live for a few hours before its content moved to the home page.
      { source: '/about', destination: '/', statusCode: 301 },
    ];
  },
});
