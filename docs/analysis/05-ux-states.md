# 05 — Loading, Shimmer, Error & Empty States

## 1. Purpose

Today the public site and dashboard have **almost no route-level resilience UI**:

| File | Exists? |
|------|---------|
| `src/app/not-found.tsx` | Yes — branded 404 with shell |
| `loading.tsx` (any route) | **No** |
| `error.tsx` (any route) | **No** |
| Shared skeleton/shimmer components | **No** |
| Admin route error boundary | **No** |

That means: CMS round-trips feel like hangs; runtime errors can white-screen; empty CMS data is inconsistent; forms fake success.

This document specifies **what to add**, where, and why.

---

## 2. Design principles for AFLEX states

1. **Match the layout** — shimmer should silhouette the real page (hero bar, cards grid, table rows), not a generic spinner in the corner.  
2. **Institutional, not playful** — use existing azure/gold/mono tokens; sharp `2px` radius; no purple glow.  
3. **One system** — shared components for public + admin variants.  
4. **Distinguish empty vs error vs loading** — three different messages and actions.  
5. **Prefer SSR + streaming** — `loading.tsx` wraps the segment automatically while the server component awaits.  
6. **Don’t lie** — contact/library must not show success unless the backend accepted the payload.

---

## 3. Recommended shared components

Create under `src/components/states/`:

| Component | Role |
|-----------|------|
| `ShimmerBlock` | Animated muted rectangles (`prefers-reduced-motion`: static) |
| `PageHeroSkeleton` | Eyebrow + title + subtitle bars |
| `CardGridSkeleton` | N cards for news/media/programs |
| `TableSkeleton` | Admin list rows |
| `EmptyState` | Already partially exists via page primitives — unify |
| `ErrorState` | Title, explanation, retry, link home/support |
| `InlineAlert` | Rose/gold banners for form errors |

---

## 4. Public site — per-route UX matrix

| Route | Loading (shimmer) | Empty | Error | Notes |
|-------|-------------------|-------|-------|-------|
| Home | Optional below-fold card shimmer | Hide section if no CMS teasers | Error boundary → retry section | Hero should paint from static poster immediately |
| About | None (static) | N/A | Root error | |
| Programs | Hero + list skeleton | “No programmes published” | Retry | |
| Catalog | Same as programs | “No offerings match filters” (client) | Retry data | Filter empty ≠ fetch error |
| News | Hero + tab + card grid | “No articles yet” | Retry | Events tab separate empty |
| News slug | Article skeleton | → `notFound()` | Retry / back to news | |
| Media | Gallery skeleton | “No media published” | Retry | Social tab: “Feed unavailable” |
| Vacancy | Hub skeleton | “No open vacancies” | Retry | **Do not** show stale static jobs if DB empty success |
| Vacancy id | Detail skeleton | `notFound()` | Retry | |
| Procurement | List skeleton | “No open tenders” (already) | Retry | |
| FAQ | Accordion skeleton | Static FAQ fallback OK | Agent: inline error | Steward closed by default |
| Contact | None for address; map skeleton | N/A | Form field + toast errors | Pending button |
| Campus | Map panel skeleton on first paint | N/A | “Map failed to load” | |
| Library | Light skeleton | “No resources” | Retry if API added | |
| Online learning | None | N/A | External open failure message | |
| Scholarship | Static copy | “Status to be confirmed” | N/A | Or remove from nav |
| 404 | N/A | Branded not-found (exists) | N/A | Ensure locale 404 too |
| 500 | N/A | N/A | `error.tsx` with retry | Missing today |

### Files to add (public)

```
src/app/loading.tsx                 → generic academy shimmer (fallback)
src/app/error.tsx                   → branded error + reset()
src/app/news/loading.tsx
src/app/media/loading.tsx
src/app/vacancy/loading.tsx
src/app/programs/loading.tsx
src/app/procurement/loading.tsx
src/app/faq/loading.tsx
src/app/news/[slug]/loading.tsx
src/app/vacancy/[id]/loading.tsx
```

Optional: segment `error.tsx` next to the same folders for finer recovery.

---

## 5. Shimmer specification (public)

**Home / news cards:** 3–6 rectangles, 16:9 media bar + 2 text lines + meta line.  
**Hero:** full-bleed muted block with gradient using `--light-blue` / azure — **not** a spinner.  
**Duration:** CSS infinite pulse opacity 0.55 → 0.85; disable when `prefers-reduced-motion: reduce`.  
**Accessibility:** `aria-busy="true"` on main; `aria-live="polite"` when content arrives (Next handles swap).

---

## 6. Error page specification

### Public `error.tsx`

- Eyebrow: `AFLEX / ERROR`  
- Headline: short, calm (“This page could not be loaded.”)  
- Body: non-technical; no stack traces  
- Actions: **Try again** (`reset()`), **Return home**, optional Contact  
- Still render lightweight header/footer if possible without rethrowing  

### Distinction from 404

| | 404 `not-found` | 500 `error` |
|--|-----------------|-------------|
| Cause | Unknown route / missing slug | Thrown exception / failed data |
| Tone | “Elsewhere” (already written) | “Could not be loaded” |
| Action | Home / News | Retry + Home |

### API errors (FAQ agent)

- Keep page visible.  
- Bubble: “Sululta Steward is unavailable. Try FAQs above.”  
- Do not clear the FAQ accordion on agent failure.

---

## 7. Empty states — copy guidance

| Surface | Suggested direction |
|---------|---------------------|
| News | “No academy articles are published yet.” |
| Events | “No upcoming events. Check back soon.” |
| Vacancies | “There are no open vacancies at this time.” |
| Tenders | “There are no open procurement notices.” |
| Media | “Media will appear here when published.” |
| Programs | “Programmes will be listed when published.” |
| Search | “No results for ‘…’.” + clear query |
| Admin lists | “None yet” + primary **Create** CTA |

Avoid blame (“error fetching”) in empty states — that belongs in error states.

---

## 8. Form & mutation waiting

| Flow | Pending | Success | Failure |
|------|---------|---------|---------|
| Contact inquiry | Disable submit, label “Sending…” | Real confirmation only after API OK | Inline alert + keep field values |
| Library request (if fake) | Remove fake success | Wire or say “mailto” | — |
| FAQ agent | Typing dots | Stream/append message | Inline retry |
| Admin create/toggle | Button spinner | Toast or inline “Saved” + list refresh | Rose banner; no `alert()` |

---

## 9. Admin dashboard UX states

### Add

```
src/app/(admin)/loading.tsx       → table/dashboard skeleton (dark theme)
src/app/(admin)/error.tsx         → admin error + reset
src/app/(admin)/admin/login/loading.tsx (optional)
```

### Per-module

| Module | Loading | Empty | Error |
|--------|---------|-------|-------|
| Overview | Stat card skeletons | Zeros OK | Banner if counts fail |
| News / vacancies / procurement / events / faq / banners | TableSkeleton | CTA to create | Banner + retry fetch |
| Programs | List skeleton | Seed hint | Banner |
| Media | Grid skeleton | Upload CTA (exists) | Banner (keep) |
| Gallery → Media Hub | Same | — | **Stop swallowing errors** |
| Audit | SSR — instant or segment loading | Good empty (exists) | Exists |
| Campus/Research | N/A if removed | — | — |

Replace raw `alert()` with `InlineAlert` / toast region.

---

## 10. Video & media waiting (special case)

Videos are not route loaders — they need **player-level** waiting:

1. Show poster immediately (counts toward LCP).  
2. On play / idle load: progress or subtle fade.  
3. On error: poster + “Video unavailable”.  
4. Never leave a black `<video>` box with no poster.

Social embeds: mount iframe only when tab visible; until then show thumbnail shimmer.

---

## 11. Implementation order

1. Shared `ShimmerBlock` + `ErrorState`  
2. Root `error.tsx` + root `loading.tsx`  
3. CMS route segment `loading.tsx` files (news, vacancy, media, programs, procurement, faq)  
4. Admin `(admin)/loading.tsx` + stop silent gallery failures  
5. Fix contact/admin mutation pending/success honesty  
6. Steward default closed + typing state  
7. Video posters  

---

## 12. Acceptance checks

- [ ] Throttle to Slow 3G: navigating to `/news` shows shimmer, not blank.  
- [ ] Force FAQ agent failure: page remains usable.  
- [ ] Publish zero vacancies with healthy DB: empty message, **not** old static jobs.  
- [ ] Unknown `/news/not-a-real-slug`: 404 page.  
- [ ] Throw in a server page: `error.tsx` with Try again.  
- [ ] `prefers-reduced-motion`: shimmer does not pulse.  
