# Stress Test Audit -- SmartGrow

**Agent:** X18 -- Stress Test Auditor
**Date:** 2026-03-31
**Scope:** Performance under load, memory leaks, unbounded queries, animation overhead

---

## Executive Summary

| Severity | Count |
|----------|-------|
| CRITICAL | 4     |
| WARNING  | 10    |
| INFO     | 5     |

The codebase has **no list virtualization anywhere**, **multiple Supabase queries without `.limit()`** that could return unbounded rows, and several timer/setTimeout calls without proper cleanup. At the current user scale these are tolerable, but at production scale (hundreds of alerts, thousands of leaderboard entries, months of history) they will cause visible jank and potential OOM on low-end mobile devices.

---

## 1. List Rendering -- No Virtualization

**No usage of `react-window`, `react-virtual`, or any virtualization library was found in the codebase.**

| # | Severity | File | Issue | Fix |
|---|----------|------|-------|-----|
| 1.1 | **CRITICAL** | `src/pages/Alerts.tsx` | All `filteredGroups` and `resolvedGroups` are rendered via `.map()` with a `<motion.div>` wrapper per group. 100 alerts across 30 parcelas = 30 animated cards + nested sub-lists, all mounted at once. | Add pagination (e.g. show 10 parcelas, "Load more" button) or use `react-window` `VariableSizeList`. |
| 1.2 | **CRITICAL** | `src/pages/DecisionHistory.tsx` | `useHistorial()` fetches ALL rows from `historial` table (no `.limit()`). Every event is rendered in a nested `.map()` inside `groupedByMonth`. 500+ history events = 500 DOM nodes. | Add `.limit(100)` to query, add "Load more" pagination, memoize `groupedByMonth` with `useMemo`. |
| 1.3 | **WARNING** | `src/pages/Logros.tsx` > `AchievementShowcase` | All logros rendered in a grid with per-item `<motion.div>` stagger animation. 50+ achievements = 50 animated mount transitions. | Acceptable for <100 items but wrap in `useMemo` and consider removing per-item stagger for >30 items. |
| 1.4 | **WARNING** | `src/pages/PerfilHub.tsx` | Timeline events capped at `eventos.slice(0, 12)` -- this is safe. However each event gets `<motion.div>` with `whileHover`. | Currently safe due to the `.slice(0, 12)` cap. |
| 1.5 | **WARNING** | `src/pages/Tasks.tsx` | All tasks rendered in three columns (`todoTasks`, `doingTasks`, `doneTasks`) with no pagination. 200+ tasks = 200 cards. | Add pagination or virtual scroll for each column. |
| 1.6 | **WARNING** | `src/pages/MisionesHub.tsx` | `diarias` and `semanales` arrays rendered via `.map()`. These are naturally small (daily/weekly missions). | Safe -- missions are bounded by design (<20). |

---

## 2. State Management -- Zustand Store

| # | Severity | File | Issue | Fix |
|---|----------|------|-------|-----|
| 2.1 | **INFO** | `src/lib/store.ts` | Zustand store is clean and minimal: scalar values only (`theme`, `demoMode`, `selectedPlotId`, `filters`, `pricingCurrency`, `pricingPeriod`). No large arrays. `partialize` correctly limits what is persisted. | No action needed. Well-designed store. |
| 2.2 | **INFO** | React Query cache | All list data lives in TanStack React Query cache, not Zustand. This is correct, but means the cache itself can grow unbounded if many query keys are created (e.g. `['analisis-satelital', parcelaId]` for every parcela). | Set `gcTime` / `staleTime` on queries for large datasets. Default `gcTime` of 5 min is acceptable. |

---

## 3. Re-render Analysis

| # | Severity | File | Issue | Fix |
|---|----------|------|-------|-----|
| 3.1 | **WARNING** | `src/pages/Alerts.tsx:204` | `const parcelaMap = new Map(parcelas.map(...))` is created on every render (not memoized). This runs on every filter change, every state update. | Wrap in `useMemo(() => new Map(parcelas.map(p => [p.id, p])), [parcelas])`. |
| 3.2 | **WARNING** | `src/pages/DecisionHistory.tsx:24` | `groupedByMonth` uses `.reduce()` on every render without `useMemo`. Grouping 500+ events is O(n) on every render. | Wrap in `useMemo(() => filteredEvents.reduce(...), [filteredEvents])`. |
| 3.3 | **INFO** | `src/hooks/useTienda.ts:50` | `compradosIds = new Set(...)` is re-created on every render. Not memoized. | Wrap in `useMemo`. Minor impact (small set). |
| 3.4 | **WARNING** | `src/contexts/GamificacionContext.tsx:45-55` | Two `useEffect` hooks depend on `user?.id` and `progresion?.ultimo_login` but reference mutable functions (`initProgresion.mutate`, `assignMissions.mutate`, `updateStreak.mutate`). Missing from dependency arrays but suppressed with eslint-disable. Could cause stale closures. | Add proper deps or use refs for stable function references. |

---

## 4. Memory Leaks

### 4.1 Timers Without Cleanup

| # | Severity | File | Issue | Fix |
|---|----------|------|-------|-----|
| 4.1.1 | **CRITICAL** | `src/components/minijuegos/JuegoPlaga.tsx:46` | `setTimeout(() => { setBugs(...); setMissed(...) }, 2500)` is called inside a `setInterval` callback. When the component unmounts mid-game, these orphaned timeouts will call `setBugs` on an unmounted component. | Store timeout IDs in a ref, clear all on unmount. Or use an abort flag. |
| 4.1.2 | **WARNING** | `src/components/gamificacion/RuletaDiaria.tsx:33` | `setTimeout(() => { setSpinning(false); setResult(premio) }, 3500)` -- no cleanup if modal is closed while spinning. | Store timeout ID, clear on unmount via `useEffect` cleanup. |
| 4.1.3 | **WARNING** | `src/components/gamificacion/DiscoveryReveal.tsx:139` | `setTimeout(onDismiss, 600)` -- fire-and-forget. If component unmounts before 600ms, `onDismiss` is called on stale state. | Minor impact -- 600ms is short. Store and clear to be safe. |
| 4.1.4 | **INFO** | `src/pages/Tasks.tsx:82` | `setTimeout(() => setXpBurst(null), 1500)` -- no cleanup. | Low risk, 1.5s window. |

### 4.2 Event Listeners

| # | Severity | File | Issue | Fix |
|---|----------|------|-------|-----|
| 4.2.1 | **INFO** | `src/contexts/GamificacionContext.tsx:98-107` | `window.addEventListener('sg:xp', handler)` with proper `removeEventListener` in cleanup. | Correct. No leak. |

### 4.3 Supabase Realtime

No Supabase realtime subscriptions (`channel()`, `.subscribe()`) were found in the codebase. All data fetching uses TanStack React Query with one-shot queries. **No leak risk from subscriptions.**

---

## 5. Stress Scenarios

### 5.1 -- 100 Alerts

**Would `Alerts.tsx` render all 100?** Yes. `useAlertas()` fetches ALL alerts with `.select('*')` and no `.limit()`. They are split into `alertasActivas` / `alertasResueltas` client-side, then grouped by parcela and rendered entirely via `.map()`.

**Performance impact:**
- 100 alerts across ~20 parcelas = 20 `<ParcelaAlertCard>` components, each with ~5 nested alert rows.
- Each group card is wrapped in `<motion.div>` with stagger animation (delay: `i * 0.03`).
- Each parcela triggers a Supabase `analisis_satelital` query + signed URL generation in the `useEffect` at line 227. With 20 parcelas, this is 20 parallel DB queries + 20 storage signed URL calls on mount.
- **Verdict: SLOW on mount (network-bound), moderate DOM overhead. Not a crash risk but sluggish on 3G.**

### 5.2 -- 500 Historical Missions

**Would `MisionesHub` render all?** No. `useMisiones()` filters by `estado = 'activa'`. Completed missions are excluded. Active missions are naturally bounded (<20). **Safe.**

**Would `DecisionHistory` render all?** YES. `useHistorial()` has NO `.limit()`. 500 events = 500 DOM nodes with no pagination. **CRITICAL.**

### 5.3 -- 1000 Leaderboard Users

**Would `Leaderboard.tsx` crash?** No. `useTablaClasificacion()` uses `.limit(10)`. Only top 10 users are fetched and rendered. **Safe by design.**

### 5.4 -- 365 Trivia Days

**Would `useTrivia` localStorage grow too large?** No. The hook stores:
- `sg_trivia_streak`: ~80 bytes (small object)
- `sg_trivia_stats`: ~200 bytes (small object with `scoreDistribution`)
- `sg_trivia_played`: ~10 bytes (today's date string)
- `sg_trivia_results_YYYY-MM-DD`: ~500 bytes per day

**Issue:** `sg_trivia_results_YYYY-MM-DD` keys are NEVER cleaned up. After 365 days, there would be 365 keys x ~500 bytes = ~180 KB. Not a crash risk, but localStorage has a 5-10 MB limit per origin.

**Verdict: WARNING. Add cleanup for result keys older than 30 days.**

### 5.5 -- 50 Timeline Events in PerfilHub

**Would they all render?** No. Line 86: `const timelineEvents = eventos.slice(0, 12)`. Only 12 are shown. **Safe by design.** However, `useEventosNarrativos()` fetches up to 50 from DB (`.limit(50)`), so the fetch is also bounded.

---

## 6. Unbounded Database Queries

Every `.select('*')` without `.limit()` is a potential performance bomb as data grows.

| # | Severity | File | Table | Has `.limit()`? | Risk |
|---|----------|------|-------|-----------------|------|
| 6.1 | **CRITICAL** | `src/hooks/useAlertas.ts:52` | `alertas` | NO | Fetches ALL alerts for user. Could be hundreds over months. |
| 6.2 | **CRITICAL** | `src/hooks/useHistorial.ts:26` | `historial` | NO | Fetches ALL history events. Grows unbounded. |
| 6.3 | **WARNING** | `src/hooks/useTareas.ts:31` | `tareas` | NO | Fetches ALL tasks. Should paginate or limit to recent. |
| 6.4 | **WARNING** | `src/hooks/useAnalisisSatelital.ts:32` | `analisis_satelital` | NO | Per-parcela, but could have 100+ analyses over a year. |
| 6.5 | **WARNING** | `src/hooks/useSensores.ts:23` | `sensores` | NO | Without `parcelaId` filter, fetches ALL sensors. |
| 6.6 | **WARNING** | `src/pages/Finances.tsx:90-93` | `expenses`, `income` | NO | Fetches ALL expenses and income records. |
| 6.7 | **INFO** | `src/hooks/useLogros.ts:16` | `logros_definicion` | NO | Bounded by design (finite achievement definitions). |
| 6.8 | **INFO** | `src/hooks/useMisiones.ts:16` | `misiones_definicion` | NO | Bounded by design (finite mission definitions). |

**Queries with proper limits (good):**
- `useTablaClasificacion.ts` -- `.limit(10)`
- `useEventosNarrativos.ts` -- `.limit(50)`

---

## 7. Animation Performance

**Framer Motion usage: 462 occurrences across 52 files.**

| # | Severity | File | Issue | Fix |
|---|----------|------|-------|-----|
| 7.1 | **WARNING** | `src/components/gamificacion/LeaderboardWidget.tsx:124` | Crown icon for 1st place has `animate={{ y: [0, -4, 0] }}` with `repeat: Infinity`. This runs continuously even when the tab is not visible. | Use `useInView` to pause animation when off-screen, or use CSS animation instead. |
| 7.2 | **WARNING** | `src/components/gamificacion/AchievementShowcase.tsx:80-84` | Per-badge stagger animation with delay `catIdx * 0.1 + i * 0.03`. With 50 badges, last badge has delay 1.5s+. All 50 `<motion.div>` mount simultaneously with `initial={{ scale: 0.8 }}`. | For >20 items, use `IntersectionObserver` to animate only visible items. |
| 7.3 | **INFO** | `src/pages/Landing.tsx:152` | 8-second safety timeout for frame loading. Not an animation leak -- just a fallback. | Acceptable. |
| 7.4 | **INFO** | `src/pages/PerfilHub.tsx` | Container stagger with `delayChildren: 0.15` and `staggerChildren: 0.08`. Only 5 sections, so total stagger is ~0.55s. | Acceptable. |

---

## Prioritized Fix List

### P0 -- Critical (fix before scale)
1. **Add `.limit()` to `useAlertas`** -- cap at 200 alerts, add server-side pagination.
2. **Add `.limit()` to `useHistorial`** -- cap at 100, add "Load more" in `DecisionHistory.tsx`.
3. **Add pagination to `Alerts.tsx`** -- render max 10 parcela groups at a time.
4. **Fix orphaned timeouts in `JuegoPlaga.tsx`** -- track timeout IDs, clear on unmount.

### P1 -- Warning (fix before 100+ users)
5. Memoize `parcelaMap` in `Alerts.tsx` with `useMemo`.
6. Memoize `groupedByMonth` in `DecisionHistory.tsx` with `useMemo`.
7. Add `.limit()` to `useTareas`, `useAnalisisSatelital`, `useSensores`, `Finances.tsx`.
8. Add cleanup for `RuletaDiaria.tsx` spinning timeout.
9. Clean up old `sg_trivia_results_*` localStorage keys (>30 days).
10. Pause infinite Framer Motion animation on LeaderboardWidget crown when off-screen.

### P2 -- Info (nice-to-have)
11. Memoize `compradosIds` Set in `useTienda.ts`.
12. Consider `react-window` for AchievementShowcase if logros exceed 50.
13. Set explicit `gcTime`/`staleTime` on large React Query caches.
14. Clean up fire-and-forget timeouts in Tasks.tsx XP burst.
