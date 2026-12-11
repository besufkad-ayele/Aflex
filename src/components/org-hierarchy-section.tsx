"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ORG_TIERS,
  getDirectReports,
  getRolesByTier,
  orgHierarchy,
  type OrgRole,
  type OrgTier,
} from "@/lib/org-hierarchy-data";
import { boardMembers, seniorExecutives } from "@/lib/leadership-data";

function levelLabel(level: OrgRole["level"]) {
  switch (level) {
    case "chief":
      return "Chief";
    case "lead":
      return "Lead Executive";
    case "deputy":
      return "Deputy";
    default:
      return "Executive";
  }
}

function initialsFrom(role: OrgRole) {
  const source = role.incumbent || role.titleEn;
  const parts = source
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter((part) => part && !/^(of|the|and|—|-|mrs\.?|mr\.?|dr\.?|h\.?e\.?)$/i.test(part));
  const letters = parts.slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "");
  return letters.join("") || role.unit.slice(0, 2).toUpperCase();
}

function resolvePortrait(role: OrgRole): string | undefined {
  if (role.image) return role.image;
  if (!role.incumbent) return undefined;
  const needle = role.incumbent.toLowerCase();
  const match = [...seniorExecutives, ...boardMembers].find((person) => {
    const name = person.name.toLowerCase();
    return needle.includes(name) || name.includes(needle.split(" ")[0] ?? "");
  });
  return match?.image;
}

function matchesQuery(role: OrgRole, q: string) {
  if (!q) return true;
  const hay = `${role.titleEn} ${role.titleAm} ${role.unit} ${role.summary} ${role.incumbent ?? ""} ${role.responsibilities.join(" ")}`.toLowerCase();
  return hay.includes(q);
}

function useRevealOnScroll<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.classList.add("is-visible");
          observer.unobserve(node);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return ref;
}

function RolePortrait({ role }: { role: OrgRole }) {
  const src = resolvePortrait(role);
  const alt = role.incumbent ? `${role.incumbent} — ${role.titleEn}` : role.titleEn;

  if (src) {
    return (
      <div className="org-role-portrait">
        <Image src={src} alt={alt} fill sizes="(max-width: 720px) 112px, 140px" className="org-role-portrait-img" />
      </div>
    );
  }

  return (
    <div className="org-role-portrait org-role-portrait-fallback" aria-hidden="true">
      <span>{initialsFrom(role)}</span>
    </div>
  );
}

function RoleCard({
  role,
  depth = 0,
  nestChildren,
  query,
  index = 0,
}: {
  role: OrgRole;
  depth?: number;
  nestChildren: boolean;
  query: string;
  index?: number;
}) {
  const revealRef = useRevealOnScroll<HTMLDivElement>();
  const reports = nestChildren
    ? getDirectReports(role.id).filter((child) => {
        if (child.tier !== role.tier) return false;
        if (!query) return true;
        return (
          matchesQuery(child, query) ||
          getDirectReports(child.id).some((c) => matchesQuery(c, query))
        );
      })
    : [];

  return (
    <div
      ref={revealRef}
      className={`org-role-block depth-${Math.min(depth, 2)} org-reveal`}
      style={{ ["--org-delay" as string]: `${Math.min(index, 8) * 70}ms` }}
    >
      <article className={`org-role-card level-${role.level}`} id={`role-${role.id}`}>
        <RolePortrait role={role} />
        <div className="org-role-body">
          <div className="org-role-card-top">
            <span className="mono org-role-order">#{String(role.order).padStart(2, "0")}</span>
            <span className="org-role-level">{levelLabel(role.level)}</span>
          </div>
          <h3 className="org-role-title-en">{role.titleEn}</h3>
          <p className="org-role-title-am" lang="am">
            {role.titleAm}
          </p>
          {role.incumbent ? (
            <p className="org-role-incumbent">
              <strong>{role.incumbent}</strong>
            </p>
          ) : (
            <p className="org-role-incumbent pending">Appointee to be published</p>
          )}
          <p className="org-role-summary">{role.summary}</p>
          <ul className="org-role-responsibilities">
            {role.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="org-role-actions">
            {role.youtubeUrl ? (
              <a href={role.youtubeUrl} target="_blank" rel="noopener noreferrer" className="org-speech-btn">
                Watch speech on YouTube ↗
              </a>
            ) : (
              <span className="org-speech-pending">Speech / YouTube — add when published</span>
            )}
            {role.profileUrl ? (
              <a href={role.profileUrl} target="_blank" rel="noopener noreferrer">
                Official profile ↗
              </a>
            ) : null}
            {role.email ? <a href={`mailto:${role.email}`}>{role.email}</a> : null}
          </div>
        </div>
      </article>

      {reports.length > 0 ? (
        <div className="org-role-children" aria-label={`Reports to ${role.titleEn}`}>
          {reports.map((child, childIndex) => (
            <RoleCard
              key={child.id}
              role={child}
              depth={depth + 1}
              nestChildren={nestChildren}
              query={query}
              index={childIndex}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function TierBlock({
  tier,
  roles,
  query,
  index,
}: {
  tier: (typeof ORG_TIERS)[number];
  roles: OrgRole[];
  query: string;
  index: number;
}) {
  const revealRef = useRevealOnScroll<HTMLDivElement>();

  return (
    <div
      ref={revealRef}
      className="org-tier-block org-reveal"
      id={`tier-${tier.id}`}
      style={{ ["--org-delay" as string]: `${index * 90}ms` }}
    >
      <div className="org-tier-rail" aria-hidden="true" />
      <div className="org-tier-header">
        <span className="org-tier-index mono">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <span className="eyebrow">{tier.labelAm}</span>
          <h2>{tier.label}</h2>
          <p>{tier.blurb}</p>
        </div>
      </div>
      <div className={`org-tier-roles ${tier.id === "apex" ? "is-apex" : ""}`}>
        {roles.map((role, roleIndex) => (
          <RoleCard
            key={role.id}
            role={role}
            nestChildren={!query.trim()}
            query={query.trim().toLowerCase()}
            index={roleIndex}
          />
        ))}
      </div>
    </div>
  );
}

function rootsForTier(tierId: OrgTier, query: string): OrgRole[] {
  const roles = getRolesByTier(tierId);
  const q = query.trim().toLowerCase();

  if (q) {
    return roles.filter((role) => {
      if (!matchesQuery(role, q)) return false;
      const parent = orgHierarchy.find((p) => p.id === role.reportsTo);
      if (parent && parent.tier === tierId && matchesQuery(parent, q)) return false;
      return true;
    });
  }

  return roles.filter((role) => {
    const parent = orgHierarchy.find((p) => p.id === role.reportsTo);
    return !parent || parent.tier !== tierId;
  });
}

export function OrgHierarchySection() {
  const [activeTier, setActiveTier] = useState<OrgTier | "all">("all");
  const [query, setQuery] = useState("");

  const filteredTiers = useMemo(() => {
    return ORG_TIERS.map((tier) => ({
      ...tier,
      roles: rootsForTier(tier.id, query),
    })).filter((tier) => {
      if (activeTier !== "all" && tier.id !== activeTier) return false;
      return tier.roles.length > 0;
    });
  }, [activeTier, query]);

  return (
    <section className="org-hierarchy-section" id="org-chart">
      <div className="org-hierarchy-toolbar">
        <div className="org-hierarchy-filters" role="tablist" aria-label="Filter by directorate">
          <button
            type="button"
            className={`org-filter-btn ${activeTier === "all" ? "is-active" : ""}`}
            onClick={() => setActiveTier("all")}
          >
            All units
          </button>
          {ORG_TIERS.map((tier) => (
            <button
              key={tier.id}
              type="button"
              className={`org-filter-btn ${activeTier === tier.id ? "is-active" : ""}`}
              onClick={() => setActiveTier(tier.id)}
            >
              {tier.label}
            </button>
          ))}
        </div>
        <label className="org-hierarchy-search">
          <span className="sr-only">Search roles</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Amharic or English title…"
          />
        </label>
      </div>

      <p className="org-hierarchy-count mono">
        {orgHierarchy.length} published seats · scroll to reveal each directorate
      </p>

      <div className="org-hierarchy-tiers">
        {filteredTiers.map((tier, index) => (
          <TierBlock
            key={tier.id}
            tier={tier}
            roles={tier.roles}
            query={query}
            index={index}
          />
        ))}
      </div>

      {!filteredTiers.length ? (
        <p className="org-hierarchy-empty">No roles match this filter. Try another unit or clear search.</p>
      ) : null}
    </section>
  );
}
