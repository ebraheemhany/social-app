import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Requests and the chat socket both go to the API origin
const apiOrigin = new URL(
  process.env.NEXT_PUBLIC_BASE_API_URL ||
    "https://back-app-production-5999.up.railway.app",
).origin;
const socketOrigin = apiOrigin.replace(/^http/, "ws");

const contentSecurityPolicy = [
  "default-src 'self'",
  // React needs eval for its development tools only
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://res.cloudinary.com",
  // blob: is the preview shown before an upload
  "media-src 'self' blob: https://res.cloudinary.com",
  `connect-src 'self' ${apiOrigin} ${socketOrigin}`,
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
