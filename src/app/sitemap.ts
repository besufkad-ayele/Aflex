import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

const staticPaths = [
  "",
  "/about",
  "/about/leadership",
  "/programs",
  "/catalog",
  "/online-learning",
  "/news",
  "/media",
  "/vacancy",
  "/library",
  "/procurement",
  "/faq",
  "/contact",
  "/campus-locator",
  "/am",
  "/am/about",
  "/am/programs",
  "/am/news",
  "/am/campus-locator",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return staticPaths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: path === "" || path === "/am" ? "weekly" : "monthly",
    priority: path === "" || path === "/am" ? 1 : path.startsWith("/news") ? 0.9 : 0.7,
  }));
}
