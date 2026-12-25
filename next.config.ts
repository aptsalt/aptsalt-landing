import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/aptsalt-landing",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
