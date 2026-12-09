/** @type {import('next').NextConfig} */

// The custom domain ysquare.org serves this site at the root.
// Set GHP_BASE_PATH only when building for a repository subdirectory.
const basePath = process.env.GHP_BASE_PATH ?? "";

const nextConfig = {
  reactStrictMode: true,
  output: "export", // fully static ./out for GitHub Pages
  images: { unoptimized: true },
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
