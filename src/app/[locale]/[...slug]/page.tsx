import { redirect } from "next/navigation";
import { activeLocales, getLocale } from "@/lib/i18n";

/**
 * Locale-prefixed routes without a dedicated page used to show empty "translation
 * in preparation" stubs and made language switching feel broken.
 * Redirect to the real unprefixed page; shell language comes from the locale cookie.
 */
const knownSlugs = [
  "gallery",
  "media",
  "catalog",
  "vacancy",
  "contact",
  "procurement",
  "online-learning",
  "library",
  "faq",
  "events",
  "about",
  "programs",
  "news",
  "campus-locator",
] as const;

export function generateStaticParams() {
  return activeLocales.flatMap((locale) =>
    knownSlugs.map((slug) => ({ locale, slug: [slug] }))
  );
}

interface LocalizedSlugProps {
  params: Promise<{ locale: string; slug: string[] }>;
}

export default async function LocalizedPage({ params }: LocalizedSlugProps) {
  const { locale: rawLocale, slug } = await params;
  getLocale(rawLocale); // validate
  const target = `/${slug.join("/")}`;
  redirect(target);
}
