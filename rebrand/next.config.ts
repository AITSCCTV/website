import type { NextConfig } from "next";
const config: NextConfig = {
  output: "export",
  basePath: "/website",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  webpack: (webpackConfig, { dev }) => {
    // Synchronized workspace timestamps produced stale CSS in the production cache.
    if (!dev) webpackConfig.cache = false;
    return webpackConfig;
  },
};
export default config;
