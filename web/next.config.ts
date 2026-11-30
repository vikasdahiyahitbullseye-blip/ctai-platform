import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Generated on the server only (slide decks, picture rendering).
  serverExternalPackages: ["pptxgenjs", "sharp"],
  // This folder is the project root, even if a package-lock.json sits in a parent folder (e.g. the user's home folder).
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
