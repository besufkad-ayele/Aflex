"use client";

import Link from "next/link";

export interface LMSPortal {
  id: "executive" | "wild" | "civil-service";
  name: string;
  badge: string;
  theme: "gold" | "rose" | "blue";
  icon: string;
  quote?: string;
  quoteAuthor?: string;
  description: string;
  audience: string;
  features: string[];
  loginUrl: string;
  directLmsUrl: string;
}

export const lmsPortals: LMSPortal[] = [
  {
    id: "executive",
    name: "AFLEX Executive LMS",
    badge: "EXECUTIVE COHORT · ADVANCED LMS",
    theme: "gold",
    icon: "🏛️",
    description:
      "The primary learning management platform for senior ministers, state secretaries, and continental executive fellows.",
    audience: "Cabinet Ministers, Permanent Secretaries & Executive Fellows",
    features: [
      "Crisis simulation & war-room policy scenarios",
      "Confidential Chatham House cohort forums",
      "Executive reading lists & statecraft white papers",
    ],
    loginUrl: "https://lms.aflexacademy.gov.et/login",
    directLmsUrl: "https://lms.aflexacademy.gov.et/login",
  },
  {
    id: "wild",
    name: "Project WILD · Women Leadership Portal",
    badge: "WOMEN IN STATECRAFT · FLOURISHING WISDOM",
    theme: "rose",
    icon: "🌹",
    quote:
      "“Like the desert rose that flourishes through stone, African women in statecraft lead with sovereign grace, unyielding wisdom, and transformative vision.”",
    quoteAuthor: "Project WILD · Women Integrated Leadership Development",
    description:
      "Dedicated learning sanctuary, applied transformation dashboard, and executive coaching hub for Africa's women leaders in governance.",
    audience: "Women Ministers, Judicial Fellows & Statecraft Directors",
    features: [
      "18-month applied institutional project tracker",
      "1-on-1 executive mentorship & coaching schedules",
      "Pan-African women leaders peer exchange network",
    ],
    loginUrl: "https://wild.aflexacademy.gov.et/login",
    directLmsUrl: "https://wild.aflexacademy.gov.et/login",
  },
  {
    id: "civil-service",
    name: "Public Service Digital Academy",
    badge: "PUBLIC SERVICE EXCELLENCE · E-LEARNING",
    theme: "blue",
    icon: "📜",
    description:
      "Digital competency portal and asynchronous certifications for public servants, ministry directors, and regional bureau leaders.",
    audience: "Federal Civil Servants & Regional Department Heads",
    features: [
      "Digital government & anti-corruption credentials",
      "Public procurement & integrity masterclasses",
      "Self-paced civil service transformation modules",
    ],
    loginUrl: "https://elearning.aflexacademy.gov.et/login",
    directLmsUrl: "https://elearning.aflexacademy.gov.et/login",
  },
];

export function OnlineLearningModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div
      className="lms-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lms-modal-title"
    >
      <div className="lms-modal-dialog" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="lms-modal-close-btn"
          onClick={onClose}
          aria-label="Close Online Learning modal"
        >
          ✕
        </button>

        <div className="lms-modal-header">
          <span className="mono eyebrow" style={{ color: "var(--gold)", letterSpacing: "1.5px" }}>
            AFLEX ACADEMY · DIGITAL LEARNING ECOSYSTEM
          </span>
          <h2 id="lms-modal-title">
            Online Learning &amp;
            <br />
            <em>Student LMS Portals.</em>
          </h2>
          <p>
            Select a portal to open the external LMS. Sign-in happens on that
            system — not on this website.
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
                onClick={onClose}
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
                  <p className="lms-card-desc">{portal.description}</p>
                  <div className="lms-card-action">
                    <span className={`button ${isWild ? "button-wild-portal" : "button-primary"}`}>
                      <span>Open LMS</span>
                      <span>↗</span>
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        <div className="lms-modal-footer">
          <span className="mono" style={{ color: "rgba(255, 255, 255, 0.65)", fontSize: "12px" }}>
            Need credentials?{" "}
            <Link
              href="/contact?subject=lms_support"
              onClick={onClose}
              style={{ color: "var(--gold)", textDecoration: "underline" }}
            >
              Contact Digital Learning Support ↗
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}
