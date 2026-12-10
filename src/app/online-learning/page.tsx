"use client";

import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { lmsPortals } from "@/components/online-learning-modal";
import { useSiteLocale } from "@/hooks/use-site-locale";
import { t } from "@/lib/i18n-messages";
import { copy } from "@/lib/i18n";

export default function OnlineLearningPage() {
  const locale = useSiteLocale();
  return (
    <>
      <SiteHeader active="Programs" locale={locale} />
      <main id="main-content" lang={locale}>
        <section className="page-header blue-section">
          <div className="container">
            <span className="mono breadcrumb">
              {copy[locale].nav[0]} <b>/</b> {t(locale, "online.eyebrow")}
            </span>
            <h1>
              {t(locale, "online.title")}
            </h1>
            <p>
              {t(locale, "online.lead")}
            </p>
          </div>
        </section>

        <section className="section black-section online-learning-portals">
          <div className="container">
            <div className="section-heading" style={{ maxWidth: "800px", marginBottom: "48px" }}>
              <span className="eyebrow" style={{ color: "var(--gold)" }}>
                SELECT YOUR COHORT PORTAL
              </span>
              <h2 style={{ color: "#ffffff" }}>
                Open your learning
                <br />
                <em style={{ color: "var(--gold)" }}>system.</em>
              </h2>
              <p style={{ color: "rgba(255, 255, 255, 0.85)", fontSize: "16px", marginTop: "12px" }}>
                No login form is hosted on the AFLEX public site. Use the portal
                that matches your cohort to continue on the LMS.
              </p>
            </div>

            <div className="lms-cards-grid">
              {lmsPortals.map((portal) => {
                const isWild = portal.id === "wild";
                return (
                  <a
                    key={portal.id}
                    className={`lms-portal-card ${isWild ? "lms-card-wild" : ""}`}
                    href={portal.directLmsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "none", color: "inherit", display: "block" }}
                  >
                    {isWild && (
                      <div className="wild-floral-banner">
                        <div className="wild-floral-watermark">🌹 🌸 🌺</div>
                        <div className="wild-floral-badge-row">
                          <span className="wild-rose-icon">🌹</span>
                          <span className="wild-badge-text">WOMEN LEADERSHIP PORTAL</span>
                          <span className="wild-flower-icon">🌸</span>
                        </div>
                      </div>
                    )}

                    <div className="lms-card-content">
                      <span className={`lms-cohort-badge ${isWild ? "wild-tag" : ""}`}>
                        {portal.badge}
                      </span>
                      <h3 className="lms-card-title">{portal.name}</h3>
                      {isWild && portal.quote && (
                        <div className="wild-motivation-box">
                          <blockquote>{portal.quote}</blockquote>
                          <cite>— {portal.quoteAuthor}</cite>
                        </div>
                      )}
                      <p className="lms-card-desc">{portal.description}</p>
                      <div className="lms-card-features">
                        <span className="mono lms-features-label">PORTAL CAPABILITIES:</span>
                        <ul>
                          {portal.features.map((feat) => (
                            <li key={feat}>
                              <span className="lms-bullet">{isWild ? "🌸" : "✦"}</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="lms-card-action">
                        <span className={`button ${isWild ? "button-wild-portal" : "button-primary"}`}>
                          <span>{isWild ? "Open WILD LMS" : "Open LMS"}</span>
                          <span>↗</span>
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            <p className="mono" style={{ marginTop: "40px", color: "rgba(255,255,255,0.65)" }}>
              Need credentials or LMS support?{" "}
              <Link href="/contact?subject=lms_support" style={{ color: "var(--gold)" }}>
                Contact the Academy ↗
              </Link>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
