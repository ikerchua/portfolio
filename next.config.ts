import type { NextConfig } from "next";

const dev = process.env.NODE_ENV === "development";

/**
 * The site is fully static, so there is no per-request nonce to hand out; inline scripts (theme boot and
 * Next's hydration data) are allowed, everything else is limited to this origin.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self'${dev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    root: __dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    const byLanguage = (code: string) => ({
      source: "/",
      has: [{ type: "header" as const, key: "accept-language", value: `^${code}.*` }],
      destination: `/${code}`,
      permanent: false,
    });
    return [byLanguage("ca"), byLanguage("en"), { source: "/", destination: "/es", permanent: false }];
  },
};

export default nextConfig;
