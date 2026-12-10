# 02 — Dashboard (CMS) Analysis

## 1. Purpose

Full analysis of the administrative CMS under `/admin`: every module, what is real vs decorative, auth/RBAC, UX states, performance, and what to keep, merge, finish, or remove — with explanations.

---

## 2. Architecture snapshot

```
src/proxy.ts                     → auth gate for /admin only
src/lib/supabase/middleware.ts   → session + profiles.role
src/lib/cms/rbac.ts              → ROUTE_ROLE_MAP / isStaffRole
src/app/(admin)/layout.tsx       → AdminShell (client)
src/components/admin/*           → sidebar, header, context, TipTap editor
src/lib/cms/actions.ts           → server actions + audit + revalidate
src/lib/cms/revalidate-paths.ts  → path lists for ISR purge
```

**Strength:** Clear separation of public (no middleware cost) vs admin (session required).  
**Weakness:** Almost every admin page is a client component that fetches with the browser Supabase client after hydration → slower first paint, duplicated loading logic, larger JS.

---

## 3. Route inventory

| Route | Purpose | Backend reality | Verdict |
|-------|---------|-----------------|---------|
| `/admin` | Executive overview + ISR button | Live counts for several tables; fake audit strip | **Keep**; remove fake chrome |
| `/admin/login` | Email/password | Real Supabase Auth | **Keep** |
| `/admin/news` | List / filter / toggle status | Real `news_articles` | **Keep** |
| `/admin/news/new` | Multilingual composer | Partial write (EN fields; AM/OM not properly persisted) | **Keep & fix schema** |
| `/admin/events` | Create / list / toggle | Real `events` | **Keep**; wire to public |
| `/admin/banners` | Emergency banners CRUD | Real `emergency_banners` | **Keep**; wire to public shell |
| `/admin/programs` | Edit title/lead/format | Real `programs` (edit only, no create) | **Keep**; add create |
| `/admin/vacancies` | List / toggle | Real `vacancies` | **Keep** |
| `/admin/vacancies/new` | Create vacancy | Real insert | **Keep**; add edit route |
| `/admin/procurement` | List / toggle tenders | Real `procurement_tenders` | **Keep** |
| `/admin/procurement/new` | Create tender | Real insert | **Keep**; add edit |
| `/admin/faq` | FAQ CRUD + “Steward” tester | Real `faqs`; tester is **local string match**, not Gemini | **Keep data**; fix or remove tester |
| `/admin/gallery` | Gallery items + social posts | Real media tables via actions | **Merge with Media** |
| `/admin/media` | Upload to Storage + `media_assets` | Real upload | **Keep as Media Hub core** |
| `/admin/audit` | Last 50 audit logs | Real SSR read (`revalidate = 0`) | **Keep** (best RSC pattern in admin) |
| `/admin/staff` | Role persona cards + simulator | **No staff CRUD**; UI-only role preview | **Demote** to header switcher |
| `/admin/campus` | Facilities / GIS UI | **In-memory only** | **Remove or flag off** until table exists |
| `/admin/research` | Research papers UI | **In-memory only** | **Remove or flag off** until table exists |

---

## 4. Auth & RBAC — detail

### What works

- Unauthenticated users cannot enter `/admin/*` (redirect to login).
- Non-staff roles redirected with `forbidden`.
- Path-level `ROUTE_ROLE_MAP` filters sidebar links.
- Public site skips Supabase middleware → good TTFB decision.

### Problems (explained)

1. **UI roles ≠ Postgres enum**  
   TypeScript / `admin-context` invent roles like `academic_director`, `comms_officer`, `hr_procurement_officer`, `editorial_reviewer`, `auditor`. Migration enum is narrower (`super_admin`, `editor`, etc.).  
   **Why it matters:** Simulator implies permissions that RLS will never grant → false confidence in demos and broken expectations in production.

2. **Permission arrays ≠ `ROUTE_ROLE_MAP`**  
   Example: academic_director “has” programs in UI copy, but route map may only allow `super_admin`/`editor`.  
   **Why it matters:** Sidebar and page gate disagree.

3. **RLS vs route map drift**  
   Banners RLS may be super_admin-only while route map allows editor.  
   **Why it matters:** Editor sees UI, then fails on write — looks like a bug.

4. **Server actions authenticate user but do not re-check role**  
   Relies on RLS. That is acceptable **if** RLS is complete and tested; today it is uneven.  
   **Why it matters:** Defense in depth missing for privileged mutations.

5. **Role simulator is client-only**  
   Does not change JWT/DB. Fine for demos; dangerous if mistaken for real impersonation with audit.

### Recommendations

- Align SQL enum ↔ `CMS_ROLES` ↔ `ROUTE_ROLE_MAP` ↔ RLS — single source of truth.
- Drop unused personas or migrate them properly.
- Add role checks inside critical server actions (`revalidateCmsContent`, media delete, banner create).
- Keep simulator only for `super_admin`, labeled “Preview UI as…”.

---

## 5. Module deep dives

### 5.1 News (highest priority CMS)

**Keep.** Core communications.

**Issues:**

- Composer collects AM/OM but insert uses `title` / `excerpt` / `content` / `language_code` while migration emphasizes `title_en` / `lead_en` / `body_en` (+ am/om). Types document both (“legacy/compat”) — **schema drift**.
- No edit route — publish mistakes require DB or recreate.
- TipTap only on EN; AM/OM are textareas.
- TipTap is not dynamically imported → heavy news/new bundle.

**Change:**

1. Pick one column schema and migrate + update composer.  
2. Persist all locales.  
3. Add `/admin/news/[id]/edit`.  
4. `next/dynamic` TipTap.  
5. Hero image: pick from Media library, not URL-only.

### 5.2 Events & Banners

**Keep both**, but they are incomplete products today:

- Events admin writes DB; public still reads `events-data.ts`.
- Banners admin writes DB; public never calls `getActiveEmergencyBanner`.

**Why remove is wrong:** The ops need exists. **Why leave as-is is wrong:** Staff will trust the dashboard and nothing changes on the site.

### 5.3 Programs

**Keep.** Edit-only is incomplete for a CMS — add create + richer fields (modules, outcomes) when PRD requires them. Until then, document “seed via SQL / migration”.

### 5.4 Vacancies & Procurement

**Keep.** Solid list + create. Missing: edit, document upload into `bid-documents` / CV flows, clearer status workflow (draft → open → closed → archived).

### 5.5 FAQ

**Keep** FAQ rows.  
**Change** admin Steward tester: either call `POST /api/faq-agent` (same as public) or delete the fake matcher so editors are not misled about AI quality.

### 5.6 Gallery + Media

Two admin surfaces for one public Media Hub.

| Admin Media | Admin Gallery |
|-------------|---------------|
| File upload → Storage + `media_assets` | Metadata for albums/social posts |
| Real binary pipeline | URL paste / social fields |

**Recommendation — merge into “Media Hub”:**

1. Assets library (upload, copy URL, delete)  
2. Published gallery items (select asset)  
3. Social posts / feed config  

Orphan pieces today: `upsertMediaSocialFeed` unused in UI; `POST /api/admin/migrate-media` has no button (CLI/ops only is fine — document it).

### 5.7 Audit

**Keep.** Best pattern in the admin: server component, `revalidate = 0`, real table. Extend with filters/pagination later. Remove **fake** audit lines on the dashboard home.

### 5.8 Staff

**Not a staff module.** It is a role simulator + permission cards.

**Recommendation:** Move simulator into header for super_admin. Real staff admin (invite user, set `profiles.role`) is a separate future feature — don’t pretend it exists.

### 5.9 Campus & Research (stubs)

**Not necessary in production navigation.**

| Stub | Why it looks finished | Why to remove/hide |
|------|----------------------|--------------------|
| Campus | Full GIS/facilities UI | State resets on refresh; no table; public campus uses `campus-data.ts` |
| Research | Papers manager UI | No migration/table; public research is static marketing copy |

Shipping stubs trains editors to distrust the CMS. Feature-flag or delete from sidebar until backend exists.

---

## 6. Decorative / unnecessary dashboard chrome

| Element | Location | Why remove |
|---------|----------|------------|
| Hardcoded audit preview | `/admin` page | Lies about activity |
| Header notifications list | `admin-header` | Always empty / fake |
| Header search | `admin-header` | Does nothing |
| Static sidebar badges (“3 Programs”, “GIS”, “Immutable”) | `admin-sidebar` | Misleading |
| Hardcoded project ref pill | header | Env-specific theater |
| Unused Lucide imports | sidebar | Bundle noise |

**Why it matters:** Decorative “enterprise” UI increases maintenance and reduces trust when numbers don’t match reality.

---

## 7. Dashboard performance

1. **Client shell wraps everything** → hydration cost on every admin navigation.  
2. **Per-page `useEffect` fetches** → no shared cache; flash of empty then data.  
3. **Dashboard fires ~6 count queries** from the browser — fine at small scale; better as one RSC with parallel server queries.  
4. **TipTap + Lucide + supabase-js** on compose/list pages without code-splitting.  
5. **No `loading.tsx` / `error.tsx` under `(admin)`** — each page reinvented “Loading…” text.  
6. **ISR purge button** only passes `table: 'news_articles'` — not a true global purge; label honestly or purge all mapped tables.

**Target pattern (match Audit):**

```
Server page → fetch with createClient() → pass props
Client form island → mutations via server actions → revalidatePath
loading.tsx → shimmer table skeleton
error.tsx → retry
```

---

## 8. Dashboard UX states (current)

| Area | Loading | Error | Empty |
|------|---------|-------|-------|
| Most CRUD lists | Plain “Loading…” | Sometimes rose banner | Short copy |
| Gallery | Loading text | Often swallowed | Can look “fine” when broken |
| Media | Spinner | Banner | Good empty illustration |
| Audit | SSR | Message | Good empty |
| Campus/Research/Staff | N/A | N/A | N/A |
| Mutations | Often `alert()` | Inconsistent | — |

See [05-ux-states.md](05-ux-states.md) for the recommended system.

---

## 9. API routes touching admin

| Route | Role | Recommendation |
|-------|------|----------------|
| `POST /api/admin/migrate-media` | Ops: apply media SQL via Management API | Keep for super_admin ops; document; optional UI behind confirm |
| `POST /api/revalidate` | Webhook ISR with secret | Keep; document header secret |
| `POST /api/faq-agent` | Public Gemini proxy | Rate-limit; not admin-specific |
| Server actions in `actions.ts` | Mutations + audit + revalidate | Keep; add role checks |

---

## 10. Keep / merge / finish / remove

### Keep (core)

News, Events, Banners, Programs, Vacancies, Procurement, FAQ (data), Media upload, Audit, Login/Auth, Overview counts (real ones).

### Merge

- Gallery + Media → **Media Hub**  
- News list + composer (edit) as one module  
- Vacancy list + new; Procurement list + new (sidebar CTAs, not peer “modules”)  
- Staff simulator → header only  

### Finish

1. News schema + multilingual persist + edit  
2. Public wiring for Events + Banners  
3. Programs create  
4. Vacancy/tender edit + file upload  
5. RLS ↔ RBAC alignment  
6. RSC list pages + shared loading UI  
7. Media picker in composers  

### Remove or feature-flag

- Campus admin  
- Research admin  
- Fake notifications, fake audit, static badges  
- Extended roles not in DB  
- Misleading Steward simulator (or wire for real)  

---

## 11. Target admin IA

```
Overview
Content
  News
  Events
  Banners
  Programs
  FAQ
Media Hub
  Assets
  Published gallery
  Social
Careers & tenders
  Vacancies
  Procurement
System
  Audit
  Staff roles (real, later)
  Revalidate / ops
```

Campus GIS and Research Papers appear only when tables + public consumers exist.
