# SmartGrow Page Registry

> Generated: 2026-03-30 by Agent 0A
> Source: `src/App.tsx` routes cross-referenced with `docs/MASTER_PLAN.md` feature triage

---

## Summary

| Metric | Count |
|--------|-------|
| **Total routes in App.tsx** | 37 (including redirects and wildcard) |
| **Actual page components** | 33 (excluding redirects) |
| **Redirect-only routes** | 4 (`/home`, `/dashboard`, `/sensors`, `/leafy`) |
| **KEEP** | 9 |
| **FIX** | 7 |
| **KILL** | 15 |
| **BUILD (no route yet)** | ~4-5 new features needed |
| **Target page count** | ~12 core screens |
| **Pages to remove/consolidate** | ~15 |
| **Pages using dark theme (getTheme/useAppStore)** | 9 of 33 |
| **Pages missing dark theme** | 24 of 33 |

---

## Classification Key

- **KEEP** -- Works and fits the "Guardian del Campo" narrative. No structural changes needed.
- **FIX** -- Exists but needs rework to fit the narrative, fix dark theme, or improve UX.
- **KILL** -- Does not serve the narrative. Remove, hide behind level gate, or consolidate into another page.
- **BUILD** -- Does not exist yet; must be created per Master Plan.
- **REDIRECT** -- Not a real page; just a redirect to another route.

---

## Public Pages (No Auth Required)

| # | Route | Component | File Path | Dark Theme? | Classification | Reason |
|---|-------|-----------|-----------|:-----------:|:--------------:|--------|
| 1 | `/` | `Landing` | `src/pages/Landing.tsx` | NO | **KEEP** | Marketing landing page. Required for acquisition funnel. |
| 2 | `/about` | `About` | `src/pages/About.tsx` | NO | **KEEP** | Company info page. Standard marketing need. |
| 3 | `/pricing` | `Pricing` | `src/pages/Pricing.tsx` | NO | **KEEP** | Pricing page. Required for conversion. |
| 4 | `/precios` | `Pricing` | `src/pages/Pricing.tsx` | NO | **KEEP** | Spanish alias for pricing. Same component. |
| 5 | `/contact` | `Contact` | `src/pages/Contact.tsx` | NO | **KEEP** | Contact form. Required. |
| 6 | `/privacy` | `Privacy` | `src/pages/Privacy.tsx` | NO | **KEEP** | Legal requirement. |
| 7 | `/auth` | `Auth` | `src/pages/Auth.tsx` | NO | **FIX** | Auth page works but needs dark theme. |

## Addon Upsell Pages (No Auth Required)

| # | Route | Component | File Path | Dark Theme? | Classification | Reason |
|---|-------|-----------|-----------|:-----------:|:--------------:|--------|
| 8 | `/addons/plots` | `PlotsAddon` | `src/pages/addons/PlotsAddon.tsx` | NO | **KILL** | Consolidate all 6 addon pages into single upgrade flow in Tienda. Fragments core experience. |
| 9 | `/addons/sensors` | `SensorsAddon` | `src/pages/addons/SensorsAddon.tsx` | NO | **KILL** | Same -- consolidate into Tienda upgrade section. |
| 10 | `/addons/highres` | `HighResAddon` | `src/pages/addons/HighResAddon.tsx` | NO | **KILL** | Same -- consolidate into Tienda upgrade section. |
| 11 | `/addons/integrations` | `IntegrationsAddon` | `src/pages/addons/IntegrationsAddon.tsx` | NO | **KILL** | Same -- consolidate into Tienda upgrade section. |
| 12 | `/addons/field-visits` | `FieldVisitsAddon` | `src/pages/addons/FieldVisitsAddon.tsx` | NO | **KILL** | Same -- consolidate into Tienda upgrade section. |
| 13 | `/addons/custom-hectares` | `CustomHectaresAddon` | `src/pages/addons/CustomHectaresAddon.tsx` | NO | **KILL** | Same -- consolidate into Tienda upgrade section. |

## Public Shared Views (No Auth Required)

| # | Route | Component | File Path | Dark Theme? | Classification | Reason |
|---|-------|-----------|-----------|:-----------:|:--------------:|--------|
| 14 | `/v/:shareToken` | `VistaCompartida` | `src/pages/VistaCompartida.tsx` | NO | **KILL** | Redesign as shareable achievement/report card, not full dashboard view. Consolidate with ReportePublico. |
| 15 | `/memoria/:shareToken` | `ReportePublico` | `src/pages/ReportePublico.tsx` | NO | **KILL** | Keep sharing mechanism but redesign as Monthly Harvest Report shareable card. |
| 16 | `/reporte/:shareToken` | `ReportePublico` | `src/pages/ReportePublico.tsx` | NO | **KILL** | Duplicate route for same component. Consolidate with above. |

## Redirect-Only Routes

| # | Route | Redirects To | Classification | Reason |
|---|-------|-------------|:--------------:|--------|
| R1 | `/home` | `/mi-campo` | **REDIRECT** | Legacy redirect. Keep until all references are cleaned. |
| R2 | `/dashboard` | `/mi-campo` | **REDIRECT** | Legacy redirect. Keep until all references are cleaned. |
| R3 | `/sensors` | `/integrations` | **REDIRECT** | Legacy redirect. Both target and redirect are KILL candidates. |
| R4 | `/leafy` | `/campo-ai` | **REDIRECT** | Legacy name redirect. Clean up per Master Plan. |

## Protected App Pages (Auth Required, Inside AppLayout)

| # | Route | Component | File Path | Dark Theme? | Classification | Reason |
|---|-------|-----------|-----------|:-----------:|:--------------:|--------|
| 17 | `/mi-campo` | `MiCampoHoy` | `src/pages/MiCampoHoy.tsx` | **YES** | **KEEP** | Home base. Daily patrol screen. Plant companion + stats + alerts. Core of the Guardian narrative. |
| 18 | `/explorar` | `Explorar` | `src/pages/Explorar.tsx` | **YES** | **FIX** | Currently vague gallery. Needs redesign as "Academy" learning path (Duolingo winding path). |
| 19 | `/misiones` | `MisionesHub` | `src/pages/MisionesHub.tsx` | **YES** | **KEEP** | Daily/weekly missions. Core engagement loop. |
| 20 | `/perfil` | `PerfilHub` | `src/pages/PerfilHub.tsx` | **YES** | **FIX** | Needs redesign as "Guardian's Journal" -- narrative timeline, not just stats. Add shareable monthly summary. |
| 21 | `/campo-ai` | `CampoAI` | `src/pages/CampoAI.tsx` | NO | **FIX** | AI assistant works but needs dark theme and tighter integration with Guardian narrative. |
| 22 | `/dashboard/:vistaId` | `DashboardRouter` | `src/components/dashboard-modular/DashboardRouter.tsx` | NO (child ModularDashboard has it) | **FIX** | Good architecture but should be embedded in existing pages (PerfilHub), not standalone route. |
| 23 | `/dashboard-legacy` | `DashboardLegacy` | `src/pages/Dashboard.tsx` | NO | **KILL** | Deprecated. Route still exists and wastes code. Delete page and route. |
| 24 | `/plots` | `Plots` | `src/pages/Plots.tsx` | NO | **KILL** | Enterprise feature. Fold essential plot data into MiCampoHoy or Explorar. |
| 25 | `/plots/:id` | `PlotDetail` | `src/pages/PlotDetail.tsx` | NO | **KILL** | Same -- fold into MiCampoHoy detail view. Too many standalone pages. |
| 26 | `/remote-sensing` | `RemoteSensing` | `src/pages/RemoteSensing.tsx` | NO | **KILL** | Satellite imagery should be accessible from MiCampoHoy or Explorar, not a standalone page. |
| 27 | `/automations` | `Automations` | `src/pages/Automations.tsx` | NO | **KILL** | Rule engine. No game integration. Should become Level 10+ "Strategy Lab" unlock, not standalone. |
| 28 | `/alerts` | `Alerts` | `src/pages/Alerts.tsx` | NO | **KEEP** | Alert management + mini-game launcher. "Defend the field" mechanic. Needs dark theme pass. |
| 29 | `/tasks` | `Tasks` | `src/pages/Tasks.tsx` | **YES** | **FIX** | Has dark theme. Should be folded into MisionesHub rather than being a separate page. |
| 30 | `/reports` | `Reports` | `src/pages/Reports.tsx` | NO | **KILL** | Legacy report generation. Replace with AI-generated Monthly Harvest Report. |
| 31 | `/finances` | `Finances` | `src/pages/Finances.tsx` | NO | **KILL** | Cost tracking fragments the experience. Hide behind level gate or move to Settings sub-section. |
| 32 | `/decision-history` | `DecisionHistory` | `src/pages/DecisionHistory.tsx` | NO | **KILL** | Enterprise audit log. Does not fit game narrative. Fold into PerfilHub timeline. |
| 33 | `/integrations` | `Integrations` | `src/pages/Integrations.tsx` | NO | **FIX** | Sensor/integration management. Needed but should be a section within Settings, not standalone. |
| 34 | `/settings` | `Settings` | `src/pages/Settings.tsx` | **YES** | **KEEP** | App settings. Required. Already has dark theme. |
| 35 | `/profile` | `Profile` | `src/pages/Profile.tsx` | NO | **KILL** | Duplicate of PerfilHub. Consolidate into PerfilHub (the gamified version). |
| 36 | `/logros` | `Logros` | `src/pages/Logros.tsx` | **YES** | **KEEP** | Achievement showcase. Meaningful badges tied to real farming skill. |
| 37 | `/leaderboard` | `Leaderboard` | `src/pages/Leaderboard.tsx` | **YES** | **KEEP** | Weekly competition. Social motivation. |
| 38 | `/tienda` | `Tienda` | `src/pages/Tienda.tsx` | **YES** | **FIX** | Shop exists but needs functional items (streak freezes, XP boosts). Cosmetics alone too shallow. |

## Protected Pages (Auth Required, Outside AppLayout)

| # | Route | Component | File Path | Dark Theme? | Classification | Reason |
|---|-------|-----------|-----------|:-----------:|:--------------:|--------|
| 39 | `/onboarding` | `Onboarding` | `src/pages/Onboarding.tsx` | NO | **FIX** | Exists but generic. Needs complete rewrite as structured 7-day hook sequence (Master Plan Section 5). |

## Wildcard / Error

| # | Route | Component | File Path | Dark Theme? | Classification | Reason |
|---|-------|-----------|-----------|:-----------:|:--------------:|--------|
| 40 | `*` | `NotFound` | `src/pages/NotFound.tsx` | NO | **KEEP** | 404 page. Required. Needs dark theme. |

---

## Orphan Files (Exist in src/pages but have NO route in App.tsx)

| File | Status | Action |
|------|--------|--------|
| `src/pages/LeafyChat.tsx` | Orphan -- `/leafy` redirects to `/campo-ai`, this file is never rendered | **KILL** -- Delete file. |
| `src/pages/ReporteEditor.tsx` | Orphan -- no route defined in App.tsx | **KILL** -- Verify if used elsewhere; if not, delete. |

---

## Dark Theme Status

**Pages WITH dark theme (9):**
MiCampoHoy, Explorar, MisionesHub, PerfilHub, Logros, Leaderboard, Tienda, Tasks, Settings

**Pages MISSING dark theme that need it (high priority):**
Alerts, CampoAI, Onboarding, Auth, NotFound

**Pages MISSING dark theme but are KILL candidates (low priority -- fix only if kept):**
Dashboard (legacy), Plots, PlotDetail, RemoteSensing, Automations, Reports, Finances, DecisionHistory, Integrations, Profile, all 6 addon pages, VistaCompartida, ReportePublico

**Public marketing pages (separate concern):**
Landing, About, Pricing, Contact, Privacy -- these may intentionally use a different (light) design for marketing purposes.

---

## Target Architecture (~12 Core Screens)

After executing the KEEP/FIX/KILL triage, the app should have approximately these core screens:

| # | Route | Page | Role in Narrative |
|---|-------|------|------------------|
| 1 | `/` | Landing | Marketing / acquisition |
| 2 | `/auth` | Auth | Login / signup |
| 3 | `/onboarding` | Onboarding (rebuilt) | 7-day hook sequence |
| 4 | `/mi-campo` | MiCampoHoy | Daily patrol -- HOME |
| 5 | `/explorar` | Explorar (rebuilt as Academy) | Learning path |
| 6 | `/misiones` | MisionesHub | Daily/weekly missions |
| 7 | `/perfil` | PerfilHub (rebuilt as Guardian's Journal) | Profile + narrative timeline |
| 8 | `/campo-ai` | CampoAI | AI assistant |
| 9 | `/alerts` | Alerts | Defend the field + mini-games |
| 10 | `/logros` | Logros | Achievement showcase |
| 11 | `/leaderboard` | Leaderboard | Weekly leagues |
| 12 | `/tienda` | Tienda (expanded) | Shop + upgrades + addon upsells |
| 13 | `/settings` | Settings (expanded) | Settings + integrations + finances sub-section |

Plus supporting routes: `/pricing`, `/about`, `/contact`, `/privacy`, `/v/:shareToken` (as card), `*` (404).

**Bottom Nav tabs (4):** Campo (`/mi-campo`), Explorar (`/explorar`), Misiones (`/misiones`), Perfil (`/perfil`)

---

## Action Items for V2 Cleanup

1. **Delete 2 orphan page files**: `LeafyChat.tsx`, `ReporteEditor.tsx`
2. **Delete 1 deprecated page**: `Dashboard.tsx` (legacy) + its route
3. **Remove 6 addon routes + pages**: Consolidate upsell into Tienda
4. **Remove 4 legacy redirects** once all internal links are updated
5. **Consolidate**: `Profile.tsx` into `PerfilHub.tsx`, `Integrations.tsx` into `Settings.tsx`
6. **Hide behind level gate**: `Automations.tsx`, `Finances.tsx`
7. **Replace**: `Reports.tsx` with AI Monthly Harvest Report system
8. **Fold into other pages**: `Plots.tsx`/`PlotDetail.tsx` into MiCampoHoy, `DecisionHistory.tsx` into PerfilHub, `RemoteSensing.tsx` into MiCampoHoy/Explorar
9. **Dark theme pass**: Apply `getTheme()` to all 5 high-priority pages (Alerts, CampoAI, Onboarding, Auth, NotFound)
10. **Redesign share views**: `VistaCompartida` and `ReportePublico` as shareable achievement/report cards
