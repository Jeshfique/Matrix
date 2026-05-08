import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  allowedDevOrigins: [
    "preview-chat-fdf3e59b-1dd5-4a86-8791-1132f15d446d.space-z.ai",
  ],
};

export default nextConfig;
