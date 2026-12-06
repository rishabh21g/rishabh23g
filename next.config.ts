import type { NextConfig } from "next";
import { createMDX } from "fumadocs-mdx/next";

const nextConfig: NextConfig = {
  experimental: {
    // Not on Next's default list (lucide-react and react-icons are): resolve named
    // Phosphor imports to their own modules instead of the ~3,000-module barrel.
    optimizePackageImports: ["@phosphor-icons/react"],
  },
};

// Fumadocs MDX: compiles content/writing/*.mdx and generates `.source/` before dev/build.
const withMDX = createMDX();

export default withMDX(nextConfig);
