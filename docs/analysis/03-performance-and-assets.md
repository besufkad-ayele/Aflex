# 03 — Performance & Asset Analysis

## 1. Purpose

Quantified review of what makes the AFLEX site feel slow, plus concrete size and loading recommendations. Measured from the repo on **9 Dec 2026** (source/assets; not a Lighthouse lab run — run Lighthouse after fixes for verification).

---

## 2. Size inventory

### 2.1 Top-level

| Path | Size | Meaning |
|------|------|---------|
| `public/` | **~17 MB** | All static assets shipped to CDN/users |
| `public/videos/` | **~13 MB** | Dominant cost |
| `public/partners/` | **~1.2 MB** | Partner logos (one PNG is 728 KB) |
| `public/images/` | **~1.0 MB** | News/logo imagery |
| `public/about/` | **~988 KB** | Leadership photos |
| `src/` | **~4 MB** | Application source |
| `src/app/globals.css` | **~379 KB** (~16,666 lines) | Extremely large single stylesheet |
| `src/components/site-shell.tsx` | **~47 KB** source | Global chrome |
| `node_modules/` | ~736 MB | Install size (not shipped whole) |
| `.next/` | ~713 MB | Build cache/output (local) |

### 2.2 Video files (critical)

| File | ~Size | Used on |
|------|-------|---------|
| `logo animation.mp4` | 2.8 MB | Check usage; may be unused on public home |
| `generate_another_video_use_all.mp4` | 2.7 MB | Home campus + about slideshow |
| `home_hero_video.mp4` | 2.6 MB | Home hero (+ duplicated in campus strip) |
| `continue_to_the_second_set.mp4` | 2.6 MB | Campus / about |
| `Use_the_provided_room_view_pho (1).mp4` | 2.6 MB | Campus / about |

**Problem explained:** Home can mount the hero video **and** repeat several of the same sources in a strip of six `<video autoplay>` elements. A mid-range phone may try to decode multiple H.264 streams while downloading ~10+ MB before the fold feels “done”.

### 2.3 Heavy images (should compress)

| Asset | ~Size | Issue |
|-------|-------|-------|
| `partners/ethiopian airlines.png` | 728 KB | Logo-sized display does not need this |
| `images/news2.png` | 580 KB | Prefer WebP/AVIF ~80–120 KB |
| Leadership PNGs in `public/about/` | 150–264 KB each | Compress; consistent JPG/WebP |
| `images/aflex-logo.png` | 180 KB | Used as favicon/nav ~32px — provide 32/64/180 variants |
| `Mohammedrafie.jpg` | 164 KB | Verify if referenced; remove if orphan |

### 2.4 Heaviest source modules (maintainability + parse cost)

| File | ~Bytes | Note |
|------|--------|------|
| `globals.css` | 378,722 | #1 problem after videos |
| `site-shell.tsx` | 47,151 | Split islands |
| `i18n.ts` | 31,343 | OK as data; consider per-locale split later |
| `campus-locator/page.tsx` | 29,802 | Code-split |
| `library-page-client.tsx` | 27,380 | Client-heavy |
| Vacancy clients | 23–26 KB | Acceptable if lists SSR |
| `page-client.tsx` (home) | 22,808 | Should be mostly server |
| Admin gallery/faq/news/new | 15–22 KB | TipTap on news/new |

---

## 3. Runtime performance smells

### 3.1 Render-blocking fonts

`globals.css` line 1:

```css
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:...&family=Sora:...&family=Noto+Sans+Ethiopic:...');
```

**Why bad:** CSS `@import` of Google Fonts blocks first paint; no self-hosting; extra DNS/TLS; harder caching control.

**Fix:** Use `next/font` (or self-hosted `@font-face`) for Sora, Cormorant Garamond, IBM Plex Mono, Noto Sans Ethiopic. Subset Ethiopic if possible for AM routes only.

### 3.2 CSS bulk (~379 KB)

**Why bad:** Even with minification, a 16k-line global sheet suggests duplicated rules (header/button blocks appear repeated in the source head) and page-specific CSS living globally.

**Fix:**

1. Deduplicate repeated selectors.  
2. Move page-specific rules next to routes (CSS modules or Tailwind utilities already in use).  
3. Purge dead classes from early design iterations.  
4. Measure transferred CSS after `next build` (not only source size).

### 3.3 Client site shell on every page

`PageFrame` / `SiteHeader` / `SiteFooter` are client components.

**Why bad:** Increases JS parse/hydrate on marketing pages that could be static HTML + tiny islands.

**Fix:** Server shell; client only for search, language, mobile nav, modals.

### 3.4 Too many `'use client'` presentational sections

About hero/story/values and several research sections are client for minor animation.

**Why bad:** Forces JS for content that could be CSS animation in RSC.

**Fix:** Prefer CSS `@keyframes` + `prefers-reduced-motion` in server components.

### 3.5 Image pipeline gaps

- Many components correctly use `next/image`, but **news article detail still uses `<img>`**.  
- `next.config.ts` `remotePatterns` only allow `images.unsplash.com` and `api.qrserver.com`.  
- **Supabase Storage host is not listed** — CMS hero images may fail or bypass optimization when switched to `next/image`.

**Fix:** Add Supabase project hostname to `remotePatterns`; replace remaining `<img>`; generate responsive sizes; prefer WebP.

### 3.6 Third-party waterfall

| Third party | Where | Cost |
|-------------|-------|------|
| Google Fonts | globals | Render-blocking |
| Unsplash | Home cards | Extra origin |
| Google Maps iframe | Contact | Heavy; lazy |
| `api.qrserver.com` | Floating QR | Extra origin; privacy |
| YouTube/TikTok/Facebook iframes | Media | Load on tab only |
| Gemini | FAQ agent | Server; rate-limit |

### 3.7 No streaming loading UI

Zero `loading.tsx` files. Users see blank or late paint while Supabase resolves on CMS pages.

**Fix:** See [05-ux-states.md](05-ux-states.md).

### 3.8 No explicit ISR on public pages

No `export const revalidate = N`. On-demand revalidation exists via admin actions / `/api/revalidate`, but pages that `await createClient()` tend to behave dynamically at request time.

**Why it matters:** Every visitor can trigger Supabase work → higher TTFB vs a cached HTML page for 60–300s.

**Fix:** See [04-static-vs-dynamic.md](04-static-vs-dynamic.md).

---

## 4. Speed recommendations (ordered by impact)

### P0 — do first (largest user-visible wins)

1. **Video strategy**
   - Poster image for hero (LCP element should be image, not video).
   - Load hero MP4 with `preload="none"` after `requestIdleCallback` or “Play” / first interaction on mobile.
   - Campus strip: **one** `<video>` element; swap `src` on slide change; never six concurrent autoplays.
   - Re-encode to 720p H.264 + provide WebM; target **≤800 KB–1.5 MB** per clip for web.
   - Rename files to stable slugs (`campus-01.mp4`) — spaces/encoding in filenames cause bugs.

2. **Compress images**
   - Partner logos ≤40 KB each (SVG/WebP).
   - News/about photos WebP with sensible max width (1600px).
   - Logo variants for favicon vs header.

3. **Fonts via `next/font`**
   - Remove Google `@import`.

4. **Add route `loading.tsx` shimmer** for news, media, vacancy, programs, procurement, faq, admin lists.

### P1 — architecture speed

5. Split `site-shell` into RSC + islands.  
6. Deduplicate / split `globals.css`.  
7. ISR (`revalidate = 60` or `300`) on CMS list pages + on-demand purge.  
8. Parallelize article/vacancy related fetches.  
9. Lazy-mount FloatingQuickConnect, maps, social iframes, TipTap, Steward chat.  
10. Add Supabase to `images.remotePatterns`.

### P2 — polish

11. `prefers-reduced-motion` disables marquee/autoplay.  
12. Resource hints only where measured useful (`preconnect` to Supabase).  
13. Bundle analyze (`@next/bundle-analyzer`) after shell split.  
14. Delete unused public SVGs and orphan images/videos (`logo animation.mp4` if unused).

---

## 5. Caching & CDN guidance

| Asset type | Cache policy | Notes |
|------------|--------------|-------|
| Hashed Next static (`/_next/static`) | immutable long | Default OK |
| `public/videos/*` | long cache + versioned filenames | Change name when re-encoding |
| `public/images/*` | long cache | Prefer build pipeline WebP |
| HTML (ISR pages) | `s-maxage` via revalidate | Purge on CMS publish |
| Supabase Storage | CDN cache + transformed sizes | Use Image component |

---

## 6. Admin performance (separate budget)

Editors tolerate more JS than public visitors, but:

- List pages should be RSC (like Audit).  
- Dynamically import TipTap.  
- One shared table skeleton.  
- Avoid refetch-everything on tab focus without need.

Public performance work should **not** be blocked by admin TipTap weight — route groups already separate `/admin`.

---

## 7. Suggested measurement checklist (after changes)

Run on Home, News, Media, Vacancy (mobile 4G throttle):

- [ ] LCP ≤ 2.5s (poster image, not video)  
- [ ] CLS ≤ 0.1 (image dimensions reserved)  
- [ ] INP acceptable (shell islands)  
- [ ] Total hero-route transferred media ≤ ~1.5 MB before interaction  
- [ ] No Google Fonts request in Network panel  
- [ ] CMS pages show shimmer ≤100ms after navigation  

---

## 8. File-size policy going forward

| Type | Budget |
|------|--------|
| Hero poster JPG/WebP | ≤ 150 KB |
| Hero video (optional enhance) | ≤ 1.5 MB (720p) |
| Inline section image | ≤ 120 KB |
| Partner logo | ≤ 40 KB |
| Page-specific CSS added to global | Avoid; colocate |
| New `'use client'` on marketing section | Justify with interaction |
