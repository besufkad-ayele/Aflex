# 01 — Public Website Analysis

## 1. Purpose of this document

This is a route-by-route and module-by-module review of the **public AFLEX Academy website**. Every recommendation includes **why** it matters (speed, SEO, editorial ops, UX, or maintainability).

---

## 2. Architecture snapshot

```
src/app/layout.tsx          → root HTML + globals.css (no fonts via next/font)
src/proxy.ts                → skips Supabase on public routes (good for TTFB)
src/components/site-shell   → SiteHeader + SiteFooter (fully client) on nearly every page
src/lib/cms/public-content  → Supabase published rows → static fallback
src/lib/*-data.ts           → hardcoded catalogs used as fallback / sole source
```

**Pattern in use today:** many list pages are async Server Components that fetch CMS data, then hand props to a large `'use client'` view. The site chrome (`PageFrame` / `SiteHeader` / `SiteFooter`) is client-side, so the **JS cost of the shell is paid on every navigation**.

---

## 3. Full public route map

### 3.1 Canonical English routes

| Route | File | What it does | Data source today | Verdict |
|-------|------|--------------|-------------------|---------|
| `/` | `src/app/page.tsx` → `[locale]/page-client.tsx` | Home: hero video, programs, testimonials, events strip, campus videos | Hardcoded in client + static events | **Keep**, but feed news/programs from CMS |
| `/about` | `src/app/about/page.tsx` | Full institutional story (hero, CEO, history, values, leadership, campus) | Hardcoded + `aflex-history-data`, `leadership-data` | **Keep** as mostly static institutional content |
| `/about/leadership` | `src/app/about/leadership/page.tsx` | Org hierarchy directory | `leadership-data` + `org-hierarchy-data` | **Keep**; CMS later only if org chart changes often |
| `/programs` | `src/app/programs/page.tsx` | Programs + research narrative sections | CMS programs → static fallback | **Keep**; wire list fully to CMS |
| `/catalog` | `src/app/catalog/page.tsx` | Filterable training catalog | Static `programDetails` + extras | **Keep or merge into Programs**; must use same CMS source |
| `/online-learning` | `src/app/online-learning/page.tsx` | LMS portal picker + fake login UI | Hardcoded portal URLs | **Keep as thin launcher**; remove fake login UX or make real SSO |
| `/scholarship` | `src/app/scholarship/page.tsx` | Empty placeholder | None | **Park or remove from nav** until content exists |
| `/news` | `src/app/news/page.tsx` | News + events UI | CMS news; events still static | **Keep**; wire events from CMS |
| `/news/[slug]` | `src/app/news/[slug]/page.tsx` | Article detail | CMS → static | **Keep**; use `next/image`, parallel fetches |
| `/events` | `src/app/events/page.tsx` | Redirect → `/news#events` | — | **Keep redirect only**; do not rebuild a second events site |
| `/media` | `src/app/media/page.tsx` | Media hub (photos/videos/social) | CMS media → `media-hub` / `gallery-data` | **Keep** as single media destination |
| `/gallery` | `src/app/gallery/page.tsx` | Redirect → `/media` | — | **Keep redirect**; stop treating Gallery as a product surface |
| `/vacancy` | `src/app/vacancy/page.tsx` | Careers hub | CMS → static vacancies | **Keep** |
| `/vacancy/[id]` | `src/app/vacancy/[id]/page.tsx` | Vacancy detail | CMS → static | **Keep** |
| `/library` | `src/app/library/page.tsx` | Digital repository UI | `library-data` only | **Keep as static demo** or finish with real catalog API |
| `/procurement` | `src/app/procurement/page.tsx` | Open tenders | Supabase or empty | **Keep**; no static fake tenders (correct) |
| `/faq` | `src/app/faq/page.tsx` | FAQ accordion + Steward AI | CMS FAQs or static + Gemini | **Keep**; protect API; don’t open chat by default |
| `/contact` | `src/app/contact/page.tsx` | Inquiry form, maps, campus meta | Hardcoded campus | **Keep**; SSR contact facts; persist form submissions |
| `/campus-locator` | `src/app/campus-locator/page.tsx` | Interactive campus map | `campus-data` | **Keep** as static-rich client map until GIS CMS exists |

### 3.2 Locale-prefixed routes (`/[locale]/…`)

Locales in `src/lib/i18n.ts`: `en | am | om | so | ti | sw | ha | yo`.

| Route | Reality | Recommendation |
|-------|---------|----------------|
| `/[locale]` | Real home client with partial copy | Keep |
| `/[locale]/about` | **Thinner** than English `/about` | Unify: one About implementation, translated strings |
| `/[locale]/programs` | Near parity | Keep; share one page component |
| `/[locale]/news` | Reuses news client | Keep |
| `/[locale]/campus-locator` | Re-exports English page | Keep |
| `/[locale]/[...slug]` | **Stub** EmptyState for gallery, media, catalog, vacancy, contact, procurement, scholarship, online-learning, library, faq | Either implement real pages or **stop advertising these locales in the picker for unfinished routes** |

**Why this matters:** Dual URL trees + stubs create SEO soft-404s, broken share links, and a false sense of multilingual completion. Footer links are hardcoded English paths and ignore the current locale.

**Also missing:** `/[locale]/news/[slug]` and `/[locale]/vacancy/[id]` (revalidate paths mention them; pages do not exist).

---

## 4. Module necessity (public)

### 4.1 Necessary — keep and improve

| Module | Why it is necessary |
|--------|---------------------|
| Home | Brand entry; must be fast |
| About (+ leadership) | Institutional credibility |
| Programs | Core academic product |
| News (+ article) | Communications; CMS-backed |
| Media hub | Visual proof of campus/activity |
| Vacancy | HR / careers |
| Procurement | Compliance / tenders |
| FAQ + Steward | Reduces support load |
| Contact | Conversion / inquiries |
| Campus locator | Wayfinding for Sululta campus |
| Site shell (header/footer) | Navigation — but must be slimmed |

### 4.2 Necessary but currently incomplete

| Module | Gap | What to do |
|--------|-----|------------|
| Catalog | Does not use `getPublishedPrograms` | Same data as Programs, or fold Catalog into Programs filters |
| Events | CMS getter `getPublishedEvents` exists but UI uses `events-data` | Wire News page events tab to CMS |
| Emergency banners | Admin can create them; public never renders `getActiveEmergencyBanner` | Render in shell or home; or remove admin banners |
| Online learning | Fake login UX | Thin external links only |
| Library | Local-only “success” flows | Real API or clearly label as brochure |
| Contact form | Local `useState` success only | Persist to Supabase / email webhook |
| i18n | Partial copy; stubs; auto-redirect surprises | Finish AM first; gate other locales |

### 4.3 Not necessary as separate product surfaces (now)

| Module | Why remove or demote | What replaces it |
|--------|----------------------|------------------|
| `/gallery` as a brand | Already redirected to `/media` | Keep redirect forever; delete Gallery from specs/nav language |
| `/events` as a site | Redirect only | Anchor on News |
| `/scholarship` in nav | Empty placeholder hurts trust | Hide until content ready |
| Locale stub catch-all as “pages” | Fake completeness | 404 or soft “coming soon” without indexing |
| Duplicate home news cards | Hardcoded vs live CMS news | One source: CMS |
| Mega-menu featured story from static `newsArticles` | Can show stale story | Use latest published news |
| `InquiryForm` in `page-primitives` overlapping Contact | Two form UIs | One inquiry path |
| Default Next SVGs in `public/` (`vercel.svg`, `next.svg`, …) | Scaffold leftovers | Delete |

### 4.4 Widgets — keep with constraints

| Widget | File | Recommendation |
|--------|------|----------------|
| Floating Quick Connect (QR) | `floating-quick-connect.tsx` | Keep, but lazy-mount; self-host QR or generate at build; don’t lock scroll carelessly |
| Online Learning modal | `online-learning-modal.tsx` | Keep as modal **or** page, not both heavy copies |
| FAQ Steward (open by default) | `faq-steward-agent.tsx` | Keep; **start closed**; rate-limit `/api/faq-agent` |
| Partners marquee | `partners-marquee.tsx` | Keep; compress partner PNGs; prefer CSS transform over huge DOM duplication |
| Campus video strip on home | `page-client.tsx` | **Do not** load 6 autoplay videos at once |

---

## 5. Page-by-page detail

### 5.1 Home (`/` and `/[locale]`)

**What works:** Strong brand video hero, institutional sections, events strip, partners.

**Problems (with explanation):**

1. **Hero + campus strip load multiple ~2.6–2.8 MB MP4s**, some duplicated in the DOM (six `<video>` tags). On mobile this destroys LCP and data budgets.  
   → Serve one hero poster image first; load hero video after idle / on interaction; campus strip should be one lazy carousel with a single active video.
2. **Flagship programs / testimonials / news cards are hardcoded** in `page-client.tsx`, while `/programs` and `/news` can come from CMS. Editors will update CMS and home will stay stale.  
   → Home teaser sections must call the same `getPublished*` helpers (server) and pass props.
3. **Entire page is a client component** (~23 KB source alone) including static copy.  
   → Server-render content; client-isolate video player and carousels only.
4. **Unsplash remote images** for cards add third-party dependency and privacy/CDN variance.  
   → Prefer owned assets in Supabase Storage or `public/` optimized WebP.

### 5.2 About

**English About** is rich and mostly correct as **static institutional content** (history, values, pillars do not change weekly).

**Locale About** is a divergent, thinner page. That is a content-integrity bug: visitors in Amharic get a different story shape.

**Recommendations:**

- Treat About as **static / ISR with long TTL**; only leadership photos/bios need occasional CMS.
- One component tree; translate strings.
- Campus slideshow: one video at a time, poster images, no autoplay-all.

### 5.3 Programs & Catalog

- Programs correctly tries Supabase then falls back.
- Catalog ignores CMS → **editorial drift**.
- Research narrative sections (`programs-research-impact`, `pan-africanism-research`, themes) are marketing blocks → **static is fine**.

**Recommendation:** Catalog filters should consume `getPublishedPrograms()`. If Catalog is redundant with Programs UI, merge into one route with a “Catalog view” toggle.

### 5.4 News & Events

- News list/detail: correct hybrid CMS pattern.
- Detail page uses raw `<img>` (misses optimization) and sequential fetches for article + related.
- Events: static only; `getPublishedEvents` unused.
- `/events` redirect is fine.

**Recommendation:** Wire events; `generateMetadata` for articles; `next/image`; `Promise.all` for related content after slug resolve where possible; add article OG images.

### 5.5 Media (ex-Gallery)

Correct single hub. Cost centers: carousel videos + third-party social iframes.

**Recommendation:** Lazy-load social tabs; don’t mount YouTube/TikTok iframes until tab active; poster-first for video items.

### 5.6 Vacancy

Solid CMS pattern. Client hubs are large (~23 KB / ~26 KB) for filtering UI — acceptable if lists stay server-fed.

**Recommendation:** Add loading shimmer on list; ensure closed vacancies don’t pollute static fallback forever (stale job posts are a legal/reputation risk). Prefer empty CMS result over outdated static vacancies when DB is reachable but empty.

### 5.7 Library / Online learning / Scholarship

- Library: brochure UI over static data — OK if labeled honestly.
- Online learning: remove simulated credentials; deep-link to LMS.
- Scholarship: remove from primary nav until copy + eligibility exist.

### 5.8 Procurement / FAQ / Contact / Campus

| Page | Key issue | Fix |
|------|-----------|-----|
| Procurement | Correct empty when no tenders | Add loading + error boundaries |
| FAQ | Steward open by default; Gemini key server-side OK | Closed by default; rate limit; cache FAQ list with ISR |
| Contact | Fully client; maps iframe; form not persisted | SSR address block; lazy map; store inquiries |
| Campus locator | Large client page (~30 KB) + static data | Acceptable; code-split map layers; compress images |

---

## 6. Site shell deep dive

`src/components/site-shell.tsx` (~47 KB, 1125 lines) owns:

- Utility bar (LMS, Library, FAQ, Campus, Vacancies)
- Primary mega-nav
- Search overlay (static `search` index)
- Language picker + cookie via `POST /api/locale`
- Auto-redirect from `/` paths to preferred non-`en` locale on first visit
- Footer + FloatingQuickConnect

**Why this hurts:**

1. Marked client → every page hydrates mega-menu, search, locale logic.
2. Vacancy badge uses **static** open count, not live CMS.
3. Featured mega-menu story uses **static** news.
4. Auto locale redirect can break shared English URLs and confuse crawlers.

**Recommendations:**

- Split into server `SiteHeader` markup + small client islands (search, language, mobile menu, LMS modal).
- Respect `?lang=` or explicit English URL without forced redirect (cookie opt-in only).
- Footer links should be locale-aware.
- Search index can stay static for nav pages; optionally merge CMS titles at build/ISR time.

---

## 7. Data integrity risks

1. **Home ≠ News CMS** — stale marketing cards.  
2. **Catalog ≠ Programs CMS** — course list drift.  
3. **Static vacancy fallback when DB empty** — risk of advertising closed jobs if logic treats “empty” like “error”. Clarify: on successful empty query, show empty state; only fall back on hard failure.  
4. **Emergency banners unpublished on public** — ops think they work; they don’t.  
5. **Events CMS unused** — dual sources of truth.

---

## 8. Accessibility & i18n notes (public)

- Root `<html lang="en">` never updates for locale routes → screen readers / SEO wrong language.
- Google Fonts load Noto Sans Ethiopic (good for Amharic) but via render-blocking `@import`.
- Skip link exists in CSS — verify it remains in DOM on all pages.
- Motion: prefer `prefers-reduced-motion` to disable marquees and autoplay video.

---

## 9. Public-site keep / change / cut summary

### Keep

Home, About, Leadership, Programs, News (+slug), Media, Vacancy (+id), Procurement, FAQ, Contact, Campus Locator, Online Learning (as launcher), Library (as brochure until API), redirects for `/gallery` and `/events`.

### Change

- Shell → RSC + islands  
- Home/Catalog/Events/Banners → real CMS wiring  
- Videos → poster-first, single active playback  
- Locale → one page tree, finish AM, gate others  
- Forms → real persistence  
- Steward → closed by default + API protection  

### Cut / hide

- Scholarship from nav (until content)  
- Scaffold SVGs  
- Duplicate Gallery branding  
- Fake LMS login  
- Hardcoded home news when CMS has data  
- Locale stub routes from sitemaps / index  

---

## 10. Suggested public information architecture (target)

```
Home
About
  └─ Leadership
Programs  (includes Catalog view / filter)
News & Events
  └─ [article]
Media
Careers (Vacancy)
  └─ [id]
Procurement
Campus
Library
FAQ
Contact
Online Learning (external)
── utility only when ready ──
Scholarship
```
