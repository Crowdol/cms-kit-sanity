import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const config = {
  turbopack: {
    root: path.resolve(__dirname, "../.."),
  },
  images: {
    remotePatterns: [
      { hostname: "cdn.sanity.io", protocol: "https" },
      { hostname: "images.unsplash.com", protocol: "https" },
      { hostname: "cdn.jsdelivr.net", protocol: "https", pathname: "/gh/glincker/thesvg@main/public/icons/**" },
    ],
  },
  typescript: {
    // Set this to false if you want production builds to abort if there's type errors
    ignoreBuildErrors: process.env.VERCEL_ENV === "production",
  },
  eslint: {
    /// Set this to false if you want production builds to abort if there's lint errors
    ignoreDuringBuilds: process.env.VERCEL_ENV === "production",
  },
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  experimental: {
    taint: true,
    inlineCss: true,
    reactCompiler: true,
  },
};

export default config;
