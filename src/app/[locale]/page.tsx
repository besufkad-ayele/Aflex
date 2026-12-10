import { activeLocales, copy, getLocale } from "@/lib/i18n";
import LocalizedHomeClient from "./page-client";

export function generateStaticParams() {
  return activeLocales.map((locale) => ({ locale }));
}

interface LocalizedHomeProps {
  params: Promise<{ locale: string }>;
}

export default async function LocalizedHome({ params }: LocalizedHomeProps) {
  const { locale: rawLocale } = await params;
  const locale = getLocale(rawLocale);
  const text = copy[locale].home;
  
  return <LocalizedHomeClient locale={locale} text={text} />;
}
