# Device Compatibility Audit -- SmartGrow Ecosystem

**Agent**: X17 -- Device Compatibility Auditor
**Date**: 2026-03-31
**Codebase snapshot**: commit `8bd35d4`

---

## 1. Viewport & Breakpoints

### Meta viewport
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```
- **Pinch zoom**: ENABLED (good). No `maximum-scale=1` or `user-scalable=no`.
- Missing `viewport-fit=cover` for notch/Dynamic Island safe areas.

### Breakpoint system

| Source | Breakpoint | Usage |
|--------|-----------|-------|
| `use-mobile.tsx` | `768px` | Single JS breakpoint (`useIsMobile`). Below 768 = mobile, above = desktop. |
| Tailwind `md:` | `768px` | Grid column changes (`md:grid-cols-3`, `md:grid-cols-4`) |
| Tailwind `lg:` | `1024px` | Some grid refinements (`lg:grid-cols-3`, `lg:grid-cols-4`) |
| Tailwind `sm:` | `640px` | Minor adjustments (`sm:grid-cols-2`, `sm:block`) |
| `landing-scroll.css` | `768px` | Single `@media (max-width: 768px)` for landing page |
| `UpgradeModal.tsx` | `639px` | Inline `@media (max-width: 639px)` for modal |
| Tailwind container | `1400px` | Max container width (`2xl` screen) |

**Finding**: The app uses only ONE JS breakpoint (768px) to switch between mobile and desktop layouts. There is no tablet-specific layout. The 768px boundary is binary: mobile gets BottomNav + no sidebars; desktop gets LeftSidebar (240px) + RightSidebar (330px) + centered content.

---

## 2. Layout Architecture

### AppLayout.tsx -- the wrapper for all authenticated pages

```
Mobile (<768px):
  [Stats bar - right-aligned pills]
  [Main content - padding: 8px 16px, max-w-3xl centered]
  [BottomNav - fixed, 64px height]

Desktop (>=768px):
  [LeftSidebar 240px fixed] [Main content margin-left:240 margin-right:330, max-w-3xl centered] [RightSidebar 330px fixed]
```

- `max-w-3xl` = 768px max content width, auto-centered.
- Mobile padding: `8px top/bottom`, `16px left/right`.
- Desktop padding: `16px top/bottom`, `32px left/right`.
- Content bottom padding on mobile: `bottomNav(64) + 16px = 80px`.

---

## 3. Per-Viewport Analysis

### 320px (iPhone SE / small Android)

| Area | Status | Notes |
|------|--------|-------|
| MiCampoHoy | WORKS | All cards use `flex: 1` for alert indicators, no fixed widths. `max-w-xs` (320px) for WeekStreak fits exactly. |
| MisionesHub | PARTIAL | Stats bar uses `justify-around` with 4 items + 3 dividers = 7 elements in a row. At 320px - 32px padding = 288px usable, each stat gets ~41px. Tight but functional. |
| Alerts | WORKS | Flex-wrap on filter buttons. Alert cards are vertical. Heatmap map hidden on mobile (`hidden sm:block`). |
| Logros | PARTIAL | `grid-cols-4` skeleton loading grid -- 4 columns at 288px = 72px per cell. Very cramped. The actual stat cards use `grid-cols-2 md:grid-cols-4` which is fine. |
| BottomNav | WORKS | 4 tabs with `justify-around`, each tab has minWidth 44px. 4 x ~72px fits. |
| Landing page | PARTIAL | `lp-hero-inner` switches to `max-width: 100%` below 768px but some sections use `max-width: 38ch` (~300px) which barely fits. |

**Rating: PARTIAL** -- Usable but MisionesHub stats row is cramped, Logros skeleton grid overflows.

### 375px (iPhone 12/13/14/15)

| Area | Status | Notes |
|------|--------|-------|
| MiCampoHoy | WORKS | All flex layouts comfortable. Alert summary cards (3 x flex:1) = ~105px each, plenty. |
| MisionesHub | WORKS | Stats row more comfortable. 4 stat items fit. |
| Alerts | WORKS | Filter buttons wrap nicely with `flex-wrap`. |
| Logros | WORKS | 2-column grid gives ~172px per card. |
| BottomNav | WORKS | Spacious. |
| Quick link grid | WORKS | `grid-cols-2` = ~172px per button, fine. |

**Rating: WORKS** -- Primary mobile target viewport. No issues found.

### 412px (Pixel 7 / common Android)

| Area | Status | Notes |
|------|--------|-------|
| All pages | WORKS | Extra 37px over 375px gives even more breathing room. |
| Grid layouts | WORKS | 2-column grids at ~190px per cell. |

**Rating: WORKS** -- No issues.

### 768px (iPad Mini / tablet portrait)

| Area | Status | Notes |
|------|--------|-------|
| Layout switch | PARTIAL | At exactly 768px, `useIsMobile` returns `false` (uses `< 768`), so the desktop 3-column layout activates. Content area = 768 - 240 (left) - 330 (right) = 198px for main content. This is critically narrow. |
| Content area | BROKEN | With `max-w-3xl` (768px) and margins eating 570px of sidebar, the actual content column is ~198px. Cards, grids, and text will be crushed. |
| Sidebars | BROKEN | Both sidebars render simultaneously. RightSidebar at 330px + LeftSidebar at 240px = 570px of fixed sidebars on a 768px screen. |
| BottomNav | N/A | Hidden on desktop. |

**Rating: BROKEN** -- The 768px breakpoint is the single biggest compatibility issue. Desktop layout activates too early, leaving almost no space for content. iPad users will see a broken layout.

### 1024px (iPad Pro / small laptop)

| Area | Status | Notes |
|------|--------|-------|
| Layout | PARTIAL | Content = 1024 - 240 - 330 = 454px. Still narrow but more usable. |
| Grids | PARTIAL | `md:grid-cols-3` columns at ~143px each. Tight for cards. |

**Rating: PARTIAL** -- Functional but cramped. No intermediate sidebar hiding.

### 1440px (Desktop)

| Area | Status | Notes |
|------|--------|-------|
| Layout | WORKS | Content = 1440 - 240 - 330 = 870px, capped by `max-w-3xl` (768px). Well centered. |
| Grids | WORKS | `md:grid-cols-3` = ~250px per column. Comfortable. |
| Sidebars | WORKS | Both sidebars visible with plenty of space. |
| Max-width | WORKS | Container capped at `1400px` (Tailwind 2xl). Content at 768px. No ultra-wide sprawl. |

**Rating: WORKS** -- Ideal layout.

---

## 4. Touch Targets

### Design token
```ts
minTouchTarget: 44  // DIMENSIONS.minTouchTarget = 44px
```

### Audit results

| Component | Touch target | Status |
|-----------|-------------|--------|
| BottomNav buttons | `minHeight: 44, minWidth: 44` | PASS |
| LeftSidebar nav items | `minHeight: 44` | PASS |
| RightSidebar links | `minHeight: 44` | PASS |
| MiCampoHoy "Ver" button | `minWidth: 44, minHeight: 44` | PASS |
| MiCampoHoy alert indicators | `minHeight: 44` | PASS |
| MiCampoHoy mission rows | `minHeight: 44` | PASS |
| MiCampoHoy CTA button | `minHeight: 52 (buttonPrimary)` | PASS |
| Mobile stats bar pills | `minHeight: 44` | PASS |
| Alerts "Marcar resuelta" button | `h-9 (36px)` via `size="sm"` | FAIL -- 36px < 44px |
| Alerts "Ver en mapa" link | No min-height set, relies on text size (~20px) | FAIL -- too small |
| Alerts "Resolver con mini-juego" | `px-3 py-1.5` ~ 30px height | FAIL -- too small |
| Button `size="default"` | `h-10 (40px)` | FAIL -- 40px < 44px |
| Button `size="sm"` | `h-9 (36px)` | FAIL -- 36px < 44px |
| SidebarTrigger | `h-7 w-7 (28px)` | FAIL -- 28px < 44px |
| Collapsible trigger | No explicit size, relies on content | FAIL |
| SidebarMenuButton default | `h-8 (32px)` | FAIL -- 32px < 44px |

**Summary**: Custom gamification components consistently meet 44px. shadcn/ui default Button sizes do NOT meet 44px. Alert action buttons are notably undersized.

---

## 5. Text Truncation & Overflow

### Well-handled
- Mission names in MiCampoHoy: `overflow: hidden, textOverflow: ellipsis, whiteSpace: nowrap` -- GOOD
- Leaderboard names: `truncate max-w-[80px]` -- GOOD
- Logro names: `truncate` and `line-clamp-1` -- GOOD
- Dashboard block titles: `truncate` -- GOOD
- Automation descriptions: `truncate md:whitespace-normal` -- GOOD (adapts by viewport)
- RightSidebar ranking names: `truncate` -- GOOD

### Missing truncation
- Alerts page `h1` title "Alertas" and subtitle -- safe (short strings)
- Alert `titulo` text in ParcelaAlertCard -- no truncation, relies on `min-w-0` + `flex-1`
- MisionesHub stat values (Racha, Vidas, Monedas, Logros) -- numeric, safe
- WeekStreak day labels -- single character, safe

**Summary**: Text truncation is well-implemented across the codebase. The `min-w-0` + `flex-1` pattern is correctly used in flex containers to prevent overflow.

---

## 6. Image Scaling

| Pattern | Usage | Status |
|---------|-------|--------|
| Icon images (`icon3d*`) | Fixed `width/height` via DIMENSIONS tokens (20/24/32px) | GOOD -- appropriate for icons |
| `object-cover` | Used on photo diagnosis images, report images, cover images | GOOD |
| `w-full` + `object-cover` | Report section images, cover images | GOOD |
| Map components | Fixed height (`150px`, `350px`, `450px`), responsive width | GOOD |
| PlantaGuardiana | Sized via `size` prop ("md"), contained | GOOD |

**Summary**: Images are well-handled. No oversized images without constraints.

---

## 7. Safe Areas (Notch / Dynamic Island)

### Current implementation
- `BottomNav` uses `className="safe-area-bottom"` -- BUT no CSS definition found for this class in any stylesheet. The class is NOT defined.
- `DIMENSIONS.safeAreaBottom = 34` exists in tokens but is only used in:
  - `GuidedTour.tsx` for bubble positioning
  - `NearMissToast.tsx` for toast padding
- **`index.html` viewport meta is missing `viewport-fit=cover`**, so `env(safe-area-inset-*)` values will always be 0.

### Missing
1. No `viewport-fit=cover` in meta viewport tag.
2. No CSS definition for `safe-area-bottom` class (it is used but never defined).
3. BottomNav does not use `env(safe-area-inset-bottom)` or `padding-bottom` with the safe area inset.
4. No `padding-top` for status bar / Dynamic Island on pages without a native header.

**Rating**: BROKEN on iPhones with notch/Dynamic Island. The BottomNav will be partially hidden behind the home indicator.

---

## 8. Orientation (Landscape)

### Analysis
- No `orientation` media queries found.
- Mobile layout uses `min-h-screen` and vertical flex columns -- these will stretch/shrink naturally.
- BottomNav is fixed at bottom with `height: 64px` -- visible in landscape.
- Main content has `paddingBottom: bottomNav + 16px` -- content scrollable above nav.
- At landscape on a phone (e.g., 667x375 on iPhone SE): `useIsMobile` checks width, so 667px < 768px = still mobile layout. Content area is plenty wide.
- At landscape on an iPad (e.g., 1024x768): Desktop layout activates. Content = 1024 - 570 = 454px. Tight but usable.

**Rating**: PARTIAL -- Works but not optimized. No landscape-specific adjustments.

---

## 9. Horizontal Scroll / Overflow Issues

### Potential problems
1. **Logros skeleton grid**: `grid-cols-4` without responsive prefix at 320px (288px usable / 4 = 72px per cell with gap). Likely causes overflow or extreme cramping during loading state.
2. **CompareTable**: Correctly hidden below `lg:` and shows tab-based mobile version instead. GOOD.
3. **MisionesHub stats row**: 4 stat groups + 3 dividers in `justify-around`. At 320px: functional but borderline.
4. **Landing page**: `max-width: 40vw` for hero content on desktop, switches to 100% on mobile. GOOD.

### Overflow prevention
- `overflow-hidden` used on card containers, map containers, progress bars.
- `overflow-x: clip` on ReportePublico. GOOD.
- No `overflow-x-auto` or horizontal scroll on main content containers.
- `flex-wrap` used on filter buttons and action rows. GOOD.

**Rating**: WORKS (with minor 320px edge case on Logros skeleton).

---

## 10. Consolidated Viewport Ratings

| Viewport | Width | Rating | Key Issues |
|----------|-------|--------|------------|
| iPhone SE | 320px | PARTIAL | MisionesHub stats row cramped; Logros skeleton `grid-cols-4` too tight |
| iPhone 14 | 375px | WORKS | No issues found |
| Pixel 7 | 412px | WORKS | No issues found |
| iPad Mini portrait | 768px | BROKEN | Desktop layout activates with only 198px for content between two sidebars (240+330=570px) |
| iPad Pro portrait | 1024px | PARTIAL | 454px content area is tight but functional |
| Desktop | 1440px | WORKS | Ideal layout, well-constrained with max-w-3xl |

---

## 11. Critical Issues (Priority Order)

### P0 -- Must Fix

1. **768px tablet breakpoint is BROKEN**
   - Desktop layout (both sidebars) activates at 768px, leaving only ~198px for content.
   - **Fix**: Either raise the desktop breakpoint to `1024px` or `1100px`, or add a tablet layout that hides the RightSidebar below `1024px` and collapses the LeftSidebar.

2. **Safe area support is non-functional**
   - `safe-area-bottom` CSS class is used but never defined.
   - `viewport-fit=cover` missing from meta tag.
   - **Fix**: Add `viewport-fit=cover` to meta viewport. Add CSS: `.safe-area-bottom { padding-bottom: env(safe-area-inset-bottom); }`. Apply safe area top padding to the status bar area.

### P1 -- Should Fix

3. **Touch targets below 44px on shadcn/ui Buttons**
   - `Button size="default"` = 40px, `size="sm"` = 36px.
   - Alert action buttons (Marcar resuelta, Ver en mapa, mini-juego) are all below 44px.
   - **Fix**: Override Button sizes: default=44px, sm=40px minimum. Add `min-height: 44px` to alert action links.

4. **Logros skeleton uses `grid-cols-4` without responsive prefix**
   - At 320px, 4 columns are too narrow.
   - **Fix**: Change to `grid-cols-2 md:grid-cols-4`.

### P2 -- Nice to Have

5. **No tablet-optimized layout**
   - Between 768-1024px there should be a transitional layout (sidebar collapsed or hidden, no right sidebar).

6. **Landscape mode not optimized**
   - No landscape-specific styles. Works but could be better.

7. **MisionesHub stats row at 320px**
   - 4 stats + dividers borderline at smallest viewport.
   - **Fix**: Consider `grid-cols-2` layout for stats on very small screens or remove dividers below 360px.

---

## 12. What Works Well

- **Design token system**: `DIMENSIONS.minTouchTarget = 44` is consistently applied on custom gamification components.
- **Flex-based layouts**: Cards and content use `flex: 1`, `min-w-0`, `shrink-0` patterns correctly to prevent overflow.
- **Text truncation**: Comprehensive use of `truncate`, `line-clamp`, `text-overflow: ellipsis` throughout.
- **Mobile-first content**: MiCampoHoy, MisionesHub, and BottomNav are designed mobile-first and work well at 375px+.
- **Pinch zoom enabled**: No anti-pattern of disabling user zoom.
- **Image handling**: `object-cover`, fixed icon dimensions, responsive map heights.
- **Wrap patterns**: `flex-wrap` on button groups and filter bars prevents horizontal overflow.
- **Responsive grids**: Most grids use `grid-cols-1 sm:grid-cols-2 md:grid-cols-3` progressive enhancement.
