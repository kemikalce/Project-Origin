import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  devIndicators: false,
};

export default nextConfig;
