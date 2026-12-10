/**
 * Public site URL for SEO (Open Graph, sitemap, canonicals).
 * Override with NEXT_PUBLIC_SITE_URL when the production domain is confirmed.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://aflexacademy.gov.et";

export const SITE_NAME = "AFLEX Academy";
export const SITE_TAGLINE =
  "African Leadership Excellence Academy — public leadership, research, and Africa's renaissance.";
