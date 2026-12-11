"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

const researchAims = [
  {
    code: "01",
    title: "Refocus Africa’s agenda",
    copy: "Respond to global security shifts and pandemic aftershocks with a clearer continental priority set.",
  },
  {
    code: "02",
    title: "Guide Ethiopia’s leadership",
    copy: "Chart moral and intellectual leadership pathways that serve national and continental objectives.",
  },
  {
    code: "03",
    title: "Connect diaspora philosophy",
    copy: "Link historical Pan-African thought to contemporary stability, security, and prosperity.",
  },
];

const milestones = [
  { label: "Thematic focus", value: "Unity & Statecraft" },
  { label: "Policy horizon", value: "Continental" },
  { label: "Format", value: "Commissioned brief" },
  { label: "Status", value: "Active inquiry" },
];

export function PanAfricanismResearch() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const nodes = root.querySelectorAll(".pan-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="pan-africanism-section" id="pan-africanism" ref={sectionRef}>
      <div className="pan-africanism-banner">
        <Image
          fill
          sizes="100vw"
          priority
          src="/images/pan1.jpg"
          alt="Historical photograph of founding Pan-African leaders, including Emperor Haile Selassie I and Jomo Kenyatta, at an early African unity summit."
          className="pan-africanism-banner-image"
          style={{ objectFit: "cover" }}
        />
        <div className="pan-africanism-banner-shade" />
        <div className="pan-africanism-banner-grain" aria-hidden="true" />

        <div className="container pan-africanism-banner-copy pan-reveal">
          <div className="pan-africanism-kicker">
            <span className="eyebrow">FEATURED RESEARCH PROJECT</span>
            <span className="pan-africanism-status mono">ACTIVE · 2026</span>
          </div>
          <h2>
            Pan-Africanism Now:
            <br />
            <em>Pan-Africanism for a Changing World</em>
          </h2>
          <p className="pan-africanism-commission">
            A research project commissioned by the African Leadership Excellence
            Academy (AFLEX) — studying unity, liberation, and Africa’s agenda in
            a shifting global order.
          </p>
          <div className="pan-africanism-banner-actions">
            <Link className="button button-primary" href="/contact?program=research">
              <span>Request the brief</span>
              <span>↗</span>
            </Link>
            <a className="button button-outline light" href="#pan-africanism-body">
              <span>Read the inquiry</span>
              <span>↓</span>
            </a>
          </div>
        </div>
      </div>

      <div className="pan-africanism-milestones pan-reveal" aria-label="Research snapshot">
        <div className="container pan-africanism-milestones-row">
          {milestones.map((item) => (
            <div key={item.label} className="pan-africanism-milestone">
              <span className="mono">{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="container pan-africanism-body" id="pan-africanism-body">
        <div className="pan-africanism-grid">
          <div className="pan-africanism-narrative pan-reveal">
            <p className="pan-africanism-lead">
              Pan-Africanism evolved as a key intellectual and political movement
              among the global African diaspora in the late 19th and 20th
              centuries. Its objectives included the collective liberation,
              unification, independence, self-reliance, and development of Africa
              and people of African descent.
            </p>
            <p>
              As a philosophy and a political movement, Pan-Africanism has
              galvanized Africans and the greater African diaspora in the fight
              for justice, equality, and freedom. It spurred decolonization in
              Africa and the US civil rights movement in the 1960s. It can be
              seen as the contemporary struggle of Black people for justice and
              equality in Africa and beyond.
            </p>
            <p>
              AFLEX is studying Pan-Africanism and its significance in the
              contemporary struggle for stability, security, and prosperity. The
              analysis provides input on how to refocus and reprioritize
              Africa’s agenda in light of current events—especially deepening
              global security challenges—and shows directions in which Ethiopia
              can deploy its moral and intellectual leadership in the promotion
              of national and continental objectives, with implications for the
              rest of the world.
            </p>
          </div>

          <aside className="pan-africanism-aside pan-reveal">
            <span className="mono pan-africanism-aside-label">INQUIRY AIMS</span>
            <ol className="pan-africanism-aims">
              {researchAims.map((aim) => (
                <li key={aim.code}>
                  <span className="mono pan-africanism-aim-code">{aim.code}</span>
                  <div>
                    <strong>{aim.title}</strong>
                    <p>{aim.copy}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="pan-africanism-aside-meta">
              <span className="mono">THEMATIC AREA</span>
              <strong>Pan-Africanism</strong>
              <span className="mono">COMMISSIONED BY</span>
              <strong>AFLEX Policy &amp; Research</strong>
            </div>

            <Link className="button button-outline light pan-africanism-aside-cta" href="/contact?program=research">
              <span>Request the brief</span>
              <span>↗</span>
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
