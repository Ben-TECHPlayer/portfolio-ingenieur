import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "\*.svg": { 
        loaders: ["@svgr/webpack"], 
        as: "\*.js", 
      },
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // 2\. Configuration pour Webpack (fallback / build de production)
  webpack(config) { 
    config.module.rules.push({ 
      test: /\.svg$/i, 
      use: ["@svgr/webpack"], 
    }); 
    return config; 
  },
};

export default nextConfig;
