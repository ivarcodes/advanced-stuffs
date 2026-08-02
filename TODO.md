# 🗓️ Advanced Stuffs — Learning Tracker

> **Vibe:** Learning-first repo. Code here is rough, incomplete, and for study only.
> The production-grade build happens later — we're building knowledge, not products.

---

## ✅ Covered Today `Aug 2`

| # | Topic | Status |
|---|-------|--------|
| 1 | REST API with Express (routes + controllers) | ✅ Done |
| 2 | PostgreSQL connection pool (`pg`, timeouts) | ✅ Done |
| 3 | Prisma ORM + schema + migrations | ✅ Done |
| 4 | Raw SQL migrations | ✅ Done |
| 5 | bcrypt auth (register / login) | ✅ Done |
| 6 | Redis wiring (caching layer) | ✅ Done |
| 7 | Node `cluster` (multi-process + worker respawn) | ✅ Done |
| 8 | Health check endpoint | ✅ Done |
| 9 | DB transactions | ✅ Done |
| 10 | Git setup (repo, `code` branch, README, .gitignore) | ✅ Done |

---

## 🚀 Tomorrow `Aug 3` — TypeScript + Production Hardening

**Theme:** Harden the API the way 100x devs do — strict types, validated input, centralized errors, structured logs, integration tests.

**⏱️ Total: ~9 hrs deep-work · 2 hrs breaks**

---

### 🕙 Block 1 · `10:00 – 11:30` — TypeScript Setup + Migration
**Goal:** Get the whole app running on TS.

- [ ] Install `typescript`, `@types/*`, `tsx`
- [ ] Configure `tsconfig.json` — **strict mode**
- [ ] Migrate all `.js` → `.ts` (fix imports/exports)
- [ ] `npm run dev` working with `tsx watch`

---

### 🕚 Block 2 · `11:30 – 1:30` — Strict Typing Core
**Goal:** No more `any` on our watch.

- [ ] Typed `config.ts` (env variables, no surprises)
- [ ] Prisma-generated types on all DB queries
- [ ] Type every Express `req`, `res`, `next`

---

> ### 🍽️ Lunch `1:30 – 2:15`

---

### 🕝 Block 3 · `2:15 – 3:45` — Zod Validation Layer
**Goal:** Input validation that can't be bypassed.

- [ ] Install `zod`
- [ ] Schemas for all request bodies + query params
- [ ] Reusable `validate` middleware
- [ ] Delete manual `if (!xyz)` checks → middleware

---

### 🕞 Block 4 · `3:45 – 5:15` — Global Error Handler
**Goal:** One place owns every error.

- [ ] Custom `AppError` class (`statusCode` + `message`)
- [ ] Centralized error-handler middleware
- [ ] `asyncWrapper` (or `express-async-errors`) on all routes

---

> ### 🍵 Tea Break `5:15 – 5:30`

---

### 🕠 Block 5 · `5:30 – 6:30` — Structured Logging
**Goal:** Trace any request from entry to exit.

- [ ] Add `pino` or `winston`
- [ ] Per-request `requestId` (`crypto.randomUUID()`)
- [ ] Error logs with stack + metadata

---

### 🕕 Block 6 · `6:30 – 8:00` — Integration Tests
**Goal:** Prove it works, or break it trying.

- [ ] `vitest` + `supertest`
- [ ] 3–5 tests: health + 2 CRUD endpoints
- [ ] Success AND validation-failure paths

---

> ### 🍽️ Dinner `8:00 – 8:30`

---

### 🕗 Block 7 · `8:30 – 9:00` — Final Polish
- [ ] `npm run build` → clean `dist/`
- [ ] Test built version locally
- [ ] Commit: `feat: typescript migration + production hardening`

---

## 🏁 Finish Line
A TypeScript API with typed env, validated inputs, one error handler, request IDs in every log, and tests proving it — **the backbone every production service needs.**

---

## 📚 Learning Backlog (Next Topics)

### Core
- [ ] Caching patterns — cache-aside, TTL, invalidation (via Redis)
- [ ] Rate limiting — token bucket vs sliding window, in JS
- [ ] Queueing + worker pattern — producer–consumer, retries, dead-letter
- [ ] Horizontal scaling — stateless design, multi-process behind a load balancer

### Design Patterns
- [ ] Repository pattern — separate DB access from controllers
- [ ] Middleware / chain-of-responsibility
- [ ] Circuit breaker — fail gracefully on external calls

### Performance
- [ ] Indexing & query optimization — `EXPLAIN`, then write the fix
- [ ] Backpressure & Node streams — big payloads
- [ ] DB connection pooling — what happens when `max` is exhausted

### Operability
- [ ] Graceful shutdown — drain requests, close pools, SIGTERM
- [ ] Observability — structured logs + metrics + request tracing

---

## ⚛️ Frontend Roadmap — React (Basics → Pro)

**Vibe:** Same learning-first deal — rough demos, break things, build knowledge. JS + React only.

### 🐣 Level 1 · Fundamentals
- [ ] JSX, components, props, composition
- [ ] State & events — `useState`, handlers, controlled components
- [ ] Lists & conditional rendering (keys, short-circuit)
- [ ] Forms — controlled vs uncontrolled, form validation
- [ ] Lifting state up & props drilling

### 🚶 Level 2 · Hooks Core
- [ ] `useEffect` — lifecycle, cleanup, deps array (and its footguns)
- [ ] `useRef` — DOM refs & mutable values
- [ ] `useMemo` / `useCallback` — when they actually matter
- [ ] `useContext` — global state the simple way
- [ ] Custom hooks — extract & reuse logic

### 🏃 Level 3 · Building Real Apps
- [ ] Data fetching — `fetch`/`axios`, loading/error states
- [ ] React Router — routes, params, nested routes, navigation
- [ ] Styling — Tailwind / CSS modules / styled-components
- [ ] State management — Zustand (or Redux Toolkit)
- [ ] Server state — TanStack Query (caching, refetch, optimistic updates)
- [ ] Error boundaries & fallback UI

### 🚀 Level 4 · Advanced React
- [ ] Performance — `React.memo`, code splitting, `lazy` + `Suspense`
- [ ] Rendering patterns — `useTransition`, `useDeferredValue`, concurrent rendering
- [ ] Advanced patterns — compound components, render props, HOC
- [ ] React 19 — actions, `use()`, forms, compiler
- [ ] Folder architecture — feature-based structure, design system

### 🏆 Level 5 · Pro / Production
- [ ] Next.js — SSR, SSG, ISR, App Router (full-stack)
- [ ] Testing — Vitest + React Testing Library, Playwright e2e
- [ ] Performance audit — Lighthouse, bundle analysis, tree-shaking
- [ ] Accessibility & semantics — a11y, keyboard nav, ARIA
- [ ] Security — XSS prevention, sanitization, auth flows in the UI
- [ ] Observability — error monitoring, RUM, frontend logging
- [ ] Build tooling — Vite, bundlers, env handling
- [ ] PWA / offline — caching strategies, service workers

---

## 🎯 Master Plan (The Endgame)
- [ ] Build a full-stack app: **React + Next.js frontend ↔ TS Express API ↔ PostgreSQL + Redis**
- [ ] Add real auth (JWT), caching, rate limits, queue-backed jobs
- [ ] Tests on both sides, CI-friendly, observable + deployable

When the time comes (after backlog + frontend roadmap), we build it for real — production-grade, no rough edges.
