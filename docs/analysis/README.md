# AFLEX Website Analysis Pack

**Date:** 9 December 2026  
**Scope:** Full codebase review of the public AFLEX Academy site and the `/admin` CMS dashboard  
**Stack:** Next.js 16 (App Router) · React 19 · Supabase · Tailwind CSS v4 · TipTap · Gemini FAQ agent

This folder is the complete analysis deliverable. Each document explains **what exists**, **why it matters**, **what to change**, and **priority**.

| Document | Contents |
|----------|----------|
| [01 — Public website](01-public-website.md) | Routes, modules, duplicates, content architecture, UX gaps, keep/cut list |
| [02 — Dashboard (CMS)](02-dashboard.md) | Admin modules, auth/RBAC, stubs vs real, UX, keep/merge/remove |
| [03 — Performance & assets](03-performance-and-assets.md) | File sizes, videos, CSS, fonts, JS weight, speed recommendations |
| [04 — Static vs dynamic](04-static-vs-dynamic.md) | Per-route rendering strategy: static, ISR, dynamic, client |
| [05 — Loading, shimmer & errors](05-ux-states.md) | Missing states and the recommended UX system |
| [06 — Prioritized roadmap](06-roadmap.md) | Ordered action plan across public + dashboard |

## Executive verdict

The product is a credible institutional portal with a hybrid CMS (Supabase first, static `lib/*-data.ts` fallback). The **public site’s main problems are weight and incomplete wiring** (multi-megabyte autoplay videos, ~379 KB CSS, full client site shell, unused CMS getters, dual locale trees). The **dashboard’s main problems are surface area ahead of backend** (campus/research/staff stubs, schema drift on news, almost no RSC lists, decorative chrome).

**Do not rebuild.** Trim, wire, and stabilize in this order:

1. Asset & CSS performance (biggest perceived speed win)
2. Route-level loading / error / empty UX
3. Static vs ISR decisions for CMS pages
4. Cut or finish incomplete modules (public + admin)
5. Fix news schema / RBAC drift
6. Consolidate Media + Gallery; finish edit flows

## Quick inventory

| Area | Count / size | Note |
|------|--------------|------|
| Public `page.tsx` routes | ~25 (incl. locale + redirects) | Several redirects/stubs |
| Admin routes | ~18 | Several stubs |
| `'use client'` files | 22 | Shell forces client on most pages |
| `loading.tsx` / `error.tsx` | **0** | Only root `not-found.tsx` |
| `public/` assets | **~17 MB** | Videos alone ~13 MB |
| `globals.css` | **~379 KB / 16.6k lines** | Google Fonts `@import` + heavy CSS |
| `site-shell.tsx` | **~47 KB source / 1125 lines** | Header + footer + search + locale on every page |
| Static data libs | ~150 KB+ across `*-data.ts` | Fallback catalogs |
| `node_modules` | ~736 MB | Expected for Next stack |
