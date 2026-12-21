import type { NextConfig } from "next";

import { execFileSync } from "node:child_process";

// Read dates at build time only. A shallow checkout boundary is not a content edit.
function modified(...paths: string[]) {
  try {
    return execFileSync("git", ["--literal-pathspecs", "log", "-1", "--min-parents=1",
      "--format=%as", "--", ...paths], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
}

const site = "src/app/(site)";
const nextConfig: NextConfig = {
  env: {
    SITEMAP_SUPPLY_DATE: modified(site + "/smart-lock-supply-installation-adelaide", "src/components/LockSelection.tsx", "src/lib/installedPackages.ts"),
    SITEMAP_HOME_DATE: modified(site + "/page.tsx", "src/components/DoorStories.tsx", "src/components/LockSelection.tsx", "src/lib/installedPackages.ts"),
    SITEMAP_CONTACT_DATE: modified(site + "/contact/page.tsx", "src/components/ContactForm.tsx"),
    SITEMAP_CATALOGUE_DATE: modified("src/lib/localProducts.ts", site + "/products", "src/lib/productPricing.ts"),
    SITEMAP_GALLERY_DATE: modified(site + "/gallery", "src/lib/installationProjects.ts"),
    SITEMAP_POLICY_DATE: modified(site + "/privacy-policy"),
    SITEMAP_WARRANTY_DATE: modified(site + "/delivery-and-returns"),
    SITEMAP_BLOG_DATE: modified(site + "/blog", "content/posts"),
  },
  poweredByHeader: false,
  // Keep a consistent 404 document for unknown routes.
  experimental: { globalNotFound: true },
  serverExternalPackages: ['nodemailer'],
  async redirects() {
    return [
      {
        source: "/blog/my-first-blog",
        destination: "/blog/ezviz-dl05-retrofit-adelaide",
        permanent: true,
      },
      // CCTV kits are no longer sold; the site covers smart locks only.
      { source: "/products/security-camera-kits", destination: "/products", permanent: true },
      { source: "/products/dahua-5mp-2-camera-poe-security-kit", destination: "/products", permanent: true },
      { source: "/products/dahua-6mp-smart-dual-light-2-camera-poe-kit", destination: "/products", permanent: true },
      { source: "/blog/security-camera-kits-adelaide-buying-guide", destination: "/blog", permanent: true },
      // Near-duplicate installation pages were competing for the same searches; one hub page now covers them.
      {
        source: "/smart-lock-installer-adelaide",
        destination: "/smart-lock-installation-adelaide",
        permanent: true,
      },
      {
        source: "/digital-door-lock-adelaide",
        destination: "/smart-lock-installation-adelaide",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/img/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
  images: {
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 480, 560],
    minimumCacheTTL: 86400,
    qualities: [65, 75],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.shopify.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
