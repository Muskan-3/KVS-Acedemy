import type { NextConfig } from "next";

const supabaseUrl = process.env.SUPABASE_URL;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 65 looks the same as the default 75 on photos, and the files are smaller.
    qualities: [65],
    minimumCacheTTL: 604800, // 7 days
    // Photos uploaded in the admin panel.
    remotePatterns: supabaseUrl ? [new URL("/storage/v1/object/public/gallery/**", supabaseUrl)] : [],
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

export default nextConfig;
