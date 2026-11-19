import type { NextConfig } from "next";
import { createMDX } from "fumadocs-mdx/next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The training manual is a self-contained static page in public/academy/manual.
  async rewrites() {
    return [{ source: "/academy/manual", destination: "/academy/manual/index.html" }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default createMDX()(nextConfig);
