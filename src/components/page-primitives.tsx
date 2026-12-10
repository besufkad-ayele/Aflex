"use client";
import React, { useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { useSiteLocale } from "@/hooks/use-site-locale";
import { t } from "@/lib/i18n-messages";
import { copy, type Locale } from "@/lib/i18n";

export function PageFrame({ active, crumb, title, intro, locale, children }: { active: string; crumb: string; title: string; intro: string; locale?: Locale; children: React.ReactNode }) {
  const resolvedLocale = useSiteLocale(locale ?? "en");
  return (
    <>
      <SiteHeader active={active} locale={resolvedLocale} />
      <main id="main-content" lang={resolvedLocale}>
        <section className="page-header blue-section">
          <div className="container page-header-inner">
            <div className="page-header-copy page-enter">
              <span className="mono breadcrumb">{copy[resolvedLocale].nav[0]} <b>/</b> {crumb.toUpperCase()}</span>
              <h1>{title}</h1>
              <p>{intro}</p>
            </div>
            <div className="page-header-mark page-enter page-enter-delay" aria-hidden="true">
              <BrandLogo variant="full" />
            </div>
          </div>
        </section>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}

export function SectionTitle({ eyebrow, title, copy }: { eyebrow: string; title: React.ReactNode; copy?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

export function EmptyState({ title, copy, href, label }: { title: string; copy: string; href?: string; label?: string }) {
  return <div className="empty-state"><span className="empty-mark">—</span><h3>{title}</h3><p>{copy}</p>{href && label && <Link className="button button-outline" href={href}>{label} <span>↗</span></Link>}</div>;
}

export function DocumentRow({ title, filename, detail }: { title: string; filename: string; detail: string }) {
  return <div className="document-row"><span className="document-icon">PDF</span><div><h3>{title}</h3><span className="mono">{filename} · {detail}</span></div><button type="button" className="icon-button document-download" aria-label={`Download ${title}`}>↓</button></div>;
}

export function InquiryForm({ subject = "General inquiry", defaultProgram = "" }: { subject?: string; defaultProgram?: string }) {
  const locale = useSiteLocale();
  const [submitted, setSubmitted] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(defaultProgram);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <span className="eyebrow">{t(locale, "contact.send")}</span>
      <h2>{t(locale, "contact.continue")}<br /><em>{t(locale, "contact.conversation")}</em></h2>
      
      {submitted ? (
        <div className="form-success-banner">
          <strong>{t(locale, "contact.thanks")}</strong>
          <p style={{ margin: "6px 0 0", fontSize: "13px", opacity: 0.9 }}>
            {t(locale, "contact.received")}
          </p>
        </div>
      ) : null}

      <label htmlFor="name">{t(locale, "contact.fullName")}</label>
      <input id="name" name="name" required placeholder={t(locale, "contact.fullNamePh")} />
      
      <label htmlFor="email">{t(locale, "contact.email")}</label>
      <input id="email" name="email" required type="email" placeholder={t(locale, "contact.emailPh")} />
      
      <label htmlFor="program-select">{t(locale, "contact.programInterest")}</label>
      <select 
        id="program-select" 
        value={selectedProgram} 
        onChange={(e) => setSelectedProgram(e.target.value)}
        style={{ width: "100%", padding: "12px", border: "1px solid var(--line-light)", borderRadius: "4px", background: "var(--white)", color: "var(--black)" }}
      >
        <option value="">{t(locale, "contact.optGeneral")}</option>
        <option value="leadership-development">{t(locale, "contact.optLdt")}</option>
        <option value="project-wild">{t(locale, "contact.optWild")}</option>
        <option value="psle">{t(locale, "contact.optPsle")}</option>
        <option value="research">{t(locale, "contact.optResearch")}</option>
        <option value="campus-visit">{t(locale, "contact.optVisit")}</option>
      </select>

      <label htmlFor="subject">{t(locale, "contact.subject")}</label>
      <input id="subject" name="subject" defaultValue={subject} />
      
      <label htmlFor="message">{t(locale, "contact.message")}</label>
      <textarea id="message" name="message" required rows={5} placeholder={t(locale, "contact.messagePh")} />
      
      <button type="submit" className="button button-primary">
        {t(locale, "contact.sendInquiry")} <span>↗</span>
      </button>
    </form>
  );
}
export { programDetails } from "@/lib/programs-data";
