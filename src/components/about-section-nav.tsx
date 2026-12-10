"use client";

import { useEffect, useRef, useState } from "react";

const sections = [
  { id: "message", label: "Message" },
  { id: "story", label: "Story" },
  { id: "history", label: "History" },
  { id: "vision", label: "Vision" },
  { id: "values", label: "Values" },
  { id: "pillars", label: "Pillars" },
  { id: "governance", label: "Board" },
  { id: "leadership", label: "Leadership" },
  { id: "campus", label: "Campus" },
] as const;

const NAV_OFFSET_PX = 108;

export function AboutSectionNav() {
  const [activeId, setActiveId] = useState<string>("message");
  const [visible, setVisible] = useState(false);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const hero = document.querySelector(".about-hero-section");
    const heroObserver = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.08 }
    );
    if (hero) heroObserver.observe(hero);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const nextId = visibleEntries[0]?.target.id;
        if (nextId) setActiveId(nextId);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.12, 0.35, 0.6] }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    return () => {
      heroObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const activeLink = linkRefs.current[activeId];
    if (!activeLink) return;
    activeLink.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeId]);

  const goToSection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET_PX;
    window.scrollTo({ top, behavior: "smooth" });
    setActiveId(id);
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav
      className={`about-section-nav ${visible ? "is-visible" : ""}`}
      aria-label="About page sections"
    >
      <div className="about-section-nav-shell">
        <span className="about-section-nav-label mono">On this page</span>
        <div className="about-section-nav-inner" role="list">
          {sections.map((section) => (
            <a
              key={section.id}
              role="listitem"
              ref={(node) => {
                linkRefs.current[section.id] = node;
              }}
              href={`#${section.id}`}
              className={`about-section-nav-link ${activeId === section.id ? "is-active" : ""}`}
              aria-current={activeId === section.id ? "location" : undefined}
              onClick={(event) => goToSection(event, section.id)}
            >
              {section.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
