# SmartGrow Icon System Specification

> Generated 2026-03-31 by Agent X13 (Icon System Architect)

---

## Overview

SmartGrow uses **three icon sources** that serve different purposes. This document defines when to use each, size rules, import patterns, and cleanup actions.

| Source | Count | Total Size | Purpose |
|--------|-------|------------|---------|
| Microsoft Fluent Emoji 3D (PNG) | 31 assets | ~934 KB | Gamification, achievements, rewards, emotional feedback |
| Lucide React (SVG tree-shaken) | ~75 unique icons | ~0 KB (inline SVG) | Navigation, UI actions, form elements, status indicators |
| Unicode Emoji (text) | ~40 unique uses | 0 KB | Narrative text, chat messages, toast descriptions, console logs |

---

## 1. When to Use Each Icon Source

### 3D Microsoft Fluent Icons (`icon3d*`)

**Use for:** Gamification surfaces, achievements, rewards, shop items, celebration moments, and any context where visual delight and emotional engagement matter.

**Specific contexts:**
- Sidebar navigation icons (Home, Explore, Missions, Shop, Profile, Leaderboard, Achievements)
- HUD status indicators (fire/streak, heart/lives, coin/currency, star/XP, bolt/energy)
- Achievement badges and trophy displays
- Store/Tienda item categories
- Level-up celebrations and reward screens
- Feature cards on gamification pages (MiCampoHoy, Explorar, MisionesHub, PerfilHub, Logros, Leaderboard, Tienda)

**Never use for:** Form controls, inline text, loading states, close buttons, or any place where a sharp vector icon is more legible at small sizes.

### Lucide React Icons

**Use for:** Utility UI elements, navigation chrome, form controls, status indicators, action buttons, and any context that requires crisp vector rendering at small sizes.

**Specific contexts:**
- Close/dismiss buttons (`X`)
- Loading spinners (`Loader2`)
- Form field icons (`Search`, `MapPin`, `Upload`, `Mail`, `Lock`, `Eye`, `EyeOff`)
- Navigation arrows (`ArrowLeft`, `ArrowRight`, `ChevronLeft`, `ChevronRight`)
- Action buttons (`Plus`, `Trash2`, `Pencil`, `Download`, `Send`, `Share2`)
- Status indicators (`AlertTriangle`, `CheckCircle2`, `Info`, `Clock`)
- Data visualization labels (`TrendingUp`, `TrendingDown`, `BarChart3`, `Activity`)
- Toggle controls (`Sun`, `Moon`, `EyeOff`, `Eye`)
- Domain-specific utility icons (`Leaf`, `Sprout`, `Satellite`, `Droplet`, `Thermometer`, `Brain`)

**Never use for:** Gamification reward displays, celebration screens, or any place where a 3D rendered icon adds emotional weight.

### Unicode Emoji

**Use for:** Narrative text, chat/WhatsApp messages, toast notification descriptions, console logs, and data labels in seed scripts.

**Specific contexts:**
- PlantaGuardiana speech bubbles (`plantaEmotionEngine.ts`)
- WhatsApp alert messages and webhook responses (`send-whatsapp-alert`, `whatsapp-webhook`, `weekly-summary`)
- Toast notification descriptions (inline with text, e.g., "+50 XP . coins +20 . heart +1")
- Mini-game titles and result text (`MiniGameModal.tsx`, `JuegoRiego.tsx`, `JuegoPlaga.tsx`)
- Daily spin wheel labels (`xpConfig.ts`)
- Report data labels (`useGenerarReporte.ts`)
- Console log prefixes in scripts

**Never use for:** Primary UI icons, navigation items, or any surface where a 3D or Lucide icon should be used instead. Emoji render inconsistently across platforms and should only appear in text flow.

---

## 2. Size Rules

| Context | Size | CSS Class / Style | Examples |
|---------|------|-------------------|----------|
| **Navigation** | 24px | `w-6 h-6` / `width: 24` | Sidebar items, bottom nav, header actions |
| **Content** | 32px | `w-8 h-8` / `width: 32` | Card headers, stat indicators, list items |
| **Feature** | 48px | `w-12 h-12` / `width: 48` | Feature cards, empty states, page headers |
| **Celebration** | 64px | `w-16 h-16` / `width: 64` | Level-up modal, achievement unlock, reward claim |

### Lucide-Specific Sizing

Lucide icons should use the `size` prop for consistency:

```tsx
// Navigation
<Leaf size={24} />

// Content/inline
<AlertTriangle size={20} />

// Small inline (badges, pills)
<Check size={16} />
```

### 3D Icon Sizing

3D icons are PNGs and should always use explicit width/height to avoid layout shift:

```tsx
<img src={icon3dTrophy} alt="Trophy" width={48} height={48} className="w-12 h-12" />
```

---

## 3. Import Patterns

### 3D Icons — Always import from barrel file

```tsx
// CORRECT: import from barrel
import { icon3dFire, icon3dCoin, icon3dTrophy } from '@/assets/icons';

// WRONG: direct file import
import fire from '@/assets/icons/fire_3d.png';
```

### Lucide Icons — Named imports, tree-shaken

```tsx
// CORRECT: destructured named imports
import { Leaf, AlertTriangle, Loader2 } from 'lucide-react';

// WRONG: default import
import Leaf from 'lucide-react/dist/esm/icons/leaf';
```

### Emoji — Inline in strings only

```tsx
// CORRECT: inline in text content
toast({ title: 'Mini-juego completado!', description: `+${xp} XP . coins +${coins}` });

// WRONG: emoji as a standalone UI icon
<span className="text-3xl">trophy</span>  // Use icon3dTrophy instead
```

---

## 4. Current 3D Icon Inventory (31 icons)

### Actively Used (27 icons)

| Export | File | Size | Usage Count | Primary Context |
|--------|------|------|-------------|-----------------|
| `icon3dTrophy` | `trophy_3d.png` | 31.2 KB | 11 | Achievements, leaderboard, rewards |
| `icon3dFire` | `fire_3d.png` | 26.2 KB | 10 | Streaks, HUD |
| `icon3dCoin` | `coin_3d.png` | 34.7 KB | 8 | Currency, shop, economy |
| `icon3dHeart` | `red_heart_3d.png` | 28.7 KB | 7 | Lives system, HUD |
| `icon3dShop` | `shopping_bags_3d.png` | 27.4 KB | 7 | Tienda/store |
| `icon3dStar` | `glowing_star_3d.png` | 27.5 KB | 5 | XP, ratings |
| `icon3dCheck` | `check_mark_button_3d.png` | 33.3 KB | 5 | Completion states |
| `icon3dBolt` | `high_voltage_3d.png` | 15.2 KB | 5 | Energy, power-ups |
| `icon3dProfile` | `bust_in_silhouette_3d.png` | 27.6 KB | 3 | User profile, sidebar |
| `icon3dBell` | `bell_3d.png` | 25.2 KB | 3 | Notifications |
| `icon3dTarget` | `direct_hit_3d.png` | **14 B** | 2 | Missions (BROKEN FILE) |
| `icon3dSeedling` | `seedling_3d.png` | 24.7 KB | 2 | Growth, planting |
| `icon3dParty` | `party_popper_3d.png` | 41.5 KB | 2 | Celebrations |
| `icon3dMemo` | `memo_3d.png` | 29.9 KB | 2 | Reports |
| `icon3dHouse` | `house_3d.png` | 42.0 KB | 2 | Home/campo |
| `icon3dGear` | `gear_3d.png` | 39.0 KB | 2 | Settings |
| `icon3dCompass` | `compass_3d.png` | 57.0 KB | 2 | Explore |
| `icon3dChart` | `bar_chart_3d.png` | 37.7 KB | 2 | Statistics |
| `icon3dThermometer` | `thermometer_3d.png` | 30.4 KB | 1 | Temperature |
| `icon3dSwords` | `crossed_swords_3d.png` | 31.6 KB | 1 | Challenges |
| `icon3dSatellite` | `satellite_3d.png` | 36.5 KB | 1 | Remote sensing |
| `icon3dRobot` | `robot_3d.png` | 42.3 KB | 1 | AI features |
| `icon3dPlug` | `plug_3d.png` | **14 B** | 1 | Integrations (BROKEN FILE) |
| `icon3dMoney` | `money_bag_3d.png` | 33.3 KB | 1 | Finances |
| `icon3dMap` | `world_map_3d.png` | 46.6 KB | 1 | World map |
| `icon3dDroplet` | `droplet_3d.png` | 19.1 KB | 1 | Irrigation |
| `icon3dBug` | `bug_3d.png` | 28.8 KB | 1 | Pests |

### Orphaned Icons (4 icons, not imported anywhere outside index.ts)

| Export | File | Size | Recommendation |
|--------|------|------|----------------|
| `icon3dShield` | `shield_3d.png` | 29.3 KB | **KEEP** -- needed for escudo/shield power-up in Tienda |
| `icon3dWarning` | `warning_3d.png` | 21.6 KB | **KEEP** -- needed for alert severity display |
| `icon3dRocket` | `rocket_3d.png` | 35.4 KB | **KEEP** -- useful for onboarding/launch screens |
| `icon3dLocked` | `locked_3d.png` | 29.6 KB | **KEEP** -- needed for locked achievements and premium gates |

> Note: All 4 "orphaned" icons map to concepts that exist in the codebase but currently use Lucide equivalents or emoji. As gamification matures, these will be needed. Total cost is 115.9 KB -- not worth removing.

---

## 5. Critical Issues

### BROKEN FILES (14 bytes each -- corrupted or placeholder)

| File | Export | Action Required |
|------|--------|-----------------|
| `direct_hit_3d.png` | `icon3dTarget` | **RE-DOWNLOAD** from Microsoft Fluent Emoji repo. Used in 2 components. |
| `plug_3d.png` | `icon3dPlug` | **RE-DOWNLOAD** from Microsoft Fluent Emoji repo. Used in 1 component. |

These 14-byte files will render as broken images. Source: [microsoft/fluentui-emoji](https://github.com/microsoft/fluentui-emoji) > `assets/Direct hit/3D/direct_hit_3d.png` and `assets/Electric plug/3D/electric_plug_3d.png`.

### Inconsistent Emoji vs 3D Usage

Several components use emoji where 3D icons exist:

| Location | Current (emoji) | Should Be (3D icon) |
|----------|-----------------|---------------------|
| `Tienda.tsx` shop items | `icono: "trophy"` | `icon3dTrophy` |
| `Tienda.tsx` power-ups | `icono: "shield"` | `icon3dShield` |
| `MisionesHub.tsx` level display | `{l.icono \|\| 'trophy'}` | `icon3dTrophy` / level-specific 3D icon |
| `LevelUpCelebration.tsx` | emoji `trophy`, `sparkles` | `icon3dTrophy`, `icon3dParty` |
| `RuletaDiaria.tsx` | emoji `seedling`, `sparkles` | `icon3dSeedling`, `icon3dStar` |
| `xpConfig.ts` spin rewards | emoji `bolt`, `heart`, `shield`, `money` | Corresponding `icon3d*` imports |

---

## 6. Lucide Icon Inventory (Top 20 by Usage)

| Icon | Import Count | Context |
|------|-------------|---------|
| `MapPin` | 10 | Plot locations, maps, onboarding |
| `CheckCircle2` | 10 | Success states, completion |
| `Leaf` | 8 | Brand identity, navigation, CTA |
| `AlertTriangle` | 6 | Warnings, error states |
| `Loader2` | 6 | Loading spinners |
| `TrendingUp` | 6 | Growth indicators, stats |
| `ArrowLeft` | 6 | Back navigation |
| `Lock` | 5 | Premium gates, auth |
| `Plus` | 5 | Add actions |
| `Upload` | 4 | File upload |
| `Sprout` | 4 | Brand, reports, toaster |
| `MessageCircle` | 4 | Chat, WhatsApp, contact |
| `ChevronRight` | 4 | Navigation, disclosure |
| `ArrowRight` | 4 | Forward navigation, CTA |
| `Zap` | 3 | Energy, power, integrations |
| `Trash2` | 3 | Delete actions |
| `Target` | 3 | Missions, goals |
| `Satellite` | 3 | Remote sensing |
| `Clock` | 3 | Time, history |
| `X` | 2 | Close/dismiss |

---

## 7. Missing Icons to Add

### 3D Icons (from Fluent Emoji repo)

| Suggested Export | File | Rationale |
|------------------|------|-----------|
| `icon3dSun` | `sun_3d.png` | Weather display, light theme toggle |
| `icon3dMoon` | `crescent_moon_3d.png` | Dark theme toggle |
| `icon3dWater` | `water_wave_3d.png` | Irrigation game, water management |
| `icon3dCrown` | `crown_3d.png` | Leaderboard #1 position (currently uses Lucide `Crown`) |
| `icon3dMedal` | `sports_medal_3d.png` | Achievement tiers (silver, bronze) |
| `icon3dSparkles` | `sparkles_3d.png` | General delight, upgrade prompts |
| `icon3dCalendar` | `calendar_3d.png` | Streak calendar, scheduling |
| `icon3dMagnifyingGlass` | `magnifying_glass_3d.png` | Search/explore feature header |

### Priority: Add `crown_3d.png` and `sparkles_3d.png` first -- these are used in multiple gamification surfaces currently falling back to Lucide or emoji.

---

## 8. Bundle Size Strategy

### Current State

- 31 PNG files totaling **934 KB** (uncompressed)
- 2 broken files (28 bytes total, rendering nothing)
- Largest file: `compass_3d.png` at 57 KB
- All imported via Vite `import` -- tree-shaking works per-icon

### Recommendation: Keep Individual Imports (No Sprite Sheet)

**Rationale:**
1. Vite already handles code-splitting -- unused icons are not bundled
2. A sprite sheet would force loading ALL icons on first page load (~934 KB)
3. The barrel file (`index.ts`) means consumers only pull what they destructure
4. HTTP/2 multiplexing eliminates the "too many requests" concern for individual files
5. Average icon size is ~30 KB -- acceptable for individual assets

### Optimization Actions

| Action | Savings | Priority |
|--------|---------|----------|
| Run all PNGs through `pngquant --quality=65-80` | ~40-50% (~400 KB) | HIGH |
| Convert to WebP with PNG fallback | ~60-70% (~560 KB) | MEDIUM |
| Fix 2 broken files (re-download) | Fixes broken UI | HIGH |
| Lazy-load celebration icons (`party`, `rocket`) | Defers ~77 KB | LOW |

### Estimated Post-Optimization Bundle

| Format | Total Size |
|--------|------------|
| Current PNGs | ~934 KB |
| After pngquant | ~500 KB |
| After WebP conversion | ~300 KB |

---

## 9. Design Token Integration

### Proposed Icon Size Tokens

Add to `tailwind.config.ts` or as CSS custom properties:

```css
:root {
  --icon-nav: 24px;
  --icon-content: 32px;
  --icon-feature: 48px;
  --icon-celebration: 64px;
}
```

### Proposed Tailwind Utility Classes

```js
// tailwind.config.ts extend
theme: {
  extend: {
    width: {
      'icon-nav': '24px',
      'icon-content': '32px',
      'icon-feature': '48px',
      'icon-celebration': '64px',
    },
    height: {
      'icon-nav': '24px',
      'icon-content': '32px',
      'icon-feature': '48px',
      'icon-celebration': '64px',
    },
  }
}
```

---

## 10. Summary Checklist

- [ ] **Fix broken files:** Re-download `direct_hit_3d.png` and `plug_3d.png` from Fluent Emoji repo
- [ ] **Compress PNGs:** Run `pngquant --quality=65-80 --ext .png --force src/assets/icons/*.png`
- [ ] **Add missing icons:** `crown_3d.png`, `sparkles_3d.png` at minimum
- [ ] **Replace emoji with 3D icons** in Tienda, LevelUpCelebration, RuletaDiaria, and MisionesHub
- [ ] **Standardize sizes** across all components using the 24/32/48/64 size scale
- [ ] **Add icon size tokens** to Tailwind config
- [ ] **Audit icon sizes in components:** Fix the inconsistencies noted in Master Plan (stats cards 32px vs sidebar 20px vs bottom nav 28px)
- [ ] **Consider WebP conversion** as a follow-up optimization pass

---

## Appendix: File Reference

| File | Purpose |
|------|---------|
| `src/assets/icons/index.ts` | Barrel export for all 31 3D icons |
| `src/assets/icons/*.png` | Individual 3D icon PNG files |
| `tailwind.config.ts` | Where icon size tokens should be added |
| `src/components/layout/LeftSidebar.tsx` | Primary navigation icon consumer |
| `src/components/layout/BottomNav.tsx` | Mobile navigation icon consumer |
| `src/pages/Logros.tsx` | Achievement icon consumer |
| `src/pages/Tienda.tsx` | Shop icon consumer (emoji->3D migration needed) |
| `src/components/gamificacion/LevelUpCelebration.tsx` | Celebration icon consumer (emoji->3D migration needed) |
