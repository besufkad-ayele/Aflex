import type { Metadata } from "next";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | African Leadership Excellence Academy`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_TAGLINE,
  applicationName: SITE_NAME,
  keywords: [
    "AFLEX",
    "African Leadership Excellence Academy",
    "Sululta",
    "Ethiopia",
    "public leadership",
    "executive training",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  icons: {
    icon: [{ url: "/images/aflex-logo.png", type: "image/png" }],
    apple: [{ url: "/images/aflex-logo.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_ET",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | African Leadership Excellence Academy`,
    description: SITE_TAGLINE,
    images: [
      {
        url: "/images/aflex-logo.png",
        width: 512,
        height: 512,
        alt: "AFLEX Academy emblem",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | African Leadership Excellence Academy`,
    description: SITE_TAGLINE,
    images: ["/images/aflex-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      en: SITE_URL,
      am: `${SITE_URL}/am`,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
