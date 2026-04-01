# SmartGrow Accessibility Audit Report (WCAG 2.1 AA)

**Agent:** N10 -- Accessibility Auditor
**Date:** 2026-03-31
**Scope:** MiCampoHoy, Explorar, Alerts, BottomNav, LeftSidebar, tokens.ts, theme.ts

---

## 1. Color Contrast Analysis

Contrast ratios computed using the WCAG relative-luminance formula.

### 1.1 DARK Mode

| Combination | Foreground | Background | Ratio | Min Required | Result |
|---|---|---|---|---|---|
| text on bg | `#FFFFFF` | `#131F24` | **15.4:1** | 4.5:1 | PASS |
| textSecondary on bg | `#8BA4B2` | `#131F24` | **5.6:1** | 4.5:1 | PASS |
| textSecondary on card | `#8BA4B2` | `#1B2B36` | **4.5:1** | 4.5:1 | BORDERLINE PASS |
| textMuted on bg | `#4A5C64` | `#131F24` | **2.5:1** | 4.5:1 | **FAIL** |
| textMuted on card | `#4A5C64` | `#1B2B36` | **2.0:1** | 4.5:1 | **FAIL** |
| BRAND.green on bg | `#58CC02` | `#131F24` | **7.5:1** | 4.5:1 | PASS |
| BRAND.green on card | `#58CC02` | `#1B2B36` | **6.1:1** | 4.5:1 | PASS |
| BRAND.gold on card | `#FFC800` | `#1B2B36` | **9.4:1** | 4.5:1 | PASS |
| BRAND.orange on bg | `#FF9600` | `#131F24` | **6.7:1** | 4.5:1 | PASS |
| BRAND.blue on bg | `#1CB0F6` | `#131F24` | **6.8:1** | 4.5:1 | PASS |
| ALERT_SEVERITY.alta on bg | `#FF6B35` | `#131F24` | **5.3:1** | 3.0:1 (large) | PASS |
| ALERT_SEVERITY.media on bg | `#FFB800` | `#131F24` | **8.4:1** | 3.0:1 (large) | PASS |

### 1.2 LIGHT Mode

| Combination | Foreground | Background | Ratio | Min Required | Result |
|---|---|---|---|---|---|
| text on bg | `#1A202C` | `#F0F3F5` | **12.9:1** | 4.5:1 | PASS |
| text on card | `#1A202C` | `#FFFFFF` | **14.7:1** | 4.5:1 | PASS |
| textSecondary on bg | `#64748B` | `#F0F3F5` | **4.6:1** | 4.5:1 | PASS |
| textSecondary on card | `#64748B` | `#FFFFFF` | **5.0:1** | 4.5:1 | PASS |
| textMuted on bg | `#94A3B8` | `#F0F3F5` | **2.5:1** | 4.5:1 | **FAIL** |
| textMuted on card | `#94A3B8` | `#FFFFFF` | **2.8:1** | 4.5:1 | **FAIL** |
| BRAND.green on bg | `#58CC02` | `#F0F3F5` | **2.5:1** | 4.5:1 | **FAIL** |
| BRAND.green on card | `#58CC02` | `#FFFFFF` | **2.7:1** | 4.5:1 | **FAIL** |

### Contrast Issues

#### ISSUE C-01: `textMuted` fails contrast in BOTH themes
- **Severity:** CRITICAL
- **WCAG:** 1.4.3 Contrast (Minimum)
- **Files:** `src/lib/theme.ts`, `src/lib/tokens.ts`
- **Details:** `textMuted` (`#4A5C64` dark / `#94A3B8` light) is used for body-size text in mission progress labels (MiCampoHoy line 346), week-streak day labels (line 110), empty-state text (line 379), alert descriptions (Alerts line 124), and BottomNav inactive labels (line 49). All fail the 4.5:1 minimum.
- **Fix:** Darken light-mode muted to `#6B7C8D` (~4.5:1 on white). Lighten dark-mode muted to `#6B8290` (~3.8:1, passing for large text) or `#7A9BA8` (~4.5:1 for body text). Alternatively, restrict `textMuted` to decorative/non-essential text only and promote informational text to `textSecondary`.

#### ISSUE C-02: `BRAND.green` (#58CC02) fails contrast on light backgrounds
- **Severity:** CRITICAL
- **WCAG:** 1.4.3 Contrast (Minimum)
- **Files:** `src/lib/tokens.ts`
- **Details:** Green text on `#FFFFFF` card or `#F0F3F5` bg yields only ~2.5-2.7:1. Used for: BottomNav active labels, "Ver alertas" link text, XP badge text (Alerts line 144), "Todas completadas" text (MiCampoHoy line 490), LeftSidebar active nav labels (line 62).
- **Fix:** Use `#3E8E01` (darker green, ~4.7:1 on white) for text-on-light. Keep `#58CC02` for backgrounds/fills (buttons, badges, progress bars) where text is white.

#### ISSUE C-03: `textSecondary` on dark card is borderline
- **Severity:** WARNING
- **WCAG:** 1.4.3 Contrast (Minimum)
- **Details:** `#8BA4B2` on `#1B2B36` yields exactly ~4.5:1 -- technically passing but at risk of failing on some screens/calibrations.
- **Fix:** Lighten `textSecondary` to `#95B0BD` for a more comfortable 5:1 ratio.

---

## 2. Interactive Elements

#### ISSUE I-01: No `aria-label` on navigation buttons
- **Severity:** CRITICAL
- **WCAG:** 4.1.2 Name, Role, Value
- **Files:** `src/components/layout/BottomNav.tsx` (line 28-53), `src/components/layout/LeftSidebar.tsx` (line 45-66)
- **Details:** Navigation buttons use only an `<img alt="">` (decorative) and a visible label `<span>`. While the visible text helps sighted users, `<button>` elements need an accessible name. The `<img alt="">` is correct for decorative icons, but the button's accessible name relies entirely on the `<span>` text child. This is acceptable for screen readers that read button children, but some assistive tech may not associate the span correctly since the button has no explicit `aria-label`.
- **Fix:** Add `aria-label={tab.label}` to each `<button>` in BottomNav and LeftSidebar, or wrap the label in a semantic element.

#### ISSUE I-02: Clickable Card/div elements lack button semantics
- **Severity:** CRITICAL
- **WCAG:** 4.1.2 Name, Role, Value; 2.1.1 Keyboard
- **Files:** `src/pages/MiCampoHoy.tsx` (line 215 -- "Estado del campo" card with `onClick`), line 277 (`<span onClick>` "Ver todas"), line 291 (mission `<div onClick>`)
- **Details:** Multiple `<div>` and `<span>` elements have `onClick` handlers but no `role="button"`, `tabIndex={0}`, or `onKeyDown` handler. They are invisible to keyboard users and screen readers.
- **Fix:** Replace clickable `<div>`/`<span>` with `<button>` elements, or add `role="button"` + `tabIndex={0}` + `onKeyDown` (Enter/Space).

#### ISSUE I-03: Alerts "Ver en mapa" and "Resolver con mini-juego" buttons lack `aria-label`
- **Severity:** WARNING
- **WCAG:** 4.1.2 Name, Role, Value
- **File:** `src/pages/Alerts.tsx` (lines 129, 151-163)
- **Details:** Bare `<button>` elements with text content -- they do have text children which is acceptable. However, the "Ver en mapa" button's context (which alert it refers to) is ambiguous for screen readers.
- **Fix:** Add `aria-label={`Ver ${alert.titulo} en mapa`}` to give unique accessible names.

#### ISSUE I-04: Touch targets on some interactive elements may be undersized
- **Severity:** WARNING
- **WCAG:** 2.5.5 Target Size (Enhanced) / 2.5.8 Target Size (Minimum)
- **Files:** `src/pages/Alerts.tsx` -- filter buttons use `size="sm"` (shadcn `h-8` = 32px), "Marcar resuelta" button is `size="sm"`, "+15 XP" badges.
- **Details:** While `DIMENSIONS.minTouchTarget = 44` is used in BottomNav and LeftSidebar, the Alerts page filter buttons and action buttons use shadcn's small variant (~32px height), falling below the 44px minimum.
- **Fix:** Override shadcn `size="sm"` to ensure `min-height: 44px` or use a custom size.

#### ISSUE I-05: No visible focus indicators on custom buttons
- **Severity:** CRITICAL
- **WCAG:** 2.4.7 Focus Visible
- **Files:** `src/pages/MiCampoHoy.tsx` (all `motion.button` elements), `src/pages/Explorar.tsx` (node buttons), `src/components/layout/BottomNav.tsx`, `src/components/layout/LeftSidebar.tsx`
- **Details:** All custom `motion.button` and `<button>` elements use inline styles with no `:focus-visible` outline. The global CSS may include Tailwind's `outline-none` resets. Keyboard users cannot see which element is focused.
- **Fix:** Add a global focus-visible style: `button:focus-visible, [role="button"]:focus-visible { outline: 2px solid #58CC02; outline-offset: 2px; }` in `index.css`. Or add `className="focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2"` to each button.

---

## 3. Screen Reader Support

#### ISSUE S-01: Progress bars lack ARIA attributes
- **Severity:** CRITICAL
- **WCAG:** 4.1.2 Name, Role, Value
- **Files:** `src/pages/MiCampoHoy.tsx` (lines 333-345 mission progress, lines 479-488 daily missions progress), `src/pages/Explorar.tsx` (lines 110-131 topic progress)
- **Details:** Progress bars are plain `<div>` elements with width-based visual indication. No `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, or `aria-label` is present anywhere in the codebase (confirmed via grep).
- **Fix:** Add to each progress bar container:
  ```
  role="progressbar"
  aria-valuenow={currentValue}
  aria-valuemin={0}
  aria-valuemax={maxValue}
  aria-label="descriptive label"
  ```

#### ISSUE S-02: Decorative icons inconsistently marked
- **Severity:** WARNING
- **WCAG:** 1.1.1 Non-text Content
- **Files:** `src/pages/MiCampoHoy.tsx`, `src/pages/Explorar.tsx`, `src/components/layout/LeftSidebar.tsx`
- **Details:** Most `<img>` icons correctly use `alt=""` to mark them as decorative. However, in Explorar.tsx, completed/locked node icons use descriptive alt text (`alt="completado"`, `alt="bloqueado"`) while the current node icon uses `alt=""`. This is actually correct behavior -- the status icons are informative. Lucide icons in Alerts.tsx (AlertTriangle, ExternalLink, etc.) have no `aria-hidden="true"`, so screen readers may announce them as images.
- **Fix:** Add `aria-hidden="true"` to Lucide icon components that are paired with text labels. For standalone icons, add an `aria-label`.

#### ISSUE S-03: Emoji used as meaningful content without text alternatives
- **Severity:** WARNING
- **WCAG:** 1.1.1 Non-text Content
- **Files:** `src/pages/MiCampoHoy.tsx` (lines 68-71 time greeting emojis, line 108 checkmark, lines 232/239/261 alert status emojis, line 454 coin emoji, line 501 robot emoji)
- **Details:** Emojis like `🔴`, `🟡`, `🟢`, `✓`, `💰`, `🤖` convey meaning (severity levels, completion status, currency, AI). Screen readers may or may not read them correctly depending on platform.
- **Fix:** Wrap meaningful emojis in `<span role="img" aria-label="description">`. For the alert status dots, use `<span role="img" aria-label="critica">🔴</span>`.

#### ISSUE S-04: MiniGameModal dialog structure not verified
- **Severity:** WARNING
- **WCAG:** 4.1.2 Name, Role, Value
- **File:** `src/components/minijuegos/MiniGameModal.tsx` (referenced but not in audit scope)
- **Details:** The modal is invoked from Alerts.tsx. Could not verify if it uses `role="dialog"`, `aria-modal="true"`, or proper focus trapping.
- **Fix:** Verify MiniGameModal uses a proper dialog pattern (e.g., Radix Dialog or equivalent).

---

## 4. Motion and Animation

#### ISSUE M-01: CSS `prefers-reduced-motion` partially implemented
- **Severity:** WARNING
- **WCAG:** 2.3.3 Animation from Interactions
- **Files:** `src/index.css` (line 190), `src/lib/gsap.ts` (line 8), `src/components/tutorial/GuidedTour.tsx` (line 96)
- **Details:** `index.css` includes a global `@media (prefers-reduced-motion: reduce)` that sets `animation-duration: 0.01ms` and `transition-duration: 0.01ms`. This handles CSS animations. However, Framer Motion animations (used extensively in MiCampoHoy, Explorar, Alerts, BottomNav, LeftSidebar) are JavaScript-driven and NOT affected by this CSS rule.
- **Fix:** Use Framer Motion's `useReducedMotion()` hook globally. In the layout wrapper or App component:
  ```tsx
  import { useReducedMotion } from 'framer-motion';
  const shouldReduce = useReducedMotion();
  // Pass to MotionConfig or disable animations conditionally
  ```
  Or wrap the app in `<MotionConfig reducedMotion="user">` to automatically respect the OS preference.

#### ISSUE M-02: Infinite pulse animation on Explorar current node
- **Severity:** SUGGESTION
- **WCAG:** 2.2.2 Pause, Stop, Hide
- **File:** `src/pages/Explorar.tsx` (lines 219-235)
- **Details:** The "current" learning node has `repeat: Infinity` scale and boxShadow animation. While subtle, it runs indefinitely with no way to pause.
- **Fix:** Respect reduced motion. If `useReducedMotion()` returns true, set `animate` to a static value.

#### ISSUE M-03: Infinite fire icon bounce on MiCampoHoy
- **Severity:** SUGGESTION
- **WCAG:** 2.2.2 Pause, Stop, Hide
- **File:** `src/pages/MiCampoHoy.tsx` (lines 437-439)
- **Details:** `icon3dFire` has `animate={{ scale: [1, 1.15, 1] }}` with `repeat: Infinity`.
- **Fix:** Same as M-02 -- disable when reduced motion is preferred.

---

## 5. Language and Semantics

#### ISSUE L-01: `lang` attribute is `"es"` instead of `"es-MX"`
- **Severity:** SUGGESTION
- **WCAG:** 3.1.1 Language of Page
- **File:** `index.html` (line 2)
- **Details:** `<html lang="es">` is set. While `"es"` is valid, the app targets Mexican Spanish users (CAETEC pilot in Mexico). Using `"es-MX"` enables screen readers to use region-appropriate pronunciation.
- **Fix:** Change to `<html lang="es-MX">`.

#### ISSUE L-02: Abbreviations not explained (XP, NDVI)
- **Severity:** SUGGESTION
- **WCAG:** 3.1.4 Abbreviations
- **Files:** `src/pages/MiCampoHoy.tsx` (XP used in badges/counters), `src/pages/Alerts.tsx` (NDVI/NDMI in index references)
- **Details:** "XP" (Experience Points) is used without expansion. "NDVI" and "NDMI" appear in satellite analysis context without explanation. First-time users and screen reader users may not understand these.
- **Fix:** Use `<abbr title="Puntos de Experiencia">XP</abbr>` on first occurrence per page, or add a tooltip/glossary.

---

## 6. Additional Findings

#### ISSUE A-01: No skip-to-content link
- **Severity:** WARNING
- **WCAG:** 2.4.1 Bypass Blocks
- **Files:** Layout components (LeftSidebar, BottomNav)
- **Details:** There is no "Skip to main content" link for keyboard users to bypass the sidebar navigation.
- **Fix:** Add a visually-hidden skip link as the first focusable element: `<a href="#main-content" class="sr-only focus:not-sr-only">Ir al contenido principal</a>`.

#### ISSUE A-02: Page headings not using semantic HTML
- **Severity:** WARNING
- **WCAG:** 1.3.1 Info and Relationships
- **Files:** `src/pages/MiCampoHoy.tsx` -- section titles use `<p>` elements with styled font-weight/size rather than `<h1>`-`<h6>`. `src/pages/Alerts.tsx` uses `<h1>` (line 287), `<h2>` (lines 328, 363), and `<h3>` (line 97) correctly.
- **Details:** MiCampoHoy has no semantic headings at all. "Buenos dias, Guardian" (line 173), "Estado del campo" (line 217), "Misiones del dia" (line 275), "Alertas urgentes" (line 512) are all `<p>` tags.
- **Fix:** Use `<h1>` for the greeting, `<h2>` for each section title. This gives screen reader users a page outline to navigate.

#### ISSUE A-03: `<nav>` landmark used correctly in BottomNav/LeftSidebar but not labeled
- **Severity:** SUGGESTION
- **WCAG:** 4.1.2 Name, Role, Value
- **Files:** `src/components/layout/BottomNav.tsx` (line 23), `src/components/layout/LeftSidebar.tsx` (line 41)
- **Details:** Both components use `<nav>` which is correct. However, when a page has multiple `<nav>` landmarks, each should have a unique `aria-label` to distinguish them.
- **Fix:** Add `aria-label="Navegacion principal"` to LeftSidebar's `<nav>` and `aria-label="Navegacion rapida"` to BottomNav's `<nav>`.

---

## Summary

| Severity | Count |
|---|---|
| CRITICAL | 5 |
| WARNING | 7 |
| SUGGESTION | 5 |
| **Total** | **17** |

### Critical Issues (must fix for WCAG 2.1 AA compliance)

1. **C-01** -- `textMuted` color fails contrast in both themes (2.0-2.5:1 vs 4.5:1 required)
2. **C-02** -- `BRAND.green` text fails contrast on light backgrounds (2.5:1 vs 4.5:1 required)
3. **I-02** -- Clickable divs/spans lack keyboard accessibility and ARIA roles
4. **I-05** -- No visible focus indicators on custom buttons
5. **S-01** -- Progress bars have no ARIA attributes (invisible to screen readers)

### Top Priority Fixes

1. Adjust `textMuted` colors in `src/lib/theme.ts` and `src/lib/tokens.ts`
2. Create a `BRAND.greenText` variant (`#3E8E01`) for text-on-light in `src/lib/tokens.ts`
3. Replace clickable `<div>`/`<span>` with `<button>` in `src/pages/MiCampoHoy.tsx`
4. Add global `focus-visible` outline in `src/index.css`
5. Add `role="progressbar"` + ARIA to all progress bar divs
6. Wrap app in `<MotionConfig reducedMotion="user">` for Framer Motion
