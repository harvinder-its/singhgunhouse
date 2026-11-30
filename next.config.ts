import type { NextConfig } from "next";

// Static export so the site can be hosted anywhere (Hostinger, Vercel, GitHub Pages).
// For GitHub Pages under /singhgunhouse, build with BASE_PATH=/singhgunhouse.
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
