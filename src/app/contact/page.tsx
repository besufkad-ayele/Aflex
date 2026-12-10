"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CAMPUS_METADATA } from "@/lib/campus-data";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { useSiteLocale } from "@/hooks/use-site-locale";
import { t } from "@/lib/i18n-messages";
import { copy } from "@/lib/i18n";

function ContactInquiryForm({
  defaultProgram = "",
  subject = "General inquiry",
}: {
  defaultProgram?: string;
  subject?: string;
}) {
  const locale = useSiteLocale();
  const [submitted, setSubmitted] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(defaultProgram);
  const [inquiryType, setInquiryType] = useState(
    defaultProgram ? "program" : "general"
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <form className="inquiry-form contact-inquiry-form" onSubmit={handleSubmit} noValidate={false}>
      <div className="contact-form-header">
        <span className="eyebrow">{t(locale, "contact.send")}</span>
        <h2>
          {t(locale, "contact.continue")}
          <br />
          <em>{t(locale, "contact.conversation")}</em>
        </h2>
        <p className="contact-form-lead">
          {t(locale, "contact.formLead")}
        </p>
      </div>

      {submitted ? (
        <div className="form-success-banner" role="status">
          <span className="form-success-icon" aria-hidden="true">✓</span>
          <div>
            <strong>{t(locale, "contact.thanks")}</strong>
            <p>
              {t(locale, "contact.received")}
            </p>
          </div>
        </div>
      ) : null}

      <fieldset className="contact-form-fieldset" disabled={submitted}>
        <legend className="contact-form-legend">{t(locale, "contact.type")}</legend>
        <div className="contact-type-grid" role="radiogroup" aria-label={t(locale, "contact.type")}>
          {[
            { id: "general", label: t(locale, "contact.general"), hint: t(locale, "contact.generalHint") },
            { id: "program", label: t(locale, "contact.programs"), hint: t(locale, "contact.programsHint") },
            { id: "partnership", label: t(locale, "contact.partnership"), hint: t(locale, "contact.partnershipHint") },
            { id: "visit", label: t(locale, "contact.visit"), hint: t(locale, "contact.visitHint") },
          ].map((type) => (
            <label
              key={type.id}
              className={`contact-type-card ${inquiryType === type.id ? "is-active" : ""}`}
            >
              <input
                type="radio"
                name="inquiryType"
                value={type.id}
                checked={inquiryType === type.id}
                onChange={() => setInquiryType(type.id)}
              />
              <strong>{type.label}</strong>
              <span>{type.hint}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="contact-form-grid">
        <div className="contact-field">
          <label htmlFor="name">{t(locale, "contact.fullName")} <span aria-hidden="true">*</span></label>
          <input id="name" name="name" required placeholder={t(locale, "contact.fullNamePh")} autoComplete="name" disabled={submitted} />
        </div>
        <div className="contact-field">
          <label htmlFor="organization">{t(locale, "contact.organization")}</label>
          <input id="organization" name="organization" placeholder={t(locale, "contact.organizationPh")} autoComplete="organization" disabled={submitted} />
        </div>
        <div className="contact-field">
          <label htmlFor="email">{t(locale, "contact.email")} <span aria-hidden="true">*</span></label>
          <input id="email" name="email" required type="email" placeholder={t(locale, "contact.emailPh")} autoComplete="email" disabled={submitted} />
        </div>
        <div className="contact-field">
          <label htmlFor="phone">{t(locale, "contact.phone")}</label>
          <input id="phone" name="phone" type="tel" placeholder={t(locale, "contact.phonePh")} autoComplete="tel" disabled={submitted} />
        </div>
      </div>

      <div className="contact-field">
        <label htmlFor="program-select">{t(locale, "contact.programInterest")}</label>
        <select
          id="program-select"
          name="program"
          value={selectedProgram}
          onChange={(e) => setSelectedProgram(e.target.value)}
          disabled={submitted}
        >
          <option value="">{t(locale, "contact.optGeneral")}</option>
          <option value="leadership-development">{t(locale, "contact.optLdt")}</option>
          <option value="project-wild">{t(locale, "contact.optWild")}</option>
          <option value="psle">{t(locale, "contact.optPsle")}</option>
          <option value="research">{t(locale, "contact.optResearch")}</option>
          <option value="campus-visit">{t(locale, "contact.optVisit")}</option>
          <option value="partnership">{t(locale, "contact.optPartnership")}</option>
        </select>
      </div>

      <div className="contact-field">
        <label htmlFor="subject">{t(locale, "contact.subject")} <span aria-hidden="true">*</span></label>
        <input id="subject" name="subject" required defaultValue={subject} disabled={submitted} />
      </div>

      <div className="contact-field">
        <label htmlFor="message">{t(locale, "contact.message")} <span aria-hidden="true">*</span></label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder={t(locale, "contact.messagePh")}
          disabled={submitted}
        />
        <span className="contact-field-hint">{t(locale, "contact.messageHint")}</span>
      </div>

      <div className="contact-form-footer">
        <label className="contact-consent">
          <input type="checkbox" name="consent" required disabled={submitted} />
          <span>{t(locale, "contact.consent")}</span>
        </label>
        <button type="submit" className="button button-primary contact-submit" disabled={submitted}>
          {submitted ? t(locale, "contact.inquirySent") : t(locale, "contact.sendInquiry")} <span>↗</span>
        </button>
      </div>
    </form>
  );
}

function ContactFormWrapper() {
  const searchParams = useSearchParams();
  const programParam = searchParams.get("program") || "";
  const subjectParam =
    searchParams.get("subject") ||
    (programParam ? `Inquiry regarding ${programParam}` : "General inquiry");

  return <ContactInquiryForm defaultProgram={programParam} subject={subjectParam} />;
}

export default function Contact() {
  const locale = useSiteLocale();
  const {
    coordinates,
    elevation,
    location,
    googleMapsEmbedUrl,
    googleMapsUrl,
    googleMapsDirectionsUrl,
    phones,
    email,
  } = CAMPUS_METADATA;

  return (
    <>
      <SiteHeader active="Contact" locale={locale} />
      <main id="main-content" lang={locale}>
        <section className="contact-hero page-header blue-section">
          <div className="container contact-hero-grid">
            <div className="contact-hero-copy page-enter">
              <span className="mono breadcrumb">
                {copy[locale].nav[0]} <b>/</b> {t(locale, "contact.eyebrow")}
              </span>
              <h1>{t(locale, "contact.title")}</h1>
              <p>
                {t(locale, "contact.lead")}
              </p>

              <div className="contact-hero-meta">
                <div>
                  <span className="mono">{t(locale, "contact.campusLabel")}</span>
                  <strong>Sululta, Oromia</strong>
                  <small>~25 km north of Addis Ababa</small>
                </div>
                <div>
                  <span className="mono">{t(locale, "contact.coordinatesLabel")}</span>
                  <strong>{coordinates.formatted}</strong>
                  <small>{elevation}</small>
                </div>
              </div>

              <div className="contact-hero-actions">
                <a
                  className="button button-primary"
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t(locale, "contact.getDirections")} <span>↗</span>
                </a>
                <a
                  className="button button-outline light"
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t(locale, "contact.openMaps")} <span>↗</span>
                </a>
              </div>
            </div>

            <div className="contact-hero-map">
              <div className="contact-hero-map-chrome">
                <div className="contact-hero-map-label">
                  <span className="mono">SULULTA CAMPUS</span>
                  <span className="contact-map-live">LIVE MAP</span>
                </div>
                <a
                  className="contact-directions-chip"
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact-directions-pin" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
                    </svg>
                  </span>
                  <span>
                    <strong>{t(locale, "contact.getDirections")}</strong>
                    <small>AFLEX</small>
                  </span>
                </a>
              </div>
              <iframe
                title="AFLEX Academy Sululta Campus location map"
                className="contact-hero-map-embed"
                src={googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="contact-hero-map-footer">
                <span>{location}</span>
                <a href={googleMapsDirectionsUrl} target="_blank" rel="noopener noreferrer">
                  Start navigation →
                </a>
              </div>
            </div>
          </div>
                  </section>

        <section className="section contact-section">
          <div className="container contact-grid">
            <div className="contact-info-col">
              <div className="section-heading">
                <span className="eyebrow">FIND THE ACADEMY</span>
                <h2>
                  Connect with our
                  <br />
                  <em>institutional team.</em>
                </h2>
                <p>
                  We are situated in the quiet highlands of Sululta, Oromia — a highland sanctuary for transformative African leadership.
                </p>
              </div>

              <div className="contact-info-cards">
                <article className="contact-info-card">
                  <span className="mono">SULULTA CAMPUS</span>
                  <p>
                    African Leadership Excellence Academy (AFLEX)
                    <br />
                    Sululta, Oromia Region
                    <br />
                    Federal Democratic Republic of Ethiopia
                  </p>
                </article>

                <article className="contact-info-card">
                  <span className="mono">HOTLINE & ADMISSIONS</span>
                  <ul className="contact-detail-list">
                    <li>
                      <span>Admissions &amp; Programs</span>
                      <a href="tel:+251118722020">+251 11 872 2020</a>
                    </li>
                    <li>
                      <span>Campus Direct</span>
                      <a href={`tel:${phones.campusDirect.replace(/\s/g, "")}`}>{phones.campusDirect}</a>
                    </li>
                    <li>
                      <span>Partnerships</span>
                      <a href="mailto:info@aflexacademy.gov.et">info@aflexacademy.gov.et</a>
                    </li>
                    <li>
                      <span>Facilities</span>
                      <a href={`mailto:${email}`}>{email}</a>
                    </li>
                  </ul>
                </article>

                <article className="contact-info-card">
                  <span className="mono">OFFICE HOURS & PROTOCOL</span>
                  <p>
                    Monday – Friday · 08:30 – 17:30 EAT
                    <br />
                    Official institutional delegations and campus visits require 48 hours prior protocol clearance.
                  </p>
                  <Link className="text-link" href="/campus-locator">
                    <span>Explore campus locator</span>
                    <span>→</span>
                  </Link>
                </article>
              </div>
            </div>

            <Suspense
              fallback={
                <div className="inquiry-form contact-inquiry-form contact-form-loading">
                  Loading inquiry form…
                </div>
              }
            >
              <ContactFormWrapper />
            </Suspense>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
