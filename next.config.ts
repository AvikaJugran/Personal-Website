import type { NextConfig } from "next";

const isStaticExport =
  process.env.STATIC_EXPORT === "true" ||
  process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  ...(isStaticExport ? { output: "export" } : {}),
  ...(!isStaticExport
    ? {
        async redirects() {
          return [
            {
              source: "/:path*",
              has: [
                {
                  type: "host",
                  value: "avika.dino.icu",
                },
              ],
              destination: "https://avikajugran.dino.icu/:path*",
              permanent: true,
            },
          ];
        },
      }
    : {}),
  trailingSlash: true,
  images: {
    unoptimized: true,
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
