"use client";

import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { useSiteLocale } from "@/hooks/use-site-locale";
import { t } from "@/lib/i18n-messages";

export default function NotFound() {
  const locale = useSiteLocale();
  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main-content" lang={locale}>
        <section className="not-found blue-section">
          <div className="container">
            <span className="eyebrow">{t(locale, "notFound.eyebrow")}</span>
            <h1>
              {t(locale, "notFound.title")}
              <br />
              <em>{t(locale, "notFound.accent")}</em>
            </h1>
            <p>{t(locale, "notFound.copy")}</p>
            <Link className="button button-primary" href="/">
              {t(locale, "notFound.home")} <span>↗</span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
