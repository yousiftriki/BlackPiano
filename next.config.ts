import type { NextConfig } from "next";

// GITHUB_PAGES=true builds a static copy for GitHub Pages, served from /BlackPiano.
// (Ticket checkout needs a server, so it isn't part of that build.)
const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? "/BlackPiano" : "";

const nextConfig: NextConfig = {
  ...(pages && { output: "export", trailingSlash: true, basePath }),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    unoptimized: pages, // static hosting has no image optimizer
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
};

export default nextConfig;
