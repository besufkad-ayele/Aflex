# 04 — Static vs Dynamic vs Generated vs Wait

## 1. Purpose

Decide, **per surface**, whether content should be:

| Mode | Meaning | When to use |
|------|---------|-------------|
| **Static** | Built once / long-lived HTML from code or build data | Rarely changing institutional copy |
| **ISR / generated + revalidate** | Cached HTML, refreshed on timer or webhook | CMS lists & details that change weekly/daily |
| **Dynamic (request-time)** | Render per request | Auth, personalized, strictly real-time |
| **Client-dynamic** | Browser fetch / interaction | Filters, maps, chat, modals |
| **Wait + shimmer** | Show loading UI while server/stream resolves | Any async route without instant static HTML |

Today the app mostly does **request-time Supabase in Server Components without `revalidate`**, then hydrates large clients — the worst of both worlds for marketing pages (TTFB cost + JS cost) without the benefit of a polished loading state.

---

## 2. Decision principles

1. If editors change it in CMS → **ISR**, not hardcoded home cards.  
2. If it changes yearly (mission, history) → **static** in code or MD/CMS with long TTL.  
3. If it needs the user’s device (map pan, search box, chat) → **client island**.  
4. If the user is logged into admin → **dynamic** (`revalidate = 0` or `force-dynamic`).  
5. If the network might be slow → **never blank**: `loading.tsx` shimmer or Suspense fallback.  
6. Fallbacks: on **transport error**, static catalog OK; on **successful empty**, show empty — do not resurrect stale jobs/news.

---

## 3. Public routes — recommended mode

| Route | Recommended mode | Wait UI? | Explanation |
|-------|------------------|----------|-------------|
| `/` Home | **ISR** (60–120s) + client islands for video/marquee | Soft shimmer on below-fold CMS teasers | Brand must be fast; teasers from CMS |
| `/about`, `/about/leadership` | **Static** or ISR 1 day | No | Institutional; rebuild on deploy or rare revalidate |
| `/programs` | **ISR** 5–10 min + on-demand | Yes | CMS programs |
| `/catalog` | **ISR** same cache as programs | Yes (filters client) | Same data source as programs |
| `/news` | **ISR** 60–120s + on-demand | Yes | High churn |
| `/news/[slug]` | **ISR** on-demand; `generateStaticParams` for known slugs | Yes | Articles; metadata static-ish |
| `/events` | Redirect (static) | No | Compatibility only |
| `/media` | **ISR** 5 min + on-demand | Yes | Media items; social iframes client |
| `/gallery` | Redirect (static) | No | Compatibility |
| `/vacancy` | **ISR** 60s + on-demand | Yes | Careers freshness matters |
| `/vacancy/[id]` | **ISR** on-demand | Yes | |
| `/procurement` | **ISR** 60s + on-demand | Yes | Compliance; empty state OK |
| `/faq` | **ISR** 10 min for list; chat **client-dynamic** | Yes for list | Agent is live |
| `/contact` | **Static** address SSR; form **client**; map lazy | Form pending state | SEO for address |
| `/campus-locator` | **Static data** + **client** map UI | Map skeleton | Data in repo until GIS CMS |
| `/library` | **Static** | Optional | Brochure |
| `/online-learning` | **Static** links | No | External |
| `/scholarship` | Static placeholder **or hidden** | No | Don’t advertise empty |
| `/[locale]/*` finished pages | Same as English counterpart | Same | Share data loaders |
| `/[locale]/[...slug]` stubs | **Static** “coming soon” **noindex** or 404 | No | Avoid soft-404 SEO |

---

## 4. What must stay dynamic (request or client)

| Feature | Mode | Why |
|---------|------|-----|
| Admin session pages | Dynamic | Auth cookies / RLS |
| Audit log | `revalidate = 0` | Freshness |
| FAQ Steward messages | Client → API | LLM latency; show typing state |
| Contact form submit | Client mutation | Waiting for server success/error |
| Locale cookie write | API POST | Side effect |
| Search overlay typing | Client | Instant UX; index can be static |
| Campus map interactions | Client | Pointer/zoom |
| Emergency banner | ISR with short TTL **or** edge read | Must appear quickly after publish — prefer on-demand revalidate of layout/shell |

---

## 5. CMS getters — wiring matrix

| Getter (`public-content.ts`) | Used on public? | Should be |
|------------------------------|-----------------|-----------|
| `getPublishedNews` | Yes (`/news`, slug) | Also home teasers + mega-menu |
| `getNewsBySlug` | Yes | Keep |
| `getPublishedPrograms` | Yes (`/programs`) | Also `/catalog` |
| `getPublishedVacancies` | Yes | Keep; careful empty vs error |
| `getVacancyById` | Yes | Keep |
| `getPublishedTenders` | Yes | Keep |
| `getPublishedFaqs` | Yes | Keep |
| `getPublishedMediaItems` (+ social) | Yes | Keep |
| `getPublishedEvents` | **No** | Wire to News events + home strip |
| `getActiveEmergencyBanner` | **No** | Wire to shell |

Static `lib/*-data.ts` files remain as **fallback catalogs** and local-dev offline content — not as competing sources of truth for home/nav.

---

## 6. Generation strategy (`generateStaticParams`)

**Already present** for locales, news slugs, vacancy ids, locale stubs.

**Recommendations:**

- Generate params from **CMS at build** when possible; still allow on-demand for new slugs (`dynamicParams = true`).  
- Do not prebuild stub locale catch-alls into sitemap.  
- After publish, `revalidatePath` (already in actions) must list the same paths users hit (including locale variants you actually support).

---

## 7. Waiting strategy (when something is “loading”)

| Situation | UI | Not this |
|-----------|-----|----------|
| Navigating to `/news` while RSC resolves | Route `loading.tsx` shimmer matching news layout | Blank white screen |
| Steward waiting on Gemini | In-chat typing indicator | Block whole FAQ page |
| Admin list fetch (until RSC) | Table skeleton | Only “Loading…” text |
| Video buffering | Poster + subtle progress | Six spinners |
| Contact submit | Button pending + disable | Instant fake success |
| Image loading | `next/image` blur placeholder | Layout jump |

Full patterns: [05-ux-states.md](05-ux-states.md).

---

## 8. Target caching snippet (illustrative)

For CMS list pages:

```ts
export const revalidate = 120; // seconds
```

For admin audit:

```ts
export const revalidate = 0;
```

For About:

```ts
export const revalidate = 86400; // or fully static
```

On publish: existing `revalidateCmsContent` / `/api/revalidate` remain the **source of truth for freshness**, so TTL can stay relatively long.

---

## 9. Summary table — “what we should actually use”

| Content class | Use |
|---------------|-----|
| Mission, history, pedagogy narrative | Static |
| Leadership bios (rarely edited) | Static now; optional CMS later |
| News, vacancies, tenders, FAQs, media, programs, events, banners | ISR + on-demand |
| Search index of nav | Static generate; optional CMS merge |
| Maps, filters, modals, chat | Client islands |
| Admin CRUD | Dynamic RSC + client forms |
| Videos | Static files on CDN; **progressive** playback, not SSR |
| Partner logos | Static optimized assets |
