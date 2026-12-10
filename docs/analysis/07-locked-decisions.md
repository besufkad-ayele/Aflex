# 07 — Locked Decisions (Launch window: ~1 week)

Source: stakeholder answers, 10 Dec 2026. Public polish ships first; CMS work runs in parallel but is not required for public launch.

## Brand
- Align colors to design system rules: gold is accent only (not main); black is not a default page background; approved surface pairings.
- Keep **Cormorant** for big headlines; **Sora** body/UI; **IBM Plex Mono** utility; **Noto Sans Ethiopic** for Amharic.
- Fonts: keep previous Google Fonts loading for now (`next/font` self-host reverted).
- Admin: support dark + light using the same brand tokens.

## IA / public
- **Remove Scholarship** entirely (routes, nav, search, FAQ links, locale stubs).
- **Media** is the hub (gallery + social inside Media); admin can manage those assets.
- **News + Events** stay on the same page.
- **Online Learning**: list of LMS portals → redirect out; **no login form** on this site.
- **Library**: brochure only this phase.
- **Contact**: email to supervisors + dedicated review place with roles (public polish first; wiring follows).

## Languages
- Public languages: **English, Amharic, Afaan Oromoo, Somali, Tigrinya, Kiswahili, Hausa, Yorùbá**.
- Language switch must not break routes — chrome/copy changes; unprefixed pages use the locale cookie.
- Prefixed routes for home/about/programs/news/campus-locator; other pages translate via cookie + message catalog.

## CMS (parallel, not public-blocking)
- Keep improving: News, Events, Banners, Programs, Vacancies, Procurement, FAQ, Media.
- Hide Campus admin + Research admin until backend exists (or remove if unused).
- Remove Staff admin for now.
- Banners: homepage + **page-scoped** banners (e.g. About-only).

## Performance / SEO
- Home video: **poster first**, **one video at a time**.
- Cache videos/assets aggressively for repeat visits.
- Production SEO: `robots` + Open Graph placeholders now; exact production URL confirmed later.
- Approvers: TBD later.

## Build order
1. Public polish (this slice)
2. CMS wiring in parallel (not exposed as “done” until verified)

## Implementation progress (10 Dec 2026)

Done in public-polish slice:
- Design-system blue/gold tokens (font loading left on Google Fonts / previous setup)
- Scholarship removed (redirect → `/programs`; search/FAQ cleaned)
- Language picker offers all 8 public locales; no auto-redirect; stub locale routes redirect to real pages; chrome + page heroes translate site-wide
- Home poster-first hero + one campus video at a time
- Online Learning = external LMS links only (no fake login)
- SEO: `robots.ts`, `sitemap.ts`, Open Graph defaults; `NEXT_PUBLIC_SITE_URL`
- Long-cache headers for videos/images/partners
- Admin nav: staff/campus/research hidden (redirect to `/admin`)

Still next (parallel / follow-up):
- Wire homepage banners + page-scoped banners on public site
- Contact → email supervisors + review inbox
- Admin light/dark theme polish
- CMS truth wiring (home/catalog/events) after public polish stabilizes
