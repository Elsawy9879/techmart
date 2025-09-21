import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "ecommerce.routemisr.com", 
      "example.com", 
      "avatars.githubusercontent.com"
    ],
  },
};

export default nextConfig;
