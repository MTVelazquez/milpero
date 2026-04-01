# Slow Network & Offline Resilience Audit

**Agent:** X16 — Slow Network Auditor
**Date:** 2026-03-31
**Build tool:** Vite 5.4.19 (no code-splitting configured)

---

## 1. Bundle Size Analysis

### Production Build Output

| Asset | Raw Size | Gzip Size |
|-------|----------|-----------|
| `index.js` (single chunk) | **1,434 KB** | 426 KB |
| `index.css` | 164 KB | 36 KB |
| 3D icon PNGs (26 files) | 869 KB | — |
| Logos & misc images | 135 KB | — |
| **JS + CSS total** | **1,598 KB** | **462 KB** |
| **Landing frame sequence** | **96 MB** (600 webp frames in `public/landing/frames/`) | — |
| **Full dist/ folder** | **97 MB** | — |

> Vite already warns: "Some chunks are larger than 500 kB after minification."

### Critical Finding: 96 MB Frame Sequence

The landing page loads 600 webp frames (~160 KB each) for a scroll-driven animation. On 3G this is **catastrophic** — it would take over 40 minutes to load all frames. Even on fast 4G, this is 2+ minutes.

---

## 2. Lazy Loading (Code Splitting)

**Status: NONE**

`App.tsx` uses direct static imports for all 16 page components:

```tsx
import Landing from "./pages/Landing";
import About from "./pages/About";
import Pricing from "./pages/Pricing";
import CampoAI from "./pages/CampoAI";
import Logros from "./pages/Logros";
import Leaderboard from "./pages/Leaderboard";
// ... etc (16 pages total)
```

**No `React.lazy()` is used anywhere in the codebase.** Everything ships in a single 1,434 KB JS bundle.

### Impact

- A user visiting only the landing page downloads ALL code for dashboard, CampoAI, gamification, settings, etc.
- framer-motion is imported in **52 files** and fully bundled
- Heavy libraries bundled but only used on specific pages: `leaflet`, `recharts`, `jspdf`, `xlsx-js-style`, `html2canvas`

### Estimated savings with route-level splitting

| Route group | Est. chunk size | Users affected |
|-------------|-----------------|----------------|
| Landing/About/Pricing (public) | ~200 KB | 100% |
| Dashboard + sensors | ~400 KB | Authenticated only |
| CampoAI (chat) | ~150 KB | On-demand |
| Gamification (Logros/Leaderboard/Tienda) | ~200 KB | On-demand |
| Maps (Leaflet) | ~300 KB | On-demand |
| Reports (jspdf/xlsx/html2canvas) | ~250 KB | On-demand |

---

## 3. Image Optimization

### All images in `src/assets/` (non-code files)

| File | Size |
|------|------|
| `orange_grove.mp4` | **20,069 KB** (19.1 MB) — **NOT imported anywhere** |
| `satellite-ranch-normal.jpg` | 407 KB — used in legacy Dashboard.tsx |
| `smartgrow-logo-ecosystem.png` | 77 KB |
| `smartgrow-logo.png` | 35 KB |
| `smartgrow-logo-main.png` | 21 KB |
| 26 x 3D icon PNGs (`icons/`) | 15–58 KB each, **1,109 KB total** |
| `leaf-wave.json` (Lottie) | 2.4 KB |
| `smartgrow-logo-report.svg` | 26 KB |
| `spritesheet.svg` | 5.5 KB |
| **Total non-code assets** | **20.6 MB** |

### WebP Conversion Candidates

All 26 3D icon PNGs in `src/assets/icons/` are candidates. Expected savings: 40-60% reduction.

| Current (PNG) | Est. WebP | Savings |
|---------------|-----------|---------|
| 1,109 KB total | ~500 KB | ~600 KB |

### Dead Assets

- **`orange_grove.mp4` (19.1 MB)** — grep found zero imports. This file inflates the repo but is NOT in the build output (Vite tree-shakes unused imports). However, it bloats `git clone` significantly. **Should be deleted.**
- `satellite-ranch-normal.jpg` — only used in legacy `Dashboard.tsx` (which redirects to `/mi-campo`). Potentially dead.

---

## 4. API Calls Without Loading States

Files with `supabase.from()` calls and their loading state status:

| File | Has loading state? | Details |
|------|--------------------|---------|
| `useParcelas.ts` | Yes | Exposes `isLoading` from react-query |
| `useSensores.ts` | Partial | Returns react-query object (has `isLoading`) but no explicit loading UI check |
| `useAlertas.ts` | Yes | Via react-query |
| `useLogros.ts` | Yes | Via react-query |
| `useTablaClasificacion.ts` | Yes | Via react-query |
| `useTienda.ts` | Yes | Via react-query |
| `Onboarding.tsx` | **NO** | Direct `supabase.from('parcelas').insert()` with no loading indicator during save |
| `Contact.tsx` | **NO** | Direct `supabase.from('contacto').insert()` — no spinner during form submission |
| `Auth.tsx` | Partial | Uses `loading` state for auth but Supabase profile fetch has no indicator |
| `Finances.tsx` | **NO** | Direct Supabase queries with no loading skeleton |

**Verdict:** Hooks are generally well-structured via react-query (which provides `isLoading`), but **page-level direct Supabase calls lack loading indicators**.

---

## 5. API Calls Without Error Handling

### Well-handled (throw on error, react-query catches)

Most hooks follow this pattern:
```tsx
const { data, error } = await supabase.from('table').select('*');
if (error) throw error;  // react-query catches this
```

This is adequate because react-query exposes `isError` / `error` to consuming components.

### Missing error handling

| Location | Issue |
|----------|-------|
| `Onboarding.tsx` line ~125 | `supabase.from('parcelas').insert()` — catches error but only logs to console, no user feedback |
| `Contact.tsx` | Insert to `contacto` table — has try/catch with toast (OK) |
| `Auth.tsx` | Profile upsert — error silently ignored in some paths |
| **All consuming pages** | Most pages that use hooks do NOT check `isError` or display error states to users. Data simply doesn't appear. |

---

## 6. Missing Offline Fallbacks

### Current localStorage usage

| Location | What's stored | Fallback behavior |
|----------|---------------|-------------------|
| `lib/notifications.ts` | Notification preferences | Reads from localStorage if available |
| `useOnboarding7Day.ts` | Onboarding state machine | Local-first, good |
| `GamificacionContext.tsx` | Gamification state | Some local caching |
| `useTrivia.ts` | Trivia cache | Has cache key |

### What's missing

- **No API response caching.** react-query has an in-memory cache, but it is lost on page refresh. No `persistQueryClient` plugin is configured.
- **No service worker.** `pwa.ts` actually **unregisters** all service workers:
  ```tsx
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    registrations.forEach((r) => r.unregister());
  });
  ```
- **`vite-plugin-pwa` is in `package.json` but NOT configured in `vite.config.ts`.** It's a dead dependency.
- **No offline detection UI.** If the network drops, users see nothing — data just fails to load silently.
- **No stale-while-revalidate pattern** for critical data (parcelas, alertas).

---

## 7. Large Dependencies

### Top packages by disk size in node_modules

| Package | Size | Used for | Bundled? |
|---------|------|----------|----------|
| `ffmpeg-static` | **80 MB** | devDependency — **should NOT be here** | No (dev only) |
| `@swc` | 45 MB | Vite SWC compiler (dev) | No |
| `lucide-react` | 34 MB | Icons | Partial (tree-shaken) |
| `date-fns` | 31 MB | Date utilities | Partial |
| `jspdf` | 29 MB | PDF generation | **YES — fully bundled** |
| `lottie-web` | 25 MB | Lottie animations | **YES — fully bundled** |
| `typescript` | 23 MB | Dev tooling | No |
| `fluent-ffmpeg` | 13 MB | devDependency — **should NOT be here** | No (dev only) |
| `xlsx-js-style` | 10 MB | Excel export | **YES — fully bundled** |
| `gsap` | 7 MB | Animations | **YES — fully bundled** |
| `recharts` | 7 MB | Charts | **YES — fully bundled** |
| `leaflet` | ~5 MB | Maps | **YES — fully bundled** |

### Key concern

`ffmpeg-static` (80 MB) and `fluent-ffmpeg` (13 MB) are in **devDependencies** — they were likely used to extract the 600 landing frames from the MP4. They should be removed now that the frames exist.

`jspdf`, `xlsx-js-style`, `html2canvas` are heavy libraries bundled into the single JS chunk but only used on the Reports/Export page.

---

## 8. Font Loading

### Current setup (index.html)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1
  &family=Noto+Serif:ital,wght@0,400;0,700;1,400
  &family=Inter:wght@300;400;500;600;700
  &family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800
  &family=Roboto:wght@700;900
  &display=swap" rel="stylesheet">
```

### Assessment

| Aspect | Status |
|--------|--------|
| `preconnect` | Present (good) |
| `font-display: swap` | Yes, via `&display=swap` (good — text visible immediately) |
| Number of font families | **5 families** — excessive |
| Total weight estimates | ~300-400 KB across all weights |
| Render-blocking? | **No** — `display=swap` prevents FOIT |

### Issue: Too many fonts

5 font families with multiple weights is excessive. The app likely only actively uses 2-3. Each unused font weight is ~20-30 KB wasted.

- **DM Serif Display** — used where?
- **Noto Serif** — used where?
- **Inter** — primary UI font
- **Plus Jakarta Sans** — used in landing/headings
- **Roboto** — only bold/black weights

---

## 9. 3G Impact Simulation

### Assumptions

- 3G typical: 400 Kbps throughput, 300ms RTT
- First load (empty cache)

### Critical Rendering Path

```
1. HTML (2.4 KB)                    →  ~0.4s (with DNS + TLS)
2. CSS (164 KB / 36 KB gzip)        →  ~1.0s
3. Google Fonts CSS + WOFF2 files    →  ~2.0s (external, 2 round trips)
4. JS bundle (1,434 KB / 426 KB gz) →  ~9.0s (download) + ~2.0s (parse/exec)
5. Supabase auth check              →  ~1.5s (API round trip)
6. First data fetch (parcelas etc)  →  ~1.5s
```

### Estimated Times

| Metric | 3G Estimate | 4G Estimate |
|--------|-------------|-------------|
| First Contentful Paint | ~3.5s | ~1.5s |
| First Meaningful Paint | **~13s** | ~4s |
| Time to Interactive | **~16s** | ~5s |
| Landing page fully loaded (600 frames) | **40+ minutes** | ~8 minutes |

### For rural CAETEC users (likely 2G-3G)

The 1.4 MB JS monolith is the primary bottleneck. Users will see a **white screen for 10+ seconds** before any content appears.

The landing page frame sequence makes the landing page **completely unusable on slow connections**.

---

## 10. Recommendations

### P0: Must Fix Before Launch

| # | Issue | Fix | Impact |
|---|-------|-----|--------|
| P0-1 | **96 MB frame sequence on landing** | Replace with a single hero video (compressed MP4/WebM, max 2-3 MB) or use 20-30 keyframes instead of 600. Load progressively. | Landing page goes from 40min to <30s on 3G |
| P0-2 | **Single 1.4 MB JS bundle** | Add `React.lazy()` + `Suspense` for route-level code splitting. Public pages should be <200 KB. | First paint drops from ~13s to ~5s on 3G |
| P0-3 | **No offline/error feedback** | Add a global network status banner ("Sin conexion") and error boundaries on data-fetching pages | Users currently see blank screens when offline |
| P0-4 | **Delete `orange_grove.mp4`** (19.1 MB) | `git rm src/assets/orange_grove.mp4` — unused, bloats repo | Saves 19 MB in repo |

### P1: Should Fix for Rural Users

| # | Issue | Fix | Impact |
|---|-------|-----|--------|
| P1-1 | **No react-query persistence** | Add `@tanstack/react-query-persist-client` with localStorage adapter. Parcelas, alertas, sensores become available offline after first load. | Offline resilience for repeat visits |
| P1-2 | **Activate vite-plugin-pwa** | Configure in `vite.config.ts` with runtime caching strategy. Stop unregistering service workers in `pwa.ts`. | App shell loads offline, API data cached |
| P1-3 | **Lazy-load heavy libraries** | Dynamic `import()` for `jspdf`, `xlsx-js-style`, `html2canvas`, `leaflet`. Only load when user navigates to that feature. | Saves ~300-400 KB from initial bundle |
| P1-4 | **Convert PNGs to WebP** | Convert all 26 3D icon PNGs to WebP format | Saves ~600 KB |
| P1-5 | **Reduce font families** | Audit which of the 5 font families are actually used. Remove unused. Consider self-hosting critical fonts. | Saves 100-200 KB, eliminates external dependency |
| P1-6 | **Loading skeletons on all data pages** | Ensure every page consuming hooks shows Skeleton components during `isLoading` state | Better perceived performance |

### P2: Nice to Have

| # | Issue | Fix | Impact |
|---|-------|-----|--------|
| P2-1 | **Remove ffmpeg-static + fluent-ffmpeg** | `npm uninstall ffmpeg-static fluent-ffmpeg` — dev deps no longer needed | Saves 93 MB in node_modules, faster `npm install` |
| P2-2 | **Vite manual chunks** | Configure `rollupOptions.output.manualChunks` to split vendor code (react, radix, framer-motion) from app code | Better cache invalidation on deploys |
| P2-3 | **Image lazy loading** | Add `loading="lazy"` to below-fold images, especially 3D icons on Logros/Tienda pages | Faster initial paint |
| P2-4 | **Prefetch likely routes** | After landing loads, prefetch `/auth` and `/mi-campo` chunks | Faster navigation for likely paths |
| P2-5 | **framer-motion tree-shaking** | Import from `framer-motion/m` (mini) where full `motion` API is not needed | Potentially saves 50-100 KB |

---

## Summary Scorecard

| Category | Grade | Notes |
|----------|-------|-------|
| Bundle size | **F** | 1.4 MB monolith, no splitting |
| Landing page weight | **F** | 96 MB frame sequence |
| Image optimization | **D** | All PNG, no WebP, 19 MB dead MP4 |
| Loading states | **C+** | Hooks are OK, pages are inconsistent |
| Error handling | **C** | Errors thrown correctly but not displayed to users |
| Offline resilience | **F** | No service worker, no persistence, no offline UI |
| Font loading | **B** | display:swap is correct, but too many families |
| Dependencies | **D** | Heavy unused devDeps, no dynamic imports for heavy libs |
| **Overall** | **D-** | Critical issues for rural deployment |

---

*The single highest-impact change is P0-2 (code splitting) combined with P0-1 (landing frame sequence). Together they would reduce initial load from ~13s to ~4s on 3G and make the landing page actually functional on slow connections.*
