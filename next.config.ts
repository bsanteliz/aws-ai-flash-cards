import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Silence workspace root warning from Turbopack when multiple lockfiles exist
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
