# Registry: Styles & Design System

> Generated 2026-03-30 by Agent 0E

## Summary

SmartGrow uses a **dual-theme system** with three styling layers that coexist:

1. **CSS Custom Properties** (HSL-based, shadcn/ui pattern) defined in `src/index.css` -- powers Tailwind utilities via `hsl(var(--token))`.
2. **`src/lib/theme.ts`** -- a separate TS-only DARK/LIGHT object used by gamification pages (Duolingo layout) with direct hex values.
3. **Tailwind Config** (`tailwind.config.ts`) -- extends colors/shadows/animations/fonts; references both CSS vars and hardcoded SmartGrow hex values.

There are also **two additional CSS files** for the landing page and report scrollytelling, plus a GlassSurface CSS module. The project uses **31 Microsoft Fluent Emoji 3D icons** as PNGs.

**Key concern:** 111 source files contain hardcoded hex/rgb color values instead of using theme tokens. Many are in the Duolingo-style gamification layer (`#58CC02`, `#45A700`, etc.) and the data-visualization/colormap layer (scientific color ramps). These are currently not tokenized.

---

## 1. Theme Colors (DARK vs LIGHT)

File: `src/lib/theme.ts`

| Token            | DARK                        | LIGHT                       | Purpose                |
|------------------|-----------------------------|-----------------------------|------------------------|
| `bg`             | `#131F24`                   | `#F0F3F5`                   | Page background        |
| `card`           | `#1B2B36`                   | `#FFFFFF`                   | Card surface           |
| `border`         | `#233845`                   | `#E2E8F0`                   | Card/component border  |
| `nav`            | `#0D1A1F`                   | `#FFFFFF`                   | Navigation bar bg      |
| `text`           | `#FFFFFF`                   | `#1A202C`                   | Primary text           |
| `textSecondary`  | `#8BA4B2`                   | `#64748B`                   | Secondary text         |
| `textMuted`      | `#4A5C64`                   | `#94A3B8`                   | Muted/tertiary text    |
| `pill`           | `rgba(255,255,255,0.06)`    | `rgba(0,0,0,0.05)`         | Pill/badge background  |

Type: `ThemeColors` (exported). Consumed via `getTheme(mode)`.

Used in 8 pages/components: `Tienda`, `Leaderboard`, `Logros`, `AppLayout`, `PerfilHub`, `MisionesHub`, `Explorar`, `MiCampoHoy`.

---

## 2. CSS Custom Properties (index.css)

File: `src/index.css` -- `:root` layer

### shadcn/ui HSL Tokens

| Variable                   | HSL Value            | Approx Hex   | Role                    |
|----------------------------|----------------------|--------------|-------------------------|
| `--background`             | `84 33% 97%`        | `#f8faf5`    | Page bg (light)         |
| `--foreground`             | `0 0% 10%`          | `#1a1a1a`    | Default text            |
| `--card`                   | `0 0% 100%`         | `#ffffff`    | Card bg                 |
| `--card-foreground`        | `0 0% 10%`          | `#1a1a1a`    | Card text               |
| `--primary`                | `123 46% 34%`       | `#2e7d32`    | Brand green (dark)      |
| `--primary-foreground`     | `0 0% 100%`         | `#ffffff`    | Text on primary         |
| `--secondary`              | `122 39% 49%`       | `#4caf50`    | Brand green (medium)    |
| `--secondary-foreground`   | `0 0% 100%`         | `#ffffff`    | Text on secondary       |
| `--accent`                 | `88 59% 63%`        | `#a6d96a`    | Lima accent             |
| `--accent-foreground`      | `0 0% 10%`          | `#1a1a1a`    | Text on accent          |
| `--muted`                  | `125 40% 94%`       | `#e8f5e9`    | Muted bg                |
| `--muted-foreground`       | `0 0% 29%`          | `#4a4a4a`    | Muted text              |
| `--destructive`            | `0 84% 60%`         | `#ef4444`    | Error/destructive       |
| `--success`                | `122 39% 49%`       | `#4caf50`    | Success indicator       |
| `--warning`                | `45 100% 51%`       | `#ffbf00`    | Warning indicator       |
| `--info`                   | `210 80% 50%`       | `#2563eb`    | Info indicator          |
| `--border`                 | `125 40% 94%`       | `#e8f5e9`    | Border default          |
| `--ring`                   | `123 46% 34%`       | `#2e7d32`    | Focus ring              |
| `--radius`                 | `0.75rem`           | --           | Border radius base      |
| `--section-dark`           | `124 55% 24%`       | `#1b5e20`    | Dark section bg         |
| `--section-dark-foreground`| `84 33% 97%`        | `#f8faf5`    | Text on dark section    |

### Sidebar Tokens

| Variable                       | HSL Value         | Role                    |
|--------------------------------|-------------------|-------------------------|
| `--sidebar-background`         | `124 55% 24%`     | Sidebar bg (#1b5e20)   |
| `--sidebar-foreground`         | `0 0% 100%`       | Sidebar text (white)    |
| `--sidebar-primary`            | `88 59% 63%`      | Sidebar active (#a6d96a)|
| `--sidebar-accent`             | `124 40% 30%`     | Sidebar hover           |
| `--sidebar-border`             | `124 30% 32%`     | Sidebar divider         |
| `--sidebar-ring`               | `88 59% 63%`      | Sidebar focus ring      |

### Chart Tokens

| Variable      | HSL Value         | Approx Hex   |
|---------------|-------------------|--------------|
| `--chart-1`   | `123 46% 34%`     | `#2e7d32`    |
| `--chart-2`   | `122 39% 49%`     | `#4caf50`    |
| `--chart-3`   | `88 59% 63%`      | `#a6d96a`    |
| `--chart-4`   | `210 80% 50%`     | `#2563eb`    |
| `--chart-5`   | `45 100% 51%`     | `#ffbf00`    |

### SmartGrow Unified Design Tokens (CSS vars, raw hex)

| Variable             | Value                              | Purpose                     |
|----------------------|------------------------------------|-----------------------------|
| `--sg-primary`       | `#2e7d32`                          | Primary green               |
| `--sg-primary-dark`  | `#1b5e20`                          | Dark green                  |
| `--sg-secondary`     | `#4caf50`                          | Secondary green             |
| `--sg-accent`        | `#a6d96a`                          | Lima green                  |
| `--sg-accent-warm`   | `#c8a96e`                          | Warm gold accent            |
| `--sg-bg`            | `#f8faf5`                          | Background                  |
| `--sg-surface`       | `#faf8f5`                          | Surface                     |
| `--sg-surface-dim`   | `#f0ebe3`                          | Dimmed surface              |
| `--sg-card`          | `#ffffff`                          | Card                        |
| `--sg-card-border`   | `rgba(200, 169, 110, 0.12)`       | Card border (gold tint)     |
| `--sg-text`          | `#1a1a1a`                          | Primary text                |
| `--sg-text-muted`    | `#6b7c6b`                          | Muted text                  |
| `--sg-danger`        | `#c44536`                          | Danger                      |
| `--sg-warning`       | `#d4973b`                          | Warning                     |
| `--sg-info`          | `#2563eb`                          | Info                        |
| `--sg-glass-bg`      | `rgba(255, 253, 248, 0.55)`       | Glassmorphism bg            |
| `--sg-glass-border`  | `rgba(200, 169, 110, 0.12)`       | Glassmorphism border        |
| `--sg-glass-blur`    | `24px`                             | Glassmorphism blur          |
| `--sg-font-serif`    | `DM Serif Display, Georgia, serif` | Heading font                |
| `--sg-font-sans`     | `Plus Jakarta Sans, DM Sans, ...`  | Body font                   |
| `--sg-font-mono`     | `JetBrains Mono, ui-monospace, ...`| Data/code font              |

---

## 3. Tailwind Config Customizations

File: `tailwind.config.ts`

### Dark Mode

- Strategy: `class` (toggled via `.dark` class on root)

### Font Families

| Utility        | Stack                                                         | Usage             |
|----------------|---------------------------------------------------------------|-------------------|
| `font-serif`   | DM Serif Display, Georgia, Times New Roman, serif             | Headings          |
| `font-sans`    | Plus Jakarta Sans, DM Sans, -apple-system, sans-serif         | Body text         |
| `font-codec`   | Roboto, sans-serif                                            | Special text      |
| `font-heading` | DM Serif Display, Georgia, serif                              | Heading alias     |
| `font-body`    | Plus Jakarta Sans, DM Sans, system-ui, sans-serif             | Body alias        |
| `font-data`    | JetBrains Mono, ui-monospace, monospace                       | Data/numbers      |

### Custom Colors (Tailwind utilities)

**shadcn colors** (via CSS vars): `border`, `input`, `ring`, `background`, `foreground`, `primary`, `secondary`, `destructive`, `muted`, `accent`, `popover`, `card`, `sidebar.*`, `chart.*`, `success`, `warning`, `info`, `section-dark`, `pdf-button`, `excel-button`.

**SmartGrow palette** (hardcoded hex in config):

| Utility             | Value      |
|----------------------|-----------|
| `smartgrow-50`       | `#f8faf5` |
| `smartgrow-100`      | `#e8f5e9` |
| `smartgrow-200`      | `#c8e6c9` |
| `smartgrow-300`      | `#a6d96a` |
| `smartgrow-400`      | `#66bb6a` |
| `smartgrow-500`      | `#4caf50` |
| `smartgrow-600`      | `#2e7d32` |
| `smartgrow-700`      | `#1b5e20` |
| `smartgrow-800`      | `#0d3f13` |
| `smartgrow-900`      | `#082b0d` |
| `sg-accent`          | `#a6d96a` |
| `sg-accent-warm`     | `#c8a96e` |
| `sg-cream`           | `#faf7f0` |
| `sg-surface`         | `#faf8f5` |
| `sg-surface-dim`     | `#f0ebe3` |
| `sg-text`            | `#1a1a1a` |
| `sg-text-muted`      | `#6b7c6b` |
| `sg-danger`          | `#c44536` |
| `sg-warning`         | `#d4973b` |
| `sg-info`            | `#2563eb` |

### Custom Spacing

| Utility  | Value       |
|----------|-------------|
| `4.5`    | `1.125rem`  |

### Border Radius

| Utility    | Value                       |
|------------|------------------------------|
| `rounded-lg` | `var(--radius)` (0.75rem) |
| `rounded-md` | `calc(var(--radius) - 4px)` |
| `rounded-sm` | `calc(var(--radius) - 8px)` |

### Box Shadows

| Utility           | Value                                                                 |
|-------------------|-----------------------------------------------------------------------|
| `shadow-card`     | `0 1px 3px rgba(0,0,0,0.06), 0 6px 16px rgba(0,0,0,0.04)`          |
| `shadow-card-hover` | `0 4px 12px rgba(46,125,50,0.1), 0 12px 32px rgba(0,0,0,0.06)`   |
| `shadow-earth`    | `0 2px 8px rgba(46,125,50,0.08)`                                     |
| `shadow-earth-lg` | `0 8px 32px rgba(46,125,50,0.12)`                                    |
| `shadow-notion`   | `0 25px 80px rgba(0,0,0,0.06)`                                       |
| `shadow-notion-sm`| `0 8px 30px rgba(0,0,0,0.04)`                                        |

### Keyframes & Animations

| Animation Name         | Duration | Easing                          | Purpose                   |
|------------------------|----------|----------------------------------|---------------------------|
| `accordion-down`       | 0.2s     | ease-out                         | Accordion open            |
| `accordion-up`         | 0.2s     | ease-out                         | Accordion close           |
| `fade-in`              | 0.3s     | ease-out                         | General fade enter        |
| `fade-out`             | 0.3s     | ease-out                         | General fade exit         |
| `scale-in`             | 0.2s     | ease-out                         | Scale entrance            |
| `slide-up`             | 0.4s     | ease-out backwards               | Slide up entrance         |
| `slide-out-left`       | 0.35s    | cubic-bezier(0.55,0,1,0.45)      | Page exit left            |
| `slide-out-right`      | 0.35s    | cubic-bezier(0.55,0,1,0.45)      | Page exit right           |
| `slide-in-left`        | 0.45s    | cubic-bezier(0.22,1,0.36,1)      | Page enter left           |
| `slide-in-right`       | 0.45s    | cubic-bezier(0.22,1,0.36,1)      | Page enter right          |
| `smartgrow-toast-in`   | 0.3s     | ease-out                         | Toast notification enter  |
| `smartgrow-toast-out`  | 0.2s     | ease-in forwards                 | Toast notification exit   |

### Tailwind Plugins

- `tailwindcss-animate`
- `@tailwindcss/typography`

---

## 4. 3D Icon Inventory (31 icons)

File: `src/assets/icons/index.ts`
Source: Microsoft Fluent Emoji 3D (MIT License)

| Export Name         | File Name                  | Visual Meaning          |
|---------------------|----------------------------|-------------------------|
| `icon3dFire`        | `fire_3d.png`              | Streak / hot            |
| `icon3dHeart`       | `red_heart_3d.png`         | Lives / hearts          |
| `icon3dCoin`        | `coin_3d.png`              | Currency / coins        |
| `icon3dStar`        | `glowing_star_3d.png`      | XP / rating             |
| `icon3dTrophy`      | `trophy_3d.png`            | Achievement / win       |
| `icon3dShield`      | `shield_3d.png`            | Protection / defense    |
| `icon3dBolt`        | `high_voltage_3d.png`      | Energy / power          |
| `icon3dWarning`     | `warning_3d.png`           | Alert / caution         |
| `icon3dSeedling`    | `seedling_3d.png`          | Growth / planting       |
| `icon3dSwords`      | `crossed_swords_3d.png`    | Battle / challenge      |
| `icon3dTarget`      | `direct_hit_3d.png`        | Mission target          |
| `icon3dShop`        | `shopping_bags_3d.png`     | Store / tienda          |
| `icon3dGear`        | `gear_3d.png`              | Settings                |
| `icon3dChart`       | `bar_chart_3d.png`         | Statistics / data       |
| `icon3dCompass`     | `compass_3d.png`           | Explore / navigation    |
| `icon3dHouse`       | `house_3d.png`             | Home / campo            |
| `icon3dProfile`     | `bust_in_silhouette_3d.png`| User profile            |
| `icon3dBell`        | `bell_3d.png`              | Notifications           |
| `icon3dSatellite`   | `satellite_3d.png`         | Remote sensing          |
| `icon3dRobot`       | `robot_3d.png`             | AI / automation         |
| `icon3dMap`         | `world_map_3d.png`         | World / map             |
| `icon3dMoney`       | `money_bag_3d.png`         | Finances / money        |
| `icon3dCheck`       | `check_mark_button_3d.png` | Complete / done         |
| `icon3dPlug`        | `plug_3d.png`              | Integrations            |
| `icon3dMemo`        | `memo_3d.png`              | Reports / notes         |
| `icon3dParty`       | `party_popper_3d.png`      | Celebration             |
| `icon3dRocket`      | `rocket_3d.png`            | Launch / progress       |
| `icon3dDroplet`     | `droplet_3d.png`           | Water / irrigation      |
| `icon3dBug`         | `bug_3d.png`               | Pest / bug              |
| `icon3dThermometer` | `thermometer_3d.png`       | Temperature             |
| `icon3dLocked`      | `locked_3d.png`            | Locked / premium        |

---

## 5. CSS Files and Their Purpose

### `src/index.css`
**Role:** Global stylesheet. Entry point for Tailwind directives (`@tailwind base/components/utilities`).
- Defines all CSS custom properties (`:root` layer)
- Custom scrollbar styling (green tint)
- Base body/heading font families
- Grain overlay utility (`.grain-overlay::before`)
- Topographic lines background pattern (`.topo-lines`)
- Stagger entrance animation (`.rs-animate`)
- Gradient animation (`.animate-gradient`)
- Reduced motion media query
- Leaflet popup/control overrides (`.smartgrow-popup`)
- Sonner toast custom styles (`.smartgrow-sonner-toast`, error/warning/info variants)
- Toast progress bar animation
- Shimmer keyframes

### `src/App.css`
**Role:** Vite scaffold leftover. Contains default `#root` centering, `.logo` hover effects, and `.read-the-docs` color. **Likely dead code** -- not actively used by the SmartGrow UI.

### `src/styles/scroll-animations.css`
**Role:** Scrollytelling design system for report/memoria pages ("Editorial Agricola de Lujo").
- Imports Google Fonts: Playfair Display, DM Sans, JetBrains Mono
- Editorial overrides scoped to `.reporte-page`
- Glass panel variants: `.glass-panel`, `.glass-panel-elevated`, `.glass-panel-sm`, `.glass-panel-dark`, `.glass-panel-accent`, `.glass-panel-warning`
- Splash screen animations (logo, text, bar, pulse)
- Hero gradient shift animation
- Scroll indicator bounce
- CTA hover glow effect
- Leaf bounce ambient animation
- Portada (cover) entrance animations
- Gauge circle rotation
- Report page base styling
- Block section sticky-peel layout
- Gold accent line motif
- Mono number utility (`.sg-mono`)

### `src/styles/landing-scroll.css`
**Role:** Landing page styles ("Mission Control x Observatory" dark theme).
- Self-contained dark palette: `#09090b` bg, `#fafafa` light sections, `#58CC02` brand green
- Loader with progress bar
- Fixed header with light/dark mode transitions
- Hero overlay with vignettes and word-by-word entrance animation
- Scroll indicator pulse animation
- Scroll sections with parallax positioning
- Stats grid with separator lines
- CTA section with Duolingo-style buttons (3D press: `box-shadow: 0 5px 0 #45A700`)
- Footer (dark)
- Full mobile responsive overrides (`@media max-width: 768px`)

### `src/components/ui/GlassSurface.css`
**Role:** Glassmorphism component styles.
- `.glass-surface` base layout
- `.glass-surface__filter` for SVG blur filter
- `.glass-surface--svg` for browsers supporting SVG filters (with `color-mix` inset shadows)
- `.glass-surface--fallback` for Safari/Firefox (`backdrop-filter: blur(16px)`)

---

## 6. Hardcoded Color Violations

**111 source files** contain hardcoded hex or rgb() color values in TypeScript/JSX rather than theme tokens.

### Severity: HIGH -- Gamification / Duolingo UI Colors (19 files)

The Duolingo-inspired button/UI colors are hardcoded everywhere:

| Color     | Shadow    | Usage                                    |
|-----------|-----------|------------------------------------------|
| `#58CC02` | `#45A700` | Primary green button (Duo style)         |
| `#FFC800` | `#D4A800` | Gold/yellow button                       |
| `#FF86D0` | `#D46AAE` | Pink button                              |
| `#1CB0F6` | --        | Blue accent                              |
| `#CE82FF` | --        | Purple accent                            |
| `#FF4B4B` | --        | Red accent                               |

Files affected: `Auth.tsx`, `Header.tsx`, `XPBar.tsx`, `MissionCard.tsx`, `Leaderboard.tsx`, `Tienda.tsx`, `MisionesHub.tsx`, `Explorar.tsx`, `PerfilHub.tsx`, `MiCampoHoy.tsx`, `BottomNav.tsx`, `LeftSidebar.tsx`, `RightSidebar.tsx`, `AppLayout.tsx`, `CorazonesDisplay.tsx`, `AlertBriefingCard.tsx`, `Pricing.tsx`, `landing-scroll.css`.

### Severity: MEDIUM -- Data Visualization / Colormaps (5 files)

Scientific color ramps for NDVI/NDMI/EVI etc. are hardcoded hex arrays. This is somewhat expected for data-viz but could be centralized.

Files: `indexConfig.ts`, `colormaps.ts`, `SatelliteOverlayMap.tsx`, `QuadrantMap.tsx`, `GridHeatmapMap.tsx`.

### Severity: MEDIUM -- SmartGrow brand colors used as raw hex (30+ files)

Many components use `#2e7d32`, `#1b5e20`, `#a6d96a`, `#faf8f5`, `#e8f5e9` etc. directly instead of the `smartgrow-*` Tailwind utilities or CSS vars.

Examples: `Automations.tsx`, `Dashboard.tsx`, `Finances.tsx`, `Profile.tsx`, `RemoteSensing.tsx`, `Contact.tsx`, etc.

### Severity: LOW -- Report/Reporte layer

Uses `var(--sg-*)` CSS custom properties consistently. Good pattern.

### Severity: LOW -- Glass effects

`GlassSurface.tsx` and `.css` use rgba() values for glass effects. These are visual effects, not semantic colors.

---

## 7. Font Usage

### Declared Font Stacks

| Purpose     | Font                              | Defined In                         |
|-------------|-----------------------------------|------------------------------------|
| **Headings** | DM Serif Display                 | index.css base, tailwind font-serif/heading, --sg-font-serif |
| **Body**     | Plus Jakarta Sans                | index.css body, tailwind font-sans/body, --sg-font-sans |
| **Body alt** | DM Sans                         | Fallback in sans stack, landing page primary |
| **Data**     | JetBrains Mono                  | tailwind font-data, --sg-font-mono |
| **Editorial**| Playfair Display                 | scroll-animations.css, landing-scroll.css |
| **System**   | Roboto                          | tailwind font-codec (appears unused) |

### Google Fonts Loaded

- `scroll-animations.css`: Playfair Display (400,700,900), DM Sans (400-700), JetBrains Mono (400,700)
- Main app: DM Serif Display, Plus Jakarta Sans (loaded via HTML `<link>` or bundler, not visible in CSS)

### Font Family Inconsistencies

- `UpgradeModal.tsx` uses inline `-apple-system, 'Segoe UI', sans-serif` and `'Playfair Display', Georgia, serif` instead of CSS vars.
- `Landing.tsx` overrides `document.body.style.fontFamily` directly.
- `ReportePublico.tsx` uses inline `fontFamily: "'DM Sans', sans-serif"`.
- Landing CSS uses `!important` on font-family to force DM Sans.

---

## 8. Shadow Patterns

### Tailwind Utility Shadows (via config)

| Name           | Pattern                                                       | Semantic             |
|----------------|---------------------------------------------------------------|----------------------|
| `shadow-card`  | Low diffuse + medium spread                                    | Default card         |
| `shadow-card-hover` | Green-tinted + larger spread                              | Card hover state     |
| `shadow-earth` | Small green tint                                               | Subtle elevation     |
| `shadow-earth-lg` | Large green tint                                            | High elevation       |
| `shadow-notion` | Very large diffuse                                            | Notion-style panel   |
| `shadow-notion-sm` | Medium diffuse                                             | Notion-style small   |

### Duolingo 3D Button Shadow Pattern

Used in ~20 files for the "press down" tactile button effect:
```
default:  box-shadow: 0 Npx 0 <darker-shade>
:active:  transform: translateY(Npx); box-shadow: 0 0 0 transparent
```
Common values: `0 3px 0`, `0 4px 0`, `0 5px 0`.

### Glass Panel Shadows (scroll-animations.css)

```css
.glass-panel:          0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.03)
.glass-panel-elevated: 0 4px 6px rgba(0,0,0,0.04), 0 16px 48px rgba(0,0,0,0.06)
```

### Inline Shadows in Components

Many components define `boxShadow` inline (e.g., `DashboardBlock.tsx`, `GraficaTemporalBlock.tsx`, `CampoCompanion.tsx`, `AchievementToast.tsx`, `LevelUpCelebration.tsx`). These are not tokenized.

---

## 9. Animation & Transition Patterns

### CSS Keyframe Animations (in CSS files)

| Animation                 | File                  | Duration     | Description                              |
|---------------------------|-----------------------|--------------|------------------------------------------|
| `sg-fade-up`             | index.css              | 0.4s         | Staggered entrance (rs-animate)          |
| `gradient`               | index.css              | 3s infinite  | Background gradient shift                |
| `shimmer`                | index.css              | --           | Loading shimmer                          |
| `smartgrow-toast-progress`| index.css             | linear       | Toast auto-dismiss bar                   |
| `splash-logo`            | scroll-animations.css  | --           | Splash logo entrance                     |
| `splash-text`            | scroll-animations.css  | --           | Splash text entrance                     |
| `splash-bar`             | scroll-animations.css  | --           | Splash progress bar                      |
| `splash-pulse`           | scroll-animations.css  | 2s infinite  | Splash icon pulse                        |
| `hero-gradient-shift`    | scroll-animations.css  | 8s infinite  | Hero ambient gradient                    |
| `scroll-bounce`          | scroll-animations.css  | 2.5s infinite| Scroll indicator bounce                  |
| `cta-glow`               | scroll-animations.css  | 2s infinite  | CTA hover glow                           |
| `leaf-bounce`            | scroll-animations.css  | 2s infinite  | Ambient leaf bounce                      |
| `portada-fade-in`        | scroll-animations.css  | --           | Cover page entrance                      |
| `portada-title-in`       | scroll-animations.css  | --           | Cover title entrance                     |
| `gold-line-in`           | scroll-animations.css  | --           | Gold line reveal                         |
| `lpWordUp`               | landing-scroll.css     | 0.8s         | Hero word entrance                       |
| `lpScrollPulse`          | landing-scroll.css     | 2.5s infinite| Scroll indicator pulse                   |
| `lpPulse`                | landing-scroll.css     | 2.5s infinite| Proof dot pulse                          |

### Tailwind Animation Utilities (from config)

12 named animations available via `animate-*` classes (see Section 3 above).

### Common Transition Values in Components

- `transition-all duration-200` -- general hover
- `transition-colors duration-200` -- color changes
- `transition: transform 0.3s ease` -- scale hover
- `transition: all 150ms ease` -- Duolingo buttons
- `transition: all 300ms ease` -- header state changes

### Reduced Motion

`index.css` includes `@media (prefers-reduced-motion: reduce)` that forces all animations/transitions to 0.01ms.

---

## 10. Design Tokens Gap Analysis

### What IS tokenized

- SmartGrow brand greens (via CSS vars + Tailwind smartgrow-* scale)
- shadcn semantic colors (primary, secondary, destructive, muted, accent)
- Sidebar colors
- Chart colors
- Glass effect properties
- Font stacks (3 families in CSS vars)
- Border radius (base + computed md/sm)
- 6 box-shadow presets

### What is NOT tokenized (should be)

| Gap                         | Current State                                          | Impact |
|-----------------------------|--------------------------------------------------------|--------|
| Duolingo button colors      | Hardcoded `#58CC02`/`#45A700` in 19+ files             | High   |
| Duolingo button shadow depth| Hardcoded `0 Npx 0 <color>` everywhere                 | High   |
| Dark theme (DARK object)    | Only in `theme.ts`, not in CSS vars or Tailwind        | Medium |
| Spacing scale               | Only `4.5` added; no systematic scale documented       | Low    |
| Typography scale            | No `text-*` size token overrides; uses Tailwind defaults| Low    |
| Data-viz colormaps          | Scattered across `indexConfig.ts` and `colormaps.ts`   | Low    |
| z-index scale               | No token system; values are ad-hoc (800, 9999, etc.)  | Low    |
| Transition durations        | No tokens; each component picks its own timing         | Low    |

### Recommendation Priority

1. **Create a Duolingo color token map** (`--duo-green`, `--duo-green-shadow`, `--duo-gold`, etc.) and use it across gamification files.
2. **Integrate DARK/LIGHT theme.ts into CSS custom properties** so Tailwind `.dark` class can drive the Duolingo layout too.
3. **Centralize inline boxShadow values** into Tailwind shadow presets or CSS vars.
4. **Remove `src/App.css`** (dead Vite scaffold code).
5. **Audit z-index values** and create a layering token system.

---

## Appendix: File Index

| File                                    | Purpose                                   |
|-----------------------------------------|-------------------------------------------|
| `src/lib/theme.ts`                      | DARK/LIGHT theme constants (TS)          |
| `src/index.css`                         | Global CSS, all `:root` custom properties|
| `tailwind.config.ts`                    | Tailwind extensions                      |
| `src/assets/icons/index.ts`            | 3D icon barrel export (31 icons)         |
| `src/App.css`                           | Dead Vite scaffold (removable)           |
| `src/styles/scroll-animations.css`     | Report/scrollytelling design system      |
| `src/styles/landing-scroll.css`        | Landing page dark theme styles           |
| `src/components/ui/GlassSurface.css`   | Glassmorphism component styles           |
| `src/config/indexConfig.ts`            | Vegetation index color configs           |
| `src/lib/colormaps.ts`                 | Scientific color ramp definitions        |
