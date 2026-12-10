"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getLocale, type Locale } from "@/lib/i18n";

const localePath = /^\/(en|am|om|so|ti|sw|ha|yo)(?=\/|$)/;

function readLocaleCookie(): Locale | null {
  if (typeof document === "undefined") return null;
  const saved = document.cookie.match(/(?:^|; )aflex-locale=([^;]+)/)?.[1];
  return saved ? getLocale(saved) : null;
}

/** Active public locale from path (preferred) or cookie. */
export function useSiteLocale(fallback: Locale = "en"): Locale {
  const pathname = usePathname();
  const pathMatch = pathname.match(localePath);
  const pathLocale = pathMatch ? getLocale(pathMatch[1]) : null;
  const [cookieLocale, setCookieLocale] = useState<Locale | null>(null);

  useEffect(() => {
    setCookieLocale(readLocaleCookie());
  }, [pathname]);

  useEffect(() => {
    const locale = pathLocale ?? cookieLocale ?? fallback;
    document.documentElement.lang = locale;
  }, [pathLocale, cookieLocale, fallback]);

  return pathLocale ?? cookieLocale ?? fallback;
}
