"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  activeLocales,
  copy,
  getActiveLocale,
  getLocale,
  localeNames,
  localeShortLabel,
  localeSwitchHref,
  type Locale,
} from "@/lib/i18n";
import { t } from "@/lib/i18n-messages";
import { useSiteLocale } from "@/hooks/use-site-locale";
import { search as searchSite } from "@/lib/search";
import { newsArticles } from "@/lib/news-data";
import { BrandLogo } from "@/components/brand-logo";
import { OnlineLearningModal } from "@/components/online-learning-modal";
import { FloatingQuickConnect } from "@/components/floating-quick-connect";
import { openVacancyCount } from "@/lib/vacancies-data";
import { socialChannels } from "@/lib/social-links";

const footerSocialIcons: Record<string, ReactNode> = {
  facebook: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  x: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  telegram: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.121l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.832.942z" />
    </svg>
  ),
  linkedin: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.64 1.64 0 0 0-1.63 1.63c0 .9.73 1.63 1.63 1.63.9 0 1.63-.73 1.63-1.63 0-.9-.73-1.63-1.63-1.63z" />
    </svg>
  ),
  youtube: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  instagram: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  ),
  tiktok: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.3a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.68a8.2 8.2 0 0 0 4.76 1.52V6.74a4.85 4.85 0 0 1-1-.05z" />
    </svg>
  ),
};

// Nav items: [label, href, dropdown-key | null]
const navItems: [string, string, string | null][] = [
  ["Home",          "/",         null],
  ["About AFLEX",   "/about",    "about"],
  ["Programs",      "/programs", "programs"],
  ["News & Events", "/news",     "news"],
  ["Media",         "/media",    null],
  ["Contact",       "/contact",  "contact"],
];

const localeCodes = /^(en|am|om|so|ti|sw|ha|yo)(\/|$)/;

function resolveActiveNav(pathname: string, fallback = "Home"): string {
  const path = pathname.replace(/^\/(en|am|om|so|ti|sw|ha|yo)(?=\/|$)/, "") || "/";
  if (path === "/" || path === "") return "Home";
  if (path.startsWith("/about")) return "About AFLEX";
  if (
    path.startsWith("/programs") ||
    path.startsWith("/catalog") ||
    path.startsWith("/online-learning")
  ) {
    return "Programs";
  }
  if (path.startsWith("/news") || path.startsWith("/events")) return "News & Events";
  if (path.startsWith("/gallery") || path.startsWith("/media")) return "Media";
  if (path.startsWith("/contact")) return "Contact";
  return fallback;
}

function readLocaleCookie(): Locale | null {
  if (typeof document === "undefined") return null;
  const saved = document.cookie.match(/(?:^|; )aflex-locale=([^;]+)/)?.[1];
  return saved ? getLocale(saved) : null;
}

// ─── Dropdown panel sub-components ──────────────────────────────────────────

function NavColHeader({ children }: { children: React.ReactNode }) {
  return <span className="nav-col-header">{children}</span>;
}

function DropdownAbout({ route, locale }: { route: (p: string) => string; locale: Locale }) {
  return (
    <div className="mega-cols mega-cols-4">
      {/* Col 1-2: nav links */}
      <div className="nav-dropdown-col mega-col-span-2">
        <NavColHeader>{t(locale, "mega.navigate")}</NavColHeader>
        <div className="mega-link-grid">
          {(
            [
              [t(locale, "mega.story"), "/about#story"],
              [t(locale, "mega.history"), "/about#history"],
              [t(locale, "mega.visionMission"), "/about#vision"],
              [t(locale, "mega.values"), "/about#values"],
              [t(locale, "mega.pillars"), "/about#pillars"],
              [t(locale, "mega.governance"), "/about#governance"],
              [t(locale, "mega.leadership"), "/about#leadership"],
              [t(locale, "mega.hierarchy"), "/about/leadership"],
              [t(locale, "mega.campusFacilities"), "/about#campus"],
            ] as [string, string][]
          ).map(([label, href]) => (
            <Link key={href} href={route(href)} className="nav-dropdown-link">
              <span className="nav-link-arrow" aria-hidden="true">›</span>
              {label}
            </Link>
          ))}
        </div>
      </div>
      {/* Col 3: spacer / divider */}
      <div className="mega-divider" aria-hidden="true" />
      {/* Col 4: info card */}
      <div className="nav-dropdown-col">
        <NavColHeader>{t(locale, "mega.academy")}</NavColHeader>
        <div className="nav-info-card">
          <span className="nav-info-card-eyebrow mono">{t(locale, "mega.founded")}</span>
          <p className="nav-info-card-title">{t(locale, "mega.established")}</p>
          <p className="nav-info-card-copy">
            {t(locale, "shell.addressLine")}
          </p>
          <Link href={route("/about")} className="nav-info-card-link">
            {t(locale, "mega.mandate")} <span>↗</span>
          </Link>
        </div>
        <div className="nav-info-card" style={{ marginTop: 16 }}>
          <span className="nav-info-card-eyebrow mono">{t(locale, "mega.quickLinks")}</span>
          <Link href={route("/catalog")} className="nav-dropdown-link" style={{ marginTop: 8 }}>
            <span className="nav-link-arrow" aria-hidden="true">›</span>{t(locale, "mega.catalog")}
          </Link>
          <Link href={route("/campus-locator")} className="nav-dropdown-link">
            <span className="nav-link-arrow" aria-hidden="true">›</span>{t(locale, "mega.campusLocator")}
          </Link>
          <Link href={route("/vacancy")} className="nav-dropdown-link">
            <span className="nav-link-arrow" aria-hidden="true">›</span>{t(locale, "mega.careers")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function DropdownPrograms({ route, locale }: { route: (p: string) => string; locale: Locale }) {
  return (
    <div className="mega-cols mega-cols-4">
      {/* Col 1: training programs */}
      <div className="nav-dropdown-col">
        <NavColHeader>{t(locale, "mega.leadershipTraining")}</NavColHeader>
        {(
          [
            { code: "01", label: t(locale, "mega.ldt"), sub: "12 · 24 · 36 WEEKS",  href: "/programs#ldt"  },
            { code: "02", label: t(locale, "mega.wild"), sub: "WOMEN IN LEADERSHIP", href: "/programs#wild" },
            { code: "03", label: t(locale, "mega.psle"), sub: "EXECUTIVE PROGRAM",   href: "/programs#psle" },
          ]
        ).map(({ code, label, sub, href }) => (
          <Link key={href} href={route(href)} className="nav-dropdown-link">
            <span className="nav-link-code">{code}</span>
            <span>
              {label}
              <span className="nav-dropdown-sublabel">{sub}</span>
            </span>
          </Link>
        ))}
        <Link href={route("/catalog")} className="nav-dropdown-textlink">
          {t(locale, "mega.viewCatalog")} <span>↗</span>
        </Link>
      </div>
      {/* Col 2: research */}
      <div className="nav-dropdown-col">
        <NavColHeader>{t(locale, "mega.research")}</NavColHeader>
        {(
          [
            [t(locale, "mega.panAfrican"), "/programs#pan-africanism"],
            [t(locale, "mega.governanceResearch"), "/programs#governance-research"],
            [t(locale, "mega.climate"), "/programs#climate"],
            [t(locale, "mega.trade"), "/programs#trade"],
            [t(locale, "mega.women"), "/programs#women"],
            [t(locale, "mega.digital"), "/programs#digital"],
          ] as [string, string][]
        ).map(([label, href]) => (
          <Link key={href} href={route(href)} className="nav-dropdown-link nav-dropdown-link--sm">
            <span className="nav-link-arrow" aria-hidden="true">›</span>
            {label}
          </Link>
        ))}
        <Link href={route("/programs#research")} className="nav-dropdown-textlink">
          {t(locale, "mega.allResearch")} <span>↗</span>
        </Link>
      </div>
      {/* Col 3: pedagogy / quick facts */}
      <div className="nav-dropdown-col">
        <NavColHeader>{t(locale, "mega.howWeTeach")}</NavColHeader>
        {(
          [
            [t(locale, "mega.classroom"), "/programs#pedagogy"],
            [t(locale, "mega.elearning"), "/online-learning"],
            [t(locale, "mega.immersive"), "/programs#immersive"],
            [t(locale, "mega.forum"), "/programs#pan-africanism"],
            [t(locale, "mega.coaching"), "/programs#coaching"],
          ] as [string, string][]
        ).map(([label, href]) => (
          <Link key={href} href={route(href)} className="nav-dropdown-link nav-dropdown-link--sm">
            <span className="nav-link-arrow" aria-hidden="true">›</span>
            {label}
          </Link>
        ))}
      </div>
      {/* Col 4: CTA card */}
      <div className="nav-dropdown-col">
        <div className="nav-cta-card">
          <span className="nav-col-header" style={{ color: "rgba(255,255,255,.5)", marginBottom: 10 }}>
            {t(locale, "mega.nextIntake")}
          </span>
          <p className="nav-cta-card-title">{t(locale, "mega.applications")}</p>
          <Link href={route("/programs")} className="button button-outline light nav-cta-btn">
            {t(locale, "mega.apply")} <span>↗</span>
          </Link>
          <Link href={route("/contact") + "?subject=admissions"} className="nav-cta-card-sub">
            {t(locale, "mega.questions")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function DropdownNews({ route, locale }: { route: (p: string) => string; locale: Locale }) {
  const featured = newsArticles.find((a) => a.featured) ?? newsArticles[0];
  return (
    <div className="mega-cols mega-cols-4">
      {/* Col 1: browse */}
      <div className="nav-dropdown-col">
        <NavColHeader>{t(locale, "mega.browse")}</NavColHeader>
        {(
          [
            [t(locale, "mega.allNews"), "/news"],
            [t(locale, "mega.academyNews"), "/news?category=ACADEMY"],
            [t(locale, "mega.campusUpdates"), "/news?category=CAMPUS"],
            [t(locale, "mega.insights"), "/news?category=INSIGHT"],
            [t(locale, "mega.press"), "/news?category=PRESS"],
            [t(locale, "mega.upcoming"), "/news?tab=events"],
          ] as [string, string][]
        ).map(([label, href]) => (
          <Link key={href} href={route(href)} className="nav-dropdown-link">
            <span className="nav-link-arrow" aria-hidden="true">›</span>
            {label}
          </Link>
        ))}
      </div>
      {/* Col 2: featured story */}
      <div className="nav-dropdown-col mega-col-span-2">
        <NavColHeader>{t(locale, "mega.latestStory")}</NavColHeader>
        <div className="nav-featured-story nav-featured-story--wide">
          <span className="nav-featured-story-cat mono">{featured.category}</span>
          <p className="nav-featured-story-title nav-featured-story-title--lg">{featured.title}</p>
          <p className="nav-featured-story-excerpt">{featured.excerpt}</p>
          <span className="nav-featured-story-date mono">
            {featured.date} · {featured.readTime}
          </span>
          <Link href={route(`/news/${featured.slug}`)} className="nav-dropdown-textlink" style={{ marginTop: 14 }}>
            {t(locale, "mega.readArticle")} <span>↗</span>
          </Link>
        </div>
      </div>
      {/* Col 4: resources */}
      <div className="nav-dropdown-col">
        <NavColHeader>{t(locale, "mega.mediaResources")}</NavColHeader>
        {(
          [
            [t(locale, "mega.photos"), "/media?tab=photos"],
            [t(locale, "mega.videos"), "/media?tab=videos"],
            [t(locale, "mega.tiktok"), "/media?tab=tiktok"],
            [t(locale, "mega.facebook"), "/media?tab=facebook"],
            [t(locale, "mega.youtube"), "/media?tab=youtube"],
            [t(locale, "mega.pressKit"), "/media#archive"],
            [t(locale, "mega.reports"), "/library?category=reports"],
            [t(locale, "mega.publications"), "/library?category=research"],
          ] as [string, string][]
        ).map(([label, href]) => (
          <Link key={href} href={route(href)} className="nav-dropdown-link nav-dropdown-link--sm">
            <span className="nav-link-arrow" aria-hidden="true">›</span>
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function DropdownContact({ route, locale }: { route: (p: string) => string; locale: Locale }) {
  return (
    <div className="mega-cols mega-cols-4">
      {/* Col 1: inquiry types */}
      <div className="nav-dropdown-col">
        <NavColHeader>{t(locale, "mega.getInTouch")}</NavColHeader>
        {(
          [
            [t(locale, "mega.general"), route("/contact")],
            [t(locale, "mega.partnerships"), route("/contact") + "?subject=partnerships"],
            [t(locale, "mega.admissions"), route("/contact") + "?subject=admissions"],
            [t(locale, "mega.mediaPress"), route("/contact") + "?subject=press"],
            [t(locale, "mega.visit"), route("/contact") + "?subject=campus-visit"],
            [t(locale, "mega.procurement"), route("/procurement")],
            [t(locale, "mega.vacancyApply"), route("/vacancy")],
          ] as [string, string][]
        ).map(([label, href]) => (
          <Link key={href} href={href} className="nav-dropdown-link">
            <span className="nav-link-arrow" aria-hidden="true">›</span>
            {label}
          </Link>
        ))}
      </div>
      {/* Col 2: address / hours */}
      <div className="nav-dropdown-col">
        <NavColHeader>{t(locale, "mega.findUs")}</NavColHeader>
        <div className="nav-info-card">
          <span className="nav-info-card-eyebrow mono">{t(locale, "mega.mainCampus")}</span>
          <p className="nav-info-card-copy" style={{ marginBottom: 10 }}>
            P.O. Box 1000<br />
            Sululta, Oromia<br />
            Federal Democratic Republic of Ethiopia
          </p>
          <span className="nav-info-card-eyebrow mono">{t(locale, "mega.officeHours")}</span>
          <p className="nav-info-card-copy" style={{ marginBottom: 10 }}>
            {t(locale, "mega.hoursWeek")}<br />
            {t(locale, "mega.hoursSat")}
          </p>
          <Link href={route("/campus-locator")} className="nav-info-card-link">
            {t(locale, "mega.viewMap")} <span>↗</span>
          </Link>
        </div>
      </div>
      {/* Col 3: contact details */}
      <div className="nav-dropdown-col">
        <NavColHeader>{t(locale, "mega.contactDetails")}</NavColHeader>
        <div className="nav-contact-detail-list">
          {(
            [
              [t(locale, "mega.contactGeneral"), "info@aflex.gov.et"],
              [t(locale, "mega.contactAdmissions"), "admissions@aflex.gov.et"],
              [t(locale, "mega.contactMedia"), "communications@aflex.gov.et"],
              [t(locale, "mega.contactProcurement"), "procurement@aflex.gov.et"],
            ] as [string, string][]
          ).map(([type, email]) => (
            <div key={email} className="nav-contact-detail-row">
              <span className="nav-contact-detail-type mono">{type}</span>
              <a href={`mailto:${email}`} className="nav-contact-detail-email">{email}</a>
            </div>
          ))}
        </div>
      </div>
      {/* Col 4: quick action CTA */}
      <div className="nav-dropdown-col">
        <NavColHeader>{t(locale, "mega.quickActions")}</NavColHeader>
        <div className="nav-cta-card">
          <p className="nav-cta-card-title">{t(locale, "mega.readyTouch")}</p>
          <Link href={route("/contact")} className="button button-outline light nav-cta-btn">
            {t(locale, "mega.openForm")} <span>↗</span>
          </Link>

          <Link href={route("/contact") + "?subject=admissions"} className="nav-cta-card-sub">
            {t(locale, "mega.apply")} →
          </Link>
          <Link href={route("/procurement")} className="nav-cta-card-sub" style={{ marginTop: 6 }}>
            {t(locale, "mega.procurement")} →
          </Link>
        </div>
      </div>
    </div>
  );
}

// ─── Main SiteHeader ─────────────────────────────────────────────────────────

export function SiteHeader({ active = "Home", locale = "en" }: { active?: string; locale?: Locale }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [lmsOpen, setLmsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [cookieLocale, setCookieLocale] = useState<Locale | null>(null);
  // Desktop hover-dropdown
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  // Mobile accordion
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState<string | null>(null);
  // Utility bar mini-dropdowns
  const [openUtility, setOpenUtility] = useState<string | null>(null);

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const utilityCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pinnedMenu = useRef<string | null>(null);
  const languagePickerRef = useRef<HTMLDetailsElement | null>(null);

  const closeLanguagePicker = () => {
    if (languagePickerRef.current) {
      languagePickerRef.current.open = false;
    }
  };

  const pathname = usePathname();
  const router = useRouter();
  const hasLocalePath = localeCodes.test(pathname.replace(/^\//, ""));
  const pathLocale = hasLocalePath
    ? getLocale(pathname.replace(/^\//, "").split("/")[0])
    : null;
  // Path wins; otherwise cookie (for unprefixed pages); otherwise prop.
  const currentLocale = getActiveLocale(pathLocale ?? cookieLocale ?? locale);
  const localized = hasLocalePath && currentLocale !== "en";
  const localPath = pathname.replace(/^\/(en|am|om|so|ti|sw|ha|yo)/, "") || "/";
  const route = (path: string) => (localized ? `/${currentLocale}${path}` : path);
  const labels = copy[currentLocale].nav;
  const utility = copy[currentLocale].utility;
  const activeNav = resolveActiveNav(pathname, active);

  // Close all dropdowns on route change
  useEffect(() => {
    pinnedMenu.current = null;
    setOpenMenu(null);
    setOpenMobileSubmenu(null);
    setOpenUtility(null);
    setMenuOpen(false);
    closeLanguagePicker();
  }, [pathname]);

  useEffect(() => {
    setMounted(true);
    setCookieLocale(readLocaleCookie());
  }, []);

  // Escape / outside click closes menus + language picker
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        pinnedMenu.current = null;
        setOpenMenu(null);
        setOpenUtility(null);
        setSearchOpen(false);
        setMenuOpen(false);
        closeLanguagePicker();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (!target) return;

      // Language picker closes whenever the click is outside it
      if (!target.closest(".language-picker")) {
        closeLanguagePicker();
      }

      if (target.closest(".site-header") || target.closest(".utility-bar") || target.closest(".nav-backdrop")) {
        return;
      }
      pinnedMenu.current = null;
      setOpenMenu(null);
      setOpenUtility(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const update = () => {
      const y = globalThis.scrollY;
      setScrolled(y > 24);
      if (y > 40) {
        pinnedMenu.current = null;
        setOpenMenu(null);
        setOpenUtility(null);
      }
    };
    update();
    globalThis.addEventListener("scroll", update, { passive: true });
    return () => globalThis.removeEventListener("scroll", update);
  }, [mounted]);

  // Lock body scroll when mobile drawer or search is open
  useEffect(() => {
    const lock = menuOpen || searchOpen;
    document.body.classList.toggle("nav-lock", lock);
    return () => document.body.classList.remove("nav-lock");
  }, [menuOpen, searchOpen]);

  const chooseLocale = async (
    event: React.MouseEvent<HTMLAnchorElement>,
    nextLocale: Locale,
  ) => {
    event.preventDefault();
    closeLanguagePicker();
    const href = localeSwitchHref(nextLocale, pathname);
    await fetch("/api/locale", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ locale: nextLocale }),
    });
    setCookieLocale(nextLocale);
    if (href !== pathname) {
      router.push(href);
    } else {
      // Stay on the same page — only language/chrome changes.
      router.refresh();
    }
  };

  const searchResults = searchQuery.trim()
    ? searchSite(searchQuery, 14)
    : [];

  // Hover helpers — 260ms close delay so cursor can move into the panel
  const openDropdown = (key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    // Hovering another item releases a click-pin
    if (pinnedMenu.current && pinnedMenu.current !== key) {
      pinnedMenu.current = null;
    }
    setOpenMenu(key);
  };
  const scheduleClose = () => {
    if (pinnedMenu.current) return; // click-opened menus stay until outside click / toggle
    closeTimer.current = setTimeout(() => {
      if (pinnedMenu.current) return;
      setOpenMenu(null);
    }, 260);
  };
  const toggleDropdown = (key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu((prev) => {
      if (prev === key) {
        pinnedMenu.current = null;
        return null;
      }
      pinnedMenu.current = key;
      return key;
    });
  };

  // Utility bar hover helpers
  const openUtilityDrop = (key: string) => {
    if (utilityCloseTimer.current) clearTimeout(utilityCloseTimer.current);
    setOpenUtility(key);
  };
  const scheduleUtilityClose = () => {
    utilityCloseTimer.current = setTimeout(() => setOpenUtility(null), 180);
  };

  const toggleMobileSubmenu = (e: React.MouseEvent, key: string) => {
    e.preventDefault();
    e.stopPropagation();
    setOpenMobileSubmenu(openMobileSubmenu === key ? null : key);
  };

  const closeMobileMenu = () => {
    setMenuOpen(false);
    setOpenMobileSubmenu(null);
  };

  const dropdownMap: Record<string, ReactNode> = {
    about:    <DropdownAbout    route={route} locale={currentLocale} />,
    programs: <DropdownPrograms route={route} locale={currentLocale} />,
    news:     <DropdownNews     route={route} locale={currentLocale} />,
    contact:  <DropdownContact  route={route} locale={currentLocale} />,
  };

  const mobileSubItems: Record<string, [string, string][]> = {
    about: [
      [t(currentLocale, "mega.story"), route("/about#story")],
      [t(currentLocale, "mega.history"), route("/about#history")],
      [t(currentLocale, "mega.visionMission"), route("/about#vision")],
      [t(currentLocale, "mega.values"), route("/about#values")],
      [t(currentLocale, "mega.pillars"), route("/about#pillars")],
      [t(currentLocale, "mega.governance"), route("/about#governance")],
      [t(currentLocale, "mega.leadership"), route("/about#leadership")],
      [t(currentLocale, "mega.hierarchy"), route("/about/leadership")],
      [t(currentLocale, "mega.campusFacilities"), route("/about#campus")],
    ],
    programs: [
      [t(currentLocale, "mega.ldt"), route("/programs#ldt")],
      [t(currentLocale, "mega.wild"), route("/programs#wild")],
      [t(currentLocale, "mega.psle"), route("/programs#psle")],
      [t(currentLocale, "mega.catalog"), route("/catalog")],
      [t(currentLocale, "mega.allResearch"), route("/programs#research")],
    ],
    news: [
      [t(currentLocale, "mega.allNews"), route("/news")],
      [t(currentLocale, "mega.academyNews"), route("/news?category=ACADEMY")],
      [t(currentLocale, "mega.campusUpdates"), route("/news?category=CAMPUS")],
      [t(currentLocale, "mega.insights"), route("/news?category=INSIGHT")],
      [t(currentLocale, "mega.upcoming"), route("/news?tab=events")],
    ],
    contact: [
      [t(currentLocale, "mega.general"), route("/contact")],
      [t(currentLocale, "mega.partnerships"), `${route("/contact")}?subject=partnerships`],
      [t(currentLocale, "mega.admissions"), `${route("/contact")}?subject=admissions`],
      [t(currentLocale, "mega.mediaPress"), `${route("/contact")}?subject=press`],
      [t(currentLocale, "mega.procurement"), route("/procurement")],
      [t(currentLocale, "mega.careers"), route("/vacancy")],
    ],
  };

  // Renders a nav item trigger + mobile accordion (mega panel lives in header-level bar)
  const renderDropItem = (
    label: string,
    href: string,
    dropKey: string,
    labelText: string,
    index: number
  ) => {
    const isActive = activeNav === label;
    const isOpen = openMenu === dropKey;
    const itemHref = localized || index < 2 ? route(href) : href;
    return (
      <span
        key={label}
        className={`nav-item-with-drop${isActive ? " active" : ""}${isOpen ? " drop-open" : ""}`}
        onMouseEnter={() => openDropdown(dropKey)}
        onMouseLeave={scheduleClose}
      >
        {/* Desktop trigger */}
        <span className="nav-drop-cluster">
          <Link
            href={itemHref}
            className={`nav-drop-trigger${isActive ? " active" : ""}`}
            aria-haspopup="true"
            aria-expanded={isOpen}
            onClick={closeMobileMenu}
          >
            {labelText}
          </Link>
          <button
            type="button"
            className="nav-caret"
            aria-label={`Toggle ${label} menu`}
            aria-expanded={isOpen}
            onMouseDown={(e) => {
              // mousedown is more reliable than click for keeping the panel open
              e.preventDefault();
              e.stopPropagation();
              toggleDropdown(dropKey);
            }}
          >
            ▾
          </button>
        </span>

        {/* Mobile row: link + caret toggle */}
        <span className="mobile-drop-row">
          <Link
            href={itemHref}
            className={`mobile-drop-label${isActive ? " active" : ""}`}
            onClick={closeMobileMenu}
          >
            {labelText}
          </Link>
          <button
            type="button"
            className={`mobile-caret${openMobileSubmenu === dropKey ? " open" : ""}`}
            aria-label={`Toggle ${label} sub-menu`}
            aria-expanded={openMobileSubmenu === dropKey}
            onClick={(e) => toggleMobileSubmenu(e, dropKey)}
          >
            ▾
          </button>
        </span>

        {/* Mobile accordion */}
        <div
          className={`mobile-submenu${openMobileSubmenu === dropKey ? " is-open" : ""}`}
          aria-hidden={openMobileSubmenu !== dropKey}
        >
          {mobileSubItems[dropKey]?.map(([subLabel, subHref]) => (
            <Link
              key={subHref}
              href={subHref}
              className="mobile-submenu-link"
              tabIndex={openMobileSubmenu === dropKey ? 0 : -1}
              onClick={closeMobileMenu}
            >
              {subLabel}
            </Link>
          ))}
        </div>
      </span>
    );
  };

  return (
    <>
      <a className="skip-link" href="#main-content">{t(currentLocale, "shell.skipToContent")}</a>

      {/* ── Utility bar ──────────────────────────────────────────── */}
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>{t(currentLocale, "shell.federalBanner")}</span>
          <div className="utility-links">
            {utility.map((item, index) => {
              const getHref = () => {
                switch (index) {
                  case 0: return route("/online-learning");
                  case 1: return route("/library");
                  case 2: return route("/faq");
                  case 3: return route("/campus-locator");
                  case 4: return localized ? route("/vacancy") : "/vacancy";
                  default: return `#utility-${index}`;
                }
              };

              const isVacancies = index === 4;
              const utilityDropKey = index === 2 ? "faq" : index === 3 ? "campus" : null;

              if (utilityDropKey) {
                return (
                  <span
                    key={item}
                    className={`utility-drop-trigger${openUtility === utilityDropKey ? " is-open" : ""}`}
                    onMouseEnter={() => openUtilityDrop(utilityDropKey)}
                    onMouseLeave={scheduleUtilityClose}
                  >
                    <a href={getHref()}>
                      {item}
                      <span className="utility-caret" aria-hidden="true"> ▾</span>
                    </a>
                    <div
                      className={`utility-mini-drop${openUtility === utilityDropKey ? " is-open" : ""}`}
                      onMouseEnter={() => openUtilityDrop(utilityDropKey)}
                      onMouseLeave={scheduleUtilityClose}
                      role="region"
                      aria-label={`${item} quick links`}
                    >
                      {utilityDropKey === "faq" && (
                        [
                          [t(currentLocale, "shell.admissionsFaqs"), route("/faq#admissions")],
                          [t(currentLocale, "shell.programsFaqs"), route("/faq#programs")],
                          [t(currentLocale, "shell.campusFaqs"), route("/faq#campus")],
                        ] as [string, string][]
                      ).map(([l, h]) => (
                        <Link key={h} href={h} className="utility-mini-link">{l}</Link>
                      ))}
                      {utilityDropKey === "campus" && (
                        [
                          [t(currentLocale, "shell.sitePlan"), route("/campus-locator#plan")],
                          [t(currentLocale, "shell.buildingDirectory"), route("/campus-locator#directory")],
                          [t(currentLocale, "shell.downloadMap"), route("/campus-locator#downloads")],
                        ] as [string, string][]
                      ).map(([l, h]) => (
                        <Link key={h} href={h} className="utility-mini-link">{l}</Link>
                      ))}
                    </div>
                  </span>
                );
              }

              return (
                <a
                  href={getHref()}
                  key={item}
                  className={isVacancies ? "utility-link-vacancies" : undefined}
                  title={isVacancies ? `${openVacancyCount} open roles` : undefined}
                  onClick={(e) => {
                    if (index === 0 && e.button === 0 && !e.ctrlKey && !e.metaKey) {
                      e.preventDefault();
                      setLmsOpen(true);
                    }
                  }}
                >
                  {index === 0 ? `🎓 ${item}` : item}
                  {isVacancies && openVacancyCount > 0 ? (
                    <span className="utility-job-badge" aria-label={`${openVacancyCount} new jobs posted`}>
                      {openVacancyCount}
                      <span className="utility-job-badge-label">{t(currentLocale, "new")}</span>
                    </span>
                  ) : null}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile drawer backdrop */}
      <button
        type="button"
        className={`nav-backdrop${menuOpen ? " is-open" : ""}`}
        aria-label={t(currentLocale, "shell.closeMenu")}
        tabIndex={menuOpen ? 0 : -1}
        onClick={closeMobileMenu}
      />

      {/* ── Main header ──────────────────────────────────────────── */}
      <header className={`site-header${scrolled ? " scrolled" : ""}${openMenu ? " menu-expanded" : ""}${menuOpen ? " drawer-open" : ""}`}>
        <div className="container nav-inner">
          <Link href={route("/")} className="wordmark brand-wordmark" aria-label="AFLEX Academy home">
            <Image
              src="/images/aflex-logo.png"
              alt=""
              width={32}
              height={32}
              className="brand-nav-icon"
              aria-hidden="true"
            />
            <span>
              <strong>AFLEX</strong>
              <small>ACADEMY</small>
            </span>
          </Link>

          <nav id="primary-nav" className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Primary navigation">
            {navItems.map(([label, href, dropKey], index) => {
              if (!dropKey) {
                return (
                  <Link
                    key={label}
                    className={activeNav === label ? "active" : ""}
                    href={localized || index < 2 ? route(href) : href}
                    onClick={closeMobileMenu}
                  >
                    {labels[index]}
                  </Link>
                );
              }
              return renderDropItem(label, href, dropKey, labels[index], index);
            })}

            <div className="mobile-utility-links" aria-label="Services and portals">
              <span className="mobile-utility-label">Services &amp; portals</span>
              {(
                [
                  [utility[0], route("/online-learning"), "lms"],
                  [utility[1], route("/library"), "library"],
                  [utility[2], route("/faq"), "faq"],
                  [utility[3], route("/campus-locator"), "campus"],
                  [utility[4], localized ? route("/vacancy") : "/vacancy", "vacancy"],
                ] as [string, string, string][]
              ).map(([label, href, key]) => (
                <a
                  key={key}
                  href={href}
                  className={`mobile-utility-link${key === "vacancy" ? " utility-link-vacancies" : ""}`}
                  onClick={(e) => {
                    if (key === "lms" && e.button === 0 && !e.ctrlKey && !e.metaKey) {
                      e.preventDefault();
                      closeMobileMenu();
                      setLmsOpen(true);
                      return;
                    }
                    closeMobileMenu();
                  }}
                >
                  <span>{key === "lms" ? `🎓 ${label}` : label}</span>
                  {key === "vacancy" && openVacancyCount > 0 ? (
                    <span className="utility-job-badge" aria-label={`${openVacancyCount} new jobs posted`}>
                      {openVacancyCount}
                      <span className="utility-job-badge-label">{t(currentLocale, "new")}</span>
                    </span>
                  ) : (
                    <span aria-hidden="true">↗</span>
                  )}
                </a>
              ))}
            </div>

            <div className="mobile-language">
              {activeLocales.map((code) => (
                <Link
                  key={code}
                  href={localeSwitchHref(code, pathname)}
                  onClick={(event) => chooseLocale(event, code)}
                  className={currentLocale === code ? "language active" : "language"}
                  lang={code}
                >
                  {localeShortLabel(code)}
                </Link>
              ))}
            </div>
          </nav>

          <div className="nav-actions">
            <details ref={languagePickerRef} className="language-picker desktop-language">
              <summary className="language active">
                {localeShortLabel(currentLocale)}
              </summary>
              <div>
                {activeLocales.map((code) => (
                  <Link
                    key={code}
                    href={localeSwitchHref(code, pathname)}
                    onClick={(event) => chooseLocale(event, code)}
                    lang={code}
                  >
                    {localeNames[code]}
                  </Link>
                ))}
              </div>
            </details>
            <button
              className="icon-button"
              type="button"
              aria-label={t(currentLocale, "search")}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setSearchOpen(true);
                setMenuOpen(false);
                setOpenMenu(null);
              }}
            >
              ⌕
            </button>
            <Link
              className="button button-primary nav-apply"
              href={localized ? route("/programs") : "/programs"}
            >
              Apply / Enroll <span>↗</span>
            </Link>
            <button
              className={`menu-button${menuOpen ? " is-open" : ""}`}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="primary-nav"
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen((open) => !open);
              }}
            >
              <span /><span /><span /><b>{menuOpen ? "Close" : "Menu"}</b>
            </button>
          </div>
        </div>

        {/* ── Full-width mega-menu bar — lives inside <header> so it spans 100% ── */}
        {(["about", "programs", "news", "contact"] as const).map((key) => (
          <div
            key={key}
            className={`mega-menu-bar${openMenu === key ? " is-open" : ""}`}
            role="region"
            aria-label={`${key} submenu`}
            aria-hidden={openMenu !== key}
            onMouseEnter={() => openDropdown(key)}
            onMouseLeave={scheduleClose}
          >
            <div className="container mega-menu-inner">
              {dropdownMap[key]}
            </div>
          </div>
        ))}
      </header>

      {/* ── Search overlay ────────────────────────────────────────── */}
      {searchOpen && (
        <div
          className="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={t(currentLocale, "search")}
          onClick={() => {
            setSearchOpen(false);
            setSearchQuery("");
          }}
        >
          <button
            className="search-close"
            type="button"
            aria-label="Close search"
            onClick={(e) => {
              e.stopPropagation();
              setSearchOpen(false);
              setSearchQuery("");
            }}
          >
            ×
          </button>
          <div
            className="search-box"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setSearchOpen(false);
                setSearchQuery("");
              }
            }}
          >
            <span className="eyebrow">{t(currentLocale, "search")}</span>
            <input
              autoFocus
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t(currentLocale, "searchPlaceholder")}
              aria-controls="search-results"
            />
            <p>
              {searchQuery
                ? t(currentLocale, "shell.searchResults").replace("{n}", String(searchResults.length))
                : t(currentLocale, "searchPlaceholder")}
            </p>
            {searchQuery && (
              <div className="search-results" id="search-results" aria-live="polite">
                {searchResults.length ? (
                  searchResults.map((result) => (
                    <Link
                      className="search-result"
                      href={localized ? `/${currentLocale}${result.href}` : result.href}
                      key={`${result.type}-${result.href}-${result.title}`}
                      onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                    >
                      <span className="mono">
                        {result.type}
                        {typeof result.relevance === "number" ? ` · ${Math.round(result.relevance * 100)}%` : ""}
                      </span>
                      <strong>{result.title}</strong>
                      <small>{result.description}</small>
                      <span className="search-arrow">↗</span>
                    </Link>
                  ))
                ) : (
                  <p className="search-empty">
                    {t(currentLocale, "searchNoResults")}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Online Learning & Student LMS Modal */}
      <OnlineLearningModal isOpen={lmsOpen} onClose={() => setLmsOpen(false)} />
    </>
  );
}

export function SiteFooter() {
  const locale = useSiteLocale();
  const nav = copy[locale].nav;
  const href = (path: string) => localeSwitchHref(locale, path);
  return (
    <>
      <footer className="site-footer" id="contact" lang={locale}>
        <div className="container footer-grid">
          <div className="footer-intro">
            <div className="wordmark brand-wordmark">
              <BrandLogo variant="full" />
            </div>
            <p>
              {t(locale, "footer.blurb")}
            </p>
            <p className="mono">
              SULULTA, OROMIA
              <br />
              {t(locale, "shell.federalBanner")}
            </p>
          </div>
          <div>
            <span className="footer-label">{t(locale, "footer.explore")}</span>
            <Link href={href("/")}>{nav[0]}</Link>
            <Link href={href("/about")}>{nav[1]}</Link>
            <Link href={href("/programs")}>{nav[2]}</Link>
            <Link href={href("/news")}>{nav[3]}</Link>
            <Link href={href("/media")}>{nav[4]}</Link>
          </div>
          <div>
            <span className="footer-label">{t(locale, "footer.services")}</span>
            <Link href={href("/online-learning")}>{t(locale, "footer.online")}</Link>
            <Link href={href("/library")}>{t(locale, "footer.library")}</Link>
            <Link href={href("/vacancy")}>{t(locale, "footer.careers")}</Link>
            <Link href={href("/catalog")}>{t(locale, "footer.catalog")}</Link>
            <Link href={href("/procurement")}>{t(locale, "footer.procurement")}</Link>
            <Link href={href("/campus-locator")}>{t(locale, "footer.campus")}</Link>
            <Link href={href("/faq")}>{t(locale, "footer.faq")}</Link>
          </div>
          <div className="footer-contact">
            <span className="footer-label">{t(locale, "footer.stay")}</span>
            <h3>{t(locale, "footer.ideas")}</h3>
            <div className="subscribe">
              <input aria-label={t(locale, "footer.email")} placeholder={t(locale, "footer.email")} type="email" />
              <button type="button" aria-label={t(locale, "footer.connect")}>↗</button>
            </div>
            <div className="socials-wrapper">
              <span className="socials-title">{t(locale, "footer.connect")}</span>
              <div className="socials">
                {socialChannels.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`social-icon-btn ${channel.id === "x" ? "x-twitter" : channel.id}`}
                    aria-label={`AFLEX on ${channel.name}`}
                    title={`${channel.name} · ${channel.handle}`}
                  >
                    {footerSocialIcons[channel.id]}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="footer-wordmark-banner" aria-hidden="true">
          <div className="footer-wordmark-lockup">
            <div className="footer-wordmark-letters">
              <span className="footer-wordmark-letter">A</span>
              <span className="footer-wordmark-letter">F</span>
              <span className="footer-wordmark-letter is-accent">L</span>
              <span className="footer-wordmark-letter">E</span>
              <span className="footer-wordmark-letter">X</span>
            </div>
            <div className="footer-wordmark-meanings">
              <span>{t(locale, "footer.excellence")}</span>
              <span>{t(locale, "footer.training")}</span>
              <span>{t(locale, "footer.leadership")}</span>
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>{t(locale, "footer.rights")}</span>
          <span>
            <a href="#privacy">{t(locale, "footer.privacy")}</a>
            <a href="#accessibility">{t(locale, "footer.accessibility")}</a>
          </span>
          <span className="mono">AFLEX / 01</span>
        </div>
      </footer>

      {/* Persistent Floating Connect & QR Gateway on All Pages */}
      <FloatingQuickConnect />
    </>
  );
}

export function Weave({ dark = false }: { dark?: boolean }) {
  return <div className={dark ? "weave weave-dark" : "weave"} aria-hidden="true"><span /></div>;
}
