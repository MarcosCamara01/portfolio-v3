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
});
