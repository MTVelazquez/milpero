# Performance Audit Report — SmartGrow

**Date:** 2026-03-31
**Agent:** N9 — Performance Auditor
**Build tool:** Vite 5.4.19
**Modules transformed:** 2,321
**Source files (TS/TSX):** 253

---

## 1. Bundle Size Breakdown

| Asset | Raw Size | Gzip |
|---|---|---|
| **index.js** (single chunk) | **1,408 KB** | **419 KB** |
| index.css | 164 KB | 36 KB |
| 3D icon PNGs (27 files) | ~880 KB total | n/a |
| Logo PNGs + JPG (6 files) | ~650 KB total | n/a |
| spritesheet.svg | 6 KB | 2 KB |
| **Total dist/** | **~3.1 MB** | — |

**Vite warning:** The JS bundle exceeds the 500 KB threshold by **2.8x**. There is zero code splitting — the entire application ships as one chunk.

---

## 2. Top 10 Heaviest Dependencies (node_modules size)

| # | Package | Disk Size | Used In | Notes |
|---|---------|-----------|---------|-------|
| 1 | `lucide-react` | 34 MB | Everywhere | Tree-shakeable, but icon count matters |
| 2 | `date-fns` | 31 MB | Several hooks | Tree-shakeable if imported correctly |
| 3 | `jspdf` | 29 MB | 1 file (Reports.tsx) | **Ideal lazy-import candidate** |
| 4 | `xlsx-js-style` | 9.8 MB | 1 file (Dashboard.tsx) | **Ideal lazy-import candidate** |
| 5 | `recharts` | 6.9 MB | 1 file (chart.tsx) | Heavy; only used in dashboard charts |
| 6 | `gsap` + `@gsap/react` | 6.3 MB | 2 files (Landing, gsap.ts) | **Only used on landing page** |
| 7 | `framer-motion` | 5.4 MB | 44 files | Deeply embedded; hard to remove |
| 8 | `@supabase/supabase-js` | 5.7 MB | Core auth/data | Required |
| 9 | `@radix-ui/*` (22 packages) | 4.5 MB | UI primitives | Required by shadcn/ui |
| 10 | `html2canvas` | 4.1 MB | 1 file (Dashboard.tsx) | **Ideal lazy-import candidate** |

**Also notable:**
- `leaflet` + `react-leaflet` + `leaflet-draw` — 3.9 MB, used in 8 components (maps)
- `lottie-react` — listed in deps but **never imported** (dead dependency)
- `react-is` — listed in deps but **never imported** (dead dependency)
- `embla-carousel-react` — listed in deps but **never imported** (dead dependency)
- `cmdk` — listed in deps but **never imported directly** (may be used by shadcn command component)
- `react-resizable-panels` — listed in deps but **never imported** (dead dependency)
- `input-otp` — listed in deps, verify if used

---

## 3. Image Optimization Opportunities

### 3.1 PNG icons (src/assets/icons/)
27 3D-style PNG icons totaling **~880 KB**. These are decorative game-style icons (32-58 KB each).

| Recommendation | Estimated Savings |
|---|---|
| Convert all PNGs to WebP | ~50-60% = **430-530 KB saved** |
| Resize to max 128x128 (most are decorative thumbnails) | Additional ~20% |
| Use a single sprite sheet or icon font | Eliminates 27 HTTP requests |

### 3.2 Logos & photos
| File | Size | Action |
|---|---|---|
| `satellite-ranch-normal.jpg` | **408 KB** | Convert to WebP (~200 KB), add lazy loading |
| `smartgrow-logo-ecosystem.png` | 77 KB | Convert to WebP (~30 KB) |
| `smartgrow-logo.png` | 35 KB | Convert to WebP |
| `smartgrow-logo-report.svg` | 27 KB | Optimize with SVGO |
| Other logos (3 files) | ~65 KB | Convert to WebP |

### 3.3 Broken/placeholder icons
- `plug_3d.png` — **14 bytes** (empty/broken file)
- `direct_hit_3d.png` — **14 bytes** (empty/broken file)

**Total estimated image savings: ~600-700 KB (45-50% reduction)**

---

## 4. Code Splitting Recommendations

### CRITICAL: No code splitting exists

All 19 page components are eagerly imported in `App.tsx`. Every user downloads the entire app on first load, including pages they may never visit.

### Recommended split strategy:

**Tier 1 — Lazy-load all page routes (quick win):**
```tsx
// Replace static imports with:
const Landing = lazy(() => import('./pages/Landing'));
const MiCampoHoy = lazy(() => import('./pages/MiCampoHoy'));
const Explorar = lazy(() => import('./pages/Explorar'));
// ... etc for all 19 pages
```

Wrap route elements in `<Suspense fallback={<Loading />}>`.

**Estimated impact:** Would split the 1,408 KB monolith into ~8-12 smaller chunks. The initial load (Landing page) would likely drop to ~400-500 KB.

**Tier 2 — Dynamic import heavy libraries:**

| Library | Where used | Strategy |
|---|---|---|
| `jspdf` + `html2canvas` | Reports.tsx, Dashboard.tsx | `const jsPDF = await import('jspdf')` on button click |
| `xlsx-js-style` | Dashboard.tsx | Dynamic import on export action |
| `gsap` | Landing.tsx only | Lazy-load Landing page = automatic split |
| `leaflet` + `react-leaflet` | 8 map components | Lazy-load map components with `React.lazy` |
| `recharts` | chart.tsx (used in dashboard) | Will split naturally with page-level code splitting |

**Tier 3 — Manual chunks (vite config):**
```ts
// vite.config.ts — rollupOptions.output.manualChunks
{
  'vendor-react': ['react', 'react-dom', 'react-router-dom'],
  'vendor-supabase': ['@supabase/supabase-js'],
  'vendor-ui': ['framer-motion', '@radix-ui/*'],
  'vendor-maps': ['leaflet', 'react-leaflet'],
  'vendor-charts': ['recharts'],
  'vendor-export': ['jspdf', 'html2canvas', 'xlsx-js-style'],
}
```

---

## 5. Lazy Loading Gaps

| Gap | Severity | Detail |
|---|---|---|
| **Zero `React.lazy` usage** | CRITICAL | All 19 pages are statically imported |
| **No image lazy loading** | HIGH | The 408 KB satellite JPG loads eagerly |
| **Maps always bundled** | HIGH | Leaflet (390 KB) is bundled even for non-map pages |
| **Export libs always bundled** | HIGH | jsPDF + html2canvas + xlsx (~43 MB on disk) bundled for all users |
| **No `<Suspense>` boundaries** | MEDIUM | No progressive loading UI exists |

---

## 6. Performance Anti-Patterns Found

### 6.1 Inline SVGs
13 files contain inline `<svg>` elements (24 total occurrences). Most concerning:
- `weather-icons.tsx` — 11 inline SVGs. Should be extracted to a separate icon component file or SVG sprite.

### 6.2 Memoization
- `useMemo`/`useCallback` found in 31 files (117 occurrences) — moderate coverage.
- **framer-motion** is imported in **44 files**. Each animated component triggers layout recalculations. Components wrapping lists (Alerts, Tienda, Leaderboard) should memo-ize list items.

### 6.3 List rendering
- `.map()` rendering JSX found in 7+ files. No evidence of virtualization (`react-window`, `react-virtuoso`). If any list can exceed ~50 items (alerts, leaderboard entries, tienda items), virtualization should be added.

### 6.4 Dead code
Multiple page files exist that are NOT routed in App.tsx but still in the codebase:
- `Dashboard.tsx`, `Plots.tsx`, `PlotDetail.tsx`, `Tasks.tsx`, `Reports.tsx`, `RemoteSensing.tsx`, `Automations.tsx`, `Finances.tsx`, `DecisionHistory.tsx`, `Integrations.tsx`, `Profile.tsx`, `ReporteEditor.tsx`, `ReportePublico.tsx`, `VistaCompartida.tsx`, 6 addon pages

These are redirected to other routes but their **imports may still be tree-shaken** since they are not imported in App.tsx. However, they add maintenance burden.

### 6.5 CSS size
- 164 KB raw / 36 KB gzipped. This is moderately large for Tailwind — likely includes unused utility classes. Running `purgecss` or verifying Tailwind's `content` config could reduce this.

---

## 7. Prioritized Action Plan

### Quick Wins (1-2 hours, high impact)

| # | Action | Impact |
|---|--------|--------|
| 1 | Add `React.lazy()` + `<Suspense>` for all 19 page routes | **-60% initial JS** (~560 KB initial) |
| 2 | Dynamic `import()` for jspdf, html2canvas, xlsx-js-style | **-150+ KB** from main bundle |
| 3 | Convert all PNGs to WebP | **-600 KB** total image payload |
| 4 | Remove dead dependencies (lottie-react, react-is, embla-carousel-react, react-resizable-panels) | Cleaner deps, marginal bundle impact |
| 5 | Fix broken icon files (plug_3d.png, direct_hit_3d.png) | Prevents render errors |

### Medium-Term (1 day)

| # | Action | Impact |
|---|--------|--------|
| 6 | Add `manualChunks` to Vite config for vendor splitting | Better caching, parallel loads |
| 7 | Lazy-load Leaflet map components | **-390 KB** for non-map pages |
| 8 | Lazy-load GSAP (already isolated to Landing) | **-100+ KB** for non-landing pages |
| 9 | Add `loading="lazy"` to all `<img>` tags | Faster perceived load |
| 10 | Extract inline SVGs in weather-icons.tsx to sprite | Cleaner rendering |

### Long-Term (1 week)

| # | Action | Impact |
|---|--------|--------|
| 11 | Add virtualization for long lists (react-virtuoso) | Smoother scroll on low-end devices |
| 12 | Evaluate framer-motion usage — 44 files is heavy; consider CSS transitions for simple animations | **-100+ KB** if partially replaced |
| 13 | Audit Radix UI imports — 22 packages; verify all are used | Remove unused UI primitives |
| 14 | Enable Vite PWA with precaching strategy (vite-plugin-pwa is listed but not configured in vite.config.ts) | Offline support, instant revisits |
| 15 | Set up bundle analyzer (rollup-plugin-visualizer) for ongoing monitoring | Prevents regression |

---

## 8. Summary

| Metric | Current | Target (after quick wins) |
|---|---|---|
| JS bundle (gzip) | 419 KB | ~170 KB initial |
| CSS (gzip) | 36 KB | 30 KB |
| Total images | ~1.5 MB | ~800 KB |
| Code-split chunks | 1 | 10-15 |
| Lazy-loaded routes | 0 / 19 | 19 / 19 |
| Estimated LCP improvement | — | 40-50% faster |

The single biggest win is **route-level code splitting** with `React.lazy`. This alone would cut the initial JavaScript payload by roughly 60% and is a straightforward change confined to `App.tsx`.
