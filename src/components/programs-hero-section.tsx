"use client";

import Link from "next/link";
import Image from "next/image";
import { copy, type Locale } from "@/lib/i18n";
import { useSiteLocale } from "@/hooks/use-site-locale";
import { t } from "@/lib/i18n-messages";

export function ProgramsHeroSection({ locale }: { locale?: Locale } = {}) {
  const resolved = useSiteLocale(locale ?? "en");
  const text = copy[resolved].programs;
  const home = copy[resolved].nav[0];

  return (
    <section className="programs-hero" aria-label={text.title}>
      <div className="programs-hero-media" aria-hidden="true">
        <Image
          fill
          sizes="100vw"
          priority
          style={{ objectFit: "cover" }}
          src="/images/pan1.jpg"
          alt=""
          className="programs-hero-image"
        />
        <div className="programs-hero-overlay" />
      </div>

      <div className="container programs-hero-content">
        <span className="mono programs-hero-breadcrumb">
          {home} <b>/</b> {text.eyebrow}
        </span>
        <p className="programs-hero-brand">AFLEX</p>
        <h1>{text.title}</h1>
        <p className="programs-hero-lead">{text.lead}</p>
        <div className="button-row">
          <Link className="button button-primary" href="#offer">
            {t(resolved, "programs.exploreTraining")} <span>↗</span>
          </Link>
          <Link className="button button-outline light" href="#pan-africanism">
            {t(resolved, "programs.panResearchCta")} <span>↗</span>
          </Link>
        </div>
      </div>

      <div className="programs-hero-caption mono">
        {t(resolved, "programs.heroCaption")}
      </div>
    </section>
  );
}
