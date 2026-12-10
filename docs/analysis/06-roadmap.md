# 06 — Prioritized Roadmap

## 1. Purpose

Single ordered plan combining public-site, dashboard, performance, static/dynamic, and UX findings. Each item includes **why** and **done when**.

---

## 2. Phase A — Stop the bleeding (1–2 weeks)

| # | Action | Why | Done when |
|---|--------|-----|-----------|
| A1 | Poster-first hero; kill multi-autoplay campus videos | Biggest mobile speed win | Home transfers ≤~1.5 MB media before interaction; one active video max |
| A2 | Compress partner/news/logo assets; delete unused public SVGs/orphans | Unnecessary weight | Airlines logo ≪728 KB; scaffold SVGs gone |
| A3 | `next/font` replace Google `@import` | Render-blocking fonts | No fonts.googleapis.com in Network |
| A4 | Add public + admin `loading.tsx` / `error.tsx` + basic shimmer | Perceived performance & resilience | Slow 3G shows silhouette, not blank |
| A5 | Wire `getActiveEmergencyBanner` **or** hide Banners admin | Don’t ship lying CMS | Banner appears on site within revalidate window |
| A6 | Wire `getPublishedEvents` to News/home **or** remove Events admin from nav | Same | Event created in admin shows publicly |
| A7 | Hide Scholarship (and Campus/Research admin) from nav | Trust | No empty/stub destinations in primary chrome |

---

## 3. Phase B — Make CMS truthful (2–3 weeks)

| # | Action | Why | Done when |
|---|--------|-----|-----------|
| B1 | Fix news schema drift; persist AM/OM; add edit route | Editors blocked / data loss risk | Round-trip multilingual article works |
| B2 | Home + mega-menu + catalog use CMS news/programs | End dual sources of truth | Editing CMS updates those surfaces after revalidate |
| B3 | Vacancy/tender empty-vs-error fallback rules | Legal/reputation | Healthy empty DB ≠ static old jobs |
| B4 | Align RBAC enum ↔ RLS ↔ route map | Auth bugs | Editor can only do what DB allows |
| B5 | Contact form persistence | Fake success today | Row or email created on submit |
| B6 | Rate-limit / protect `/api/faq-agent`; Steward closed by default | Cost & abuse | Closed on load; limited requests |

---

## 4. Phase C — Architecture & speed (2–4 weeks)

| # | Action | Why | Done when |
|---|--------|-----|-----------|
| C1 | Split `site-shell` into RSC + islands | JS on every page | Marketing pages hydrate far less JS |
| C2 | Deduplicate/split `globals.css` | 379 KB source drag | Measurable CSS transfer drop |
| C3 | `export const revalidate` on CMS public pages + verify webhook | TTFB | Cached HTML between publishes |
| C4 | Merge admin Gallery + Media into Media Hub | Ops clarity | One sidebar module; picker in composers |
| C5 | Admin list pages → RSC pattern (like Audit) | Dashboard speed | Lists paint from server |
| C6 | Dynamic import TipTap | News compose weight | TipTap not in initial admin shell |
| C7 | Supabase host in `images.remotePatterns`; kill raw `<img>` on articles | Image CDN/optimize | Article images via `next/image` |
| C8 | Re-encode videos ≤1.5 MB / 720p; stable filenames | Bandwidth | Old 2.6 MB masters retired from `public/videos` |

---

## 5. Phase D — Product completion (ongoing)

| # | Action | Why | Done when |
|---|--------|-----|-----------|
| D1 | Unify English/locale About (and other dual trees) | Content integrity | Same sections, translated |
| D2 | Finish Amharic for priority routes; gate other locales | Honest i18n | Picker only lists ready locales |
| D3 | Programs create + richer fields | CMS completeness | No SQL seed required for new program |
| D4 | Vacancy/tender edit + document upload | Real HR/procurement ops | Files in Storage buckets |
| D5 | Real staff invite / role admin | Replace simulator theater | `profiles` managed in UI |
| D6 | Campus GIS CMS only if product commits | Avoid another stub | Table + public consumer + admin |
| D7 | Research papers only if product commits | Same | Same |
| D8 | Library real API or permanent brochure labeling | Honesty | No fake submit success |
| D9 | Online learning: remove fake login | Honesty | Deep links only |
| D10 | Bundle analyze + Lighthouse CI budgets | Regression guard | Budgets enforced in CI |

---

## 6. Explicit non-goals (for now)

- Rebuilding the design system from scratch  
- Separate `/events` and `/gallery` microsites  
- Full 8-locale parity before Amharic is solid  
- Shipping Campus/Research admin without databases  
- Making the entire site client-rendered SPA  

---

## 7. Module scorecard (quick reference)

| Module | Public | Admin | Keep? |
|--------|--------|-------|-------|
| Home | Heavy client + static teasers | — | Keep; slim + CMS teasers |
| About | Strong static | — | Keep |
| Programs | CMS hybrid | Edit only | Keep; extend |
| Catalog | Static only | — | Merge data with programs |
| News | CMS | Partial multilingual | Keep; finish |
| Events | Static / redirect | Real DB | Wire or demote admin |
| Media | CMS hub | Split gallery/media | Keep; merge admin |
| Vacancy | CMS | Create/list | Keep; add edit |
| Procurement | CMS | Create/list | Keep; add edit |
| FAQ | CMS + AI | DB + fake AI tester | Keep; fix tester |
| Banners | **Unwired** | Real | Wire or hide |
| Contact | Client brochure | — | Keep; persist form |
| Campus locator | Static map | Stub admin | Keep public; hide admin |
| Library | Static | — | Keep brochure |
| Online learning | Fake login | — | Thin launcher |
| Scholarship | Empty | — | Hide |
| Staff | — | Simulator | Demote |
| Research admin | — | Stub | Remove/flag |
| Audit | — | Real RSC | Keep |

---

## 8. How to use this pack

1. Product/engineering review of Phases A–B (must-agree).  
2. File tickets from Phase A literally (one ticket per row).  
3. After A1–A4, run Lighthouse and attach scores to [03-performance](03-performance-and-assets.md).  
4. Do not start D6/D7 until A/B complete.

Related docs elsewhere in the repo (`docs/cms/*`, page specs) remain design/PRD sources; **this analysis pack overrides them where it marks stubs, unwired CMS, or performance debt.**
