import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The old site had separate pages for these; everything now lives on the home page.
  async redirects() {
    return [
      { source: "/projects", destination: "/#work", permanent: true },
      { source: "/projects/:id", destination: "/#work", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
