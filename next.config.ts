import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "api.qrserver.com",
      },
      {
        protocol: "https",
        hostname: "qezexucrwwdxgotpofph.supabase.co",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/videos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/partners/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/about/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:file(Mohammedrafie.jpg|file.svg|globe.svg|next.svg|vercel.svg|window.svg)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/scholarship",
        destination: "/programs",
        permanent: true,
      },
      {
        source: "/scholarship/:path*",
        destination: "/programs",
        permanent: true,
      },
      {
        source: "/:locale(en|am|om|so|ti|sw|ha|yo)/scholarship",
        destination: "/programs",
        permanent: true,
      },
      {
        source: "/:locale(en|am|om|so|ti|sw|ha|yo)/scholarship/:path*",
        destination: "/programs",
        permanent: true,
      },
      // Hidden this launch phase — stubs / not ready for editors
      {
        source: "/admin/staff",
        destination: "/admin",
        permanent: false,
      },
      {
        source: "/admin/campus",
        destination: "/admin",
        permanent: false,
      },
      {
        source: "/admin/research",
        destination: "/admin",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
