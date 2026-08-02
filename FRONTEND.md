# ⚛️ Frontend Roadmap — React (Basics → Pro)

**Vibe:** Same learning-first deal as the backend — rough demos, break things, build knowledge. JS + React only.

**Backend learning tracker → [`TODO.md`](./TODO.md)**

---

## 🐣 Level 1 · Fundamentals
- [ ] JSX, components, props, composition
- [ ] State & events — `useState`, handlers, controlled components
- [ ] Lists & conditional rendering (keys, short-circuit)
- [ ] Forms — controlled vs uncontrolled, form validation
- [ ] Lifting state up & props drilling

---

## 🚶 Level 2 · Hooks Core
- [ ] `useEffect` — lifecycle, cleanup, deps array (and its footguns)
- [ ] `useRef` — DOM refs & mutable values
- [ ] `useMemo` / `useCallback` — when they actually matter
- [ ] `useContext` — global state the simple way
- [ ] Custom hooks — extract & reuse logic

---

## 🏃 Level 3 · Building Real Apps
- [ ] Data fetching — `fetch`/`axios`, loading/error states
- [ ] React Router — routes, params, nested routes, navigation
- [ ] Styling — Tailwind / CSS modules / styled-components
- [ ] State management — Zustand (or Redux Toolkit)
- [ ] Server state — TanStack Query (caching, refetch, optimistic updates)
- [ ] Error boundaries & fallback UI

---

## 🚀 Level 4 · Advanced React
- [ ] Performance — `React.memo`, code splitting, `lazy` + `Suspense`
- [ ] Rendering patterns — `useTransition`, `useDeferredValue`, concurrent rendering
- [ ] Advanced patterns — compound components, render props, HOC
- [ ] React 19 — actions, `use()`, forms, compiler
- [ ] Folder architecture — feature-based structure, design system

---

## 🏆 Level 5 · Pro / Production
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

When the time comes (after backend backlog + frontend roadmap), we build it for real — production-grade, no rough edges.
