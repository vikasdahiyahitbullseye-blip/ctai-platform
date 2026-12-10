import type { NextConfig } from "next";

// Sent with every response. X-Frame-Options is SAMEORIGIN, not DENY: the Scratch Lab shows
// /scratch-editor/index.html in an iframe on our own pages.
const SECURITY_HEADERS = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
];

const nextConfig: NextConfig = {
  // Generated on the server only (slide decks, picture rendering).
  serverExternalPackages: ["pptxgenjs", "sharp"],
  // This folder is the project root, even if a package-lock.json sits in a parent folder (e.g. the user's home folder).
  outputFileTracingRoot: __dirname,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
};

export default nextConfig;
