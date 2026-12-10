import CampusLocator from "@/app/campus-locator/page";
import { getLocale, activeLocales } from "@/lib/i18n";

export function generateStaticParams() {
  return activeLocales.map((locale) => ({ locale }));
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function LocalizedCampusLocator({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = getLocale(rawLocale);
  return <CampusLocator locale={locale} />;
}
