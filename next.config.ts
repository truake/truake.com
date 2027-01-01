import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep sharp out of the /og serverless bundle (native binaries blow past Vercel's 250MB limit).
  serverExternalPackages: ["sharp"],
  reactCompiler: true,
  images: {
    // Serve AVIF (then WebP) instead of the source JPEGs — the hero phone
    // screenshot is the LCP element on mobile; AVIF cuts it ~30% over WebP.
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // Consolidate host variants → apex (GSC "Page with redirect" / duplicate hosts).
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.truake.com" }],
        destination: "https://truake.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "diffr.truake.com" }],
        destination: "https://truake.com/:path*",
        permanent: true,
      },
      {
        source: "/diffr/brands/red-wing-shoes",
        destination: "/diffr/brands/red-wing",
        permanent: true,
      },
    ];
  },
  async headers() {
    // Feature-flag-dependent Cache-Control & X-Robots-Tag headers on /diffr/brand-origin*
    // and /diffr/brands/* are enforced dynamically at request time via proxy.ts so runtime
    // flag changes never inherit stale build-time headers.
    return [
      {
        source: "/api/diffr/brand-origin/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "private, no-store, no-cache, max-age=0, must-revalidate",
          },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        source: "/.well-known/apple-app-site-association",
        headers: [
          { key: "Content-Type", value: "application/json" },
        ],
      },
      // Dynamic OG share cards — crawled via og:image meta, not indexable content.
      // Social bots are explicitly allowed in robots.ts; X-Robots-Tag keeps Google
      // from indexing the PNG endpoint in Search.
      {
        source: "/diffr/blog/:slug/og",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
          },
        ],
      },
      // Baked share cards + hook covers — fetched for social previews, not index pages.
      {
        source: "/diffr/blog/share/:file*",
        headers: [
          // Scope to Google — a blanket noindex can make Apple/WeChat skip the card.
          { key: "X-Robots-Tag", value: "googlebot: noindex, googlebot: nofollow" },
          // Keep CDN TTL short: a missing file 404 (new post before first
          // successful deploy) would otherwise poison the card for s-maxage.
          {
            key: "Cache-Control",
            value: "public, max-age=300, s-maxage=300, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/og-base/:file*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          {
            key: "Cache-Control",
            value: "public, max-age=300, s-maxage=300, must-revalidate",
          },
        ],
      },
      {
        source: "/og/:file*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
