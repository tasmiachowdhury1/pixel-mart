
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  redirects: async () => [
    {
      source: "/dashboard/seller/orders",
      destination: "/dashboard/seller/sales",
      permanent: true,
    },
    {
      source: "/dashboard/seller/orders/:path*",
      destination: "/dashboard/seller/sales/:path*",
      permanent: true,
    },
    {
      source: "/dashboard/admin/seller-applications",
      destination: "/dashboard/admin/sellers",
      permanent: true,
    },
    {
      source: "/dashboard/admin/seller-applications/:path*",
      destination: "/dashboard/admin/sellers/:path*",
      permanent: true,
    },
  ],
};

export default nextConfig;
