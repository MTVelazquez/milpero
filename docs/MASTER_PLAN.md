# SmartGrow Master Plan

> The single blueprint for transforming SmartGrow from a scattered feature collection into a cohesive, retention-driven agricultural game.
>
> Compiled: 2026-03-30
> Sources: 7 specialist research agents + codebase audit + design audit + gamification architecture report

---

## Table of Contents

1. [Diagnosis: What Is Wrong With SmartGrow Right Now](#1-diagnosis)
2. [The Narrative: One Story, Not Three Apps](#2-the-narrative)
3. [Retention Stack: The Compounding Engine](#3-retention-stack)
4. [Feature Triage: Keep, Fix, Kill, Build](#4-feature-triage)
5. [The 7-Day Hook: Onboarding That Creates Addicts](#5-the-7-day-hook)
6. [Mini-Game Strategy](#6-mini-game-strategy)
7. [Design System Fix: The Definitive Token Spec](#7-design-system-fix)
8. [Implementation Order: The Build Sequence](#8-implementation-order)

---

## 1. DIAGNOSIS

### What SmartGrow IS Right Now

SmartGrow is a React + Vite + Supabase agricultural platform that underwent a rapid "gamification transformation" (commits `2a125aa`, `6595663`, `63cc8f8`). The result is a system with genuine ambition but critical structural debt.

**By the numbers** (source: App Audit Agent):
- 35 pages routed
- 34 custom hooks
- 18 gamification components
- 5 mini-games
- 7 new database tables
- 16 edge functions
- 4 layout components (sidebar, bottom nav, header, HUD)

### What Is Working

1. **Gamification type system is complete.** `src/types/gamificacion.ts` defines clean types for progression, achievements, missions, events, economy, and mini-games. This is solid infrastructure.

2. **XP and level system is wired.** 5 levels (Novato through Maestro), XP amounts per action, coin economy, hearts system. The `xpConfig.ts` file is well-structured.

3. **PlantaGuardiana emotion engine works.** 7 emotional states driven by real context (hearts, streaks, time of day, alerts). The `plantaEmotionEngine.ts` is genuinely clever -- it maps the companion's mood to the user's engagement state.

4. **Narrative engine exists.** Spanish-language narrative templates for health, streaks, NDVI changes, greetings, companion messages. This is the voice of the app.

5. **Dark theme implemented on core game pages.** MiCampoHoy, Explorar, MisionesHub, PerfilHub, Logros, Leaderboard, Tienda, Alerts all use `getTheme()`.

6. **Mini-games connect to real alerts.** `mapAlertToGame()` maps alert types to mini-game types (irrigation alert triggers Riego game, pest alert triggers Plaga game). This is the right architecture.

7. **Database schema is sensible.** RLS policies on all tables. Progression, achievements, missions, events, leaderboard, economy -- all have proper table structures with appropriate access controls.

### What Is Broken (The Debt)

#### CRITICAL: Orphaned Code
- **`useGenerarMemoriaAI`** -- 269 lines, fully implemented, zero references anywhere in the codebase. Complete AI memory report generation that nobody can access. (Source: App Audit)
- **`CampoCompanion.tsx`** -- Defined but likely not rendered in current layout. (Source: App Audit)
- **`HealthPlant.tsx`** -- Defined but not found in grep results. (Source: App Audit)

#### CRITICAL: Identity Crisis
The app has THREE identities competing for the user's attention:
1. **Agricultural tool** -- Plots, sensors, satellite imagery, reports, finances, automations. This is the "enterprise" version.
2. **Gamified experience** -- XP, hearts, coins, leaderboards, missions, achievements, streaks. This is the "Duolingo" version.
3. **Virtual pet/companion game** -- PlantaGuardiana, emotion engine, cosmetics shop, daily spin wheel. This is the "Tamagotchi" version.

These three identities are not unified. A farmer opening the app sees a virtual plant on one screen, a satellite NDVI map on another, and a leaderboard on a third. There is no narrative thread connecting them. (Source: Gamification Expert, UX Psychology)

#### CRITICAL: Dark Theme Incomplete
16+ pages still have hardcoded white backgrounds. This means dark mode users hit jarring white screens when navigating to: Pricing, Privacy, Onboarding, Plots, PlotDetail, RemoteSensing, CampoAI, Tasks, Reports, Finances, Settings, Profile, NotFound, Contact, Auth, and all 6 addon pages. (Source: Design Audit)

#### CRITICAL: Missing Database Migrations
The economy system references tables not in the migrations folder: `economia_usuario`, `tienda_items`, `compras_usuario`, `minijuego_resultado`. These were likely created manually. This means new deployments will break. (Source: App Audit)

#### SERIOUS: 10 Design Inconsistencies
The Design Audit identified specific problems:

| # | Issue | Detail |
|---|-------|--------|
| 1 | Avatar sizing chaos | Profile: 80px, leaderboard: 10px, right sidebar: 8px |
| 2 | Icon size variance | Stats cards: 32px, sidebar: 20px, bottom nav: 28px |
| 3 | Text size mismatch in stats | 14px vs 18px vs 20px for the same type of content |
| 4 | Card padding inconsistent | `p-4` vs `p-5` vs `p-6` with no pattern |
| 5 | Border radius split | Cards use 16px, sidebar uses 12px |
| 6 | Shadow depth variance | 3px, 4px, 5px used interchangeably |
| 7 | Font weight chaos | `font-bold` and `font-extrabold` mixed in headings |
| 8 | Secondary text color drift | textSecondary vs textMuted used inconsistently |
| 9 | Mobile margins inconsistent | Stats bar padding doesn't match content padding |
| 10 | Progress bar heights | Range from 8px to 16px across components |

(Source: Design Audit)

#### SERIOUS: Feature Overload
35 pages is too many for a retention-focused app. Duolingo has ~8 core screens. SmartGrow has 35. Many of these pages (DecisionHistory, Automations, Finances, VistaCompartida) serve edge cases that dilute the core experience. The user must navigate past dozens of options to reach the one action that matters today. (Source: Duolingo Deep Dive, UX Psychology)

#### SERIOUS: No Onboarding Hook
The current onboarding page exists but does not implement the 7-day hook strategy that Duolingo's data proves is the single most important retention metric. Users who hit 7 consecutive days are 3-4x more likely to be active at day 30. SmartGrow has no structured first-week experience. (Source: Duolingo Deep Dive, Gamification Expert)

#### MODERATE: XP Event System Risk
XP events fire via `window.dispatchEvent('sg:xp')`. Global listener verification is incomplete. Race conditions possible if multiple XP events fire simultaneously. (Source: App Audit)

#### MODERATE: `useProgresion` Underutilized
The central XP/level/streak tracking hook is only used in 2 files despite being the backbone of the gamification system. It should be the single source of truth consumed everywhere. (Source: App Audit)

---

## 2. THE NARRATIVE

### The Problem With "Dashboard + Game + Tool"

Right now, SmartGrow asks the farmer to context-switch between three mental models:

1. "I am a professional monitoring my fields" (dashboard mode)
2. "I am a player earning points" (game mode)
3. "I am caring for my virtual plant" (pet mode)

This fragmentation kills retention. Duolingo succeeds because there is ONE story: "I am learning a language." Every feature -- streaks, hearts, leagues, lessons, XP -- reinforces that single identity. (Source: Duolingo Deep Dive, Gamification Expert)

### The Single Story: "Guardian del Campo"

**SmartGrow's narrative must be: "I am the Guardian of my field. Every day, I patrol, protect, and grow."**

This is not a metaphor bolted onto a dashboard. This IS the experience. Every feature must serve this story:

| Farm Reality | Game Translation | What The User Feels |
|-------------|-----------------|-------------------|
| Checking sensor data | Morning Patrol | "I am surveying my territory" |
| Responding to alerts | Defending the Field | "My crops need me" |
| Reviewing NDVI maps | Reading the Land | "I can see what the satellite sees" |
| Completing a task | Completing a Mission | "I am advancing my skills" |
| Learning about pests | Training at the Academy | "I am becoming a better guardian" |
| Comparing with peers | Competing in the League | "My field is among the best" |
| PlantaGuardiana health | My companion reflects my dedication | "We grow together" |

The plant companion is not a toy -- it is the emotional mirror of the user's real-world farming behavior. When the farmer checks their field, the plant thrives. When they neglect the app, the plant wilts. The metaphor maps directly to reality, following the Forest app's principle of metaphor alignment. (Source: Gamification Expert -- Forest App analysis)

### The Farmer's Journey: Day 1 to Day 365

**Days 1-7: The Apprentice**
- "Welcome, Guardian. Your field awaits its protector."
- Learn one thing per day. Simple status checks. First alert response.
- PlantaGuardiana is a tiny seed. It sprouts on Day 3. It opens its first leaf on Day 7.
- At Day 7: "You have been watching over your field for a full week. You are now part of the Guardian Circle."

**Days 7-30: The Regular**
- Daily Morning Briefing becomes a habit anchor.
- 3 daily missions provide structure without overwhelm.
- Leagues unlock at Day 7 -- placed in a cohort of 30 similar farmers.
- Mini-games unlock progressively (one new game per week).
- PlantaGuardiana grows visibly. New emotions appear.

**Days 30-90: The Farmer**
- Advanced features unlock: trend analysis, NDVI comparisons, experiment tracking.
- Seasonal challenges begin.
- First "Harvest" milestone -- a major celebration for completing a full growing cycle of monitoring.
- Mentor mode preview: "A new farmer in your region needs guidance."
- PlantaGuardiana is mature. Flowers appear. Customization options expand.

**Days 90-365: The Master**
- Full Strategy Lab access: custom alert rules, experiment design, correlation tools.
- Active mentorship of newer farmers.
- Seasonal competitions with real agricultural relevance.
- Community leadership roles.
- PlantaGuardiana reaches full bloom. Rare cosmetics available only to long-term guardians.

(Source: Gamification Expert -- Amy Jo Kim's Player Journey, Agriculture Expert -- farmer workflow)

---

## 3. RETENTION STACK

Duolingo's retention works because no single feature carries all the weight. Multiple overlapping motivations ensure that even if one weakens, others sustain the habit. SmartGrow needs the same compounding system. (Source: Duolingo Deep Dive)

### DAILY Hooks (What brings them back every day)

| Hook | Mechanic | Psychology | Source |
|------|----------|-----------|--------|
| **Morning Briefing** | Push notification at consistent time. One screen: weather, field health, one recommended action. Answerable in one tap. | Trigger in Hooked Model. Creates internal trigger after 21 days. | Agriculture Expert, Gamification Expert |
| **Streak Counter** | Consecutive days of activity. Flame icon that grows at 7, 30, 100 days. Streak freeze available (1 free per week, more purchasable with coins). | Loss aversion (CD8). Users with 7+ day streaks are 3.6x more likely to stay. | Duolingo Deep Dive, Gamification Expert |
| **3 Daily Missions** | 1 easy (log weather), 1 medium (check alerts), 1 stretch (complete a mini-game). Reset at midnight. Completing all 3 gives bonus chest. | Zeigarnik effect (incomplete tasks nag). Quest variety prevents staleness. | Duolingo Deep Dive, UX Psychology |
| **PlantaGuardiana State** | Plant emotion changes daily based on engagement. Sleeping at night, excited after XP gain, worried when alerts are unresolved. | Emotional connection + anthropomorphization (Duolingo's owl effect). | Gamification Expert, UX Psychology |
| **Variable Discovery** | 1 in 5 routine checks reveals an educational insight, anomaly, or bonus reward. User never knows which check will trigger it. | Variable ratio reinforcement -- the highest-engagement schedule (Skinner). Dopamine spikes at anticipation, not receipt. | Gamification Expert, UX Psychology |

### WEEKLY Hooks (What keeps them engaged across the week)

| Hook | Mechanic | Psychology | Source |
|------|----------|-----------|--------|
| **Leagues** | 30 farmers in cohort. Weekly XP ranking. Top 10 promote, bottom 5 demote. 10 tiers: Semilla, Brote, Tallo, Hoja, Flor, Fruto, Cosecha, Experto, Maestro, Leyenda. Activity-based matchmaking. | Social comparison (Festinger). End-of-week surges. Demotion loss aversion. | Duolingo Deep Dive, Gamification Expert |
| **Weekly Challenge** | One larger objective that spans the full week. "Respond to all alerts within 2 hours this week." Collaborative variant: "Your region must collectively identify 500 pests." | Endowed progress effect (show 1/7 on Day 1). Social accountability (Habitica model). | Mini-games Agent, Gamification Expert |
| **Weekend Mystery Briefing** | Saturday morning briefing contains an unexpected element -- special challenge, rare reward, or story beat from PlantaGuardiana. | Unpredictability (CD7). Creates anticipation for Saturdays. | Gamification Expert |

### MONTHLY Hooks (What keeps them for the long term)

| Hook | Mechanic | Psychology | Source |
|------|----------|-----------|--------|
| **Seasonal Themes** | Content tied to real agricultural seasons: planting season, growing season, harvest season. Exclusive badges and challenges. Real crops, real timing. | Epic Meaning (CD1). Connects game to real life. "Let it Rain" case study showed 625% growth when game matched real conditions. | Agriculture Expert |
| **Achievement System** | 25 achievements across 7 categories (already defined). Meaningful milestones: "Detected and resolved 3 humidity alerts before critical" not "Logged in 5 times." Rarity tiers: Common (gray), Uncommon (green), Rare (blue), Epic (purple), Legendary (gold). | Development & Accomplishment (CD2). Collection drive (CD4). Each badge represents genuine skill. | Gamification Expert, UX Psychology |
| **Monthly Harvest Report** | AI-generated narrative summary of the month's farming activity. Shareable card format. "This month, Guardian, you patrolled 28 days, resolved 12 alerts, and your field's average NDVI improved by 8%." | Ownership (CD4). Social content (Strava model -- turn data into shareable story). | Agriculture Expert, Gamification Expert |
| **PlantaGuardiana Growth** | Plant visually evolves across months. New cosmetics, accessories, skins earned through long-term play. 5 growth stages mapped to user level. | IKEA effect (value what you build). Endowment effect (overvalue what you own). | Gamification Expert, UX Psychology |

### The Compounding Effect

These layers stack:
- Streak makes you open the app daily.
- Morning Briefing makes sure you get value immediately.
- Daily missions give you a specific goal.
- Variable rewards keep each check interesting.
- Leagues make you do MORE than the minimum.
- Weekly challenges create medium-term goals.
- Seasonal content prevents plateau.
- Achievements mark genuine progress.
- PlantaGuardiana creates emotional investment.
- Monthly reports turn your data into pride.

Even if the user stops caring about leagues, the streak still pulls them. Even if the streak breaks, the plant's health pulls them back. Even if the plant is forgotten, a notification about their monthly report re-engages them. Redundancy is the strategy. (Source: Duolingo Deep Dive -- "Retention Stack" analysis)

---

## 4. FEATURE TRIAGE

Every feature that currently exists in SmartGrow, judged against the "Guardian del Campo" narrative.

### KEEP (Works and fits the narrative)

| Feature | Why Keep | Files |
|---------|---------|-------|
| **MiCampoHoy** (/mi-campo) | The home base. Plant companion + stats + alerts. This IS the daily patrol screen. | `src/pages/MiCampoHoy.tsx` |
| **MisionesHub** (/misiones) | Daily/weekly missions are the core engagement loop. | `src/pages/MisionesHub.tsx` |
| **Alerts** (/alerts) | Alert management + mini-game launcher. The "defend the field" mechanic. | `src/pages/Alerts.tsx` |
| **Logros** (/logros) | Achievement showcase. Meaningful badges tied to real skill. | `src/pages/Logros.tsx` |
| **Leaderboard** (/leaderboard) | Weekly competition. Social motivation. | `src/pages/Leaderboard.tsx` |
| **PlantaGuardiana** | Emotional anchor of the entire experience. | `src/components/gamificacion/PlantaGuardiana.tsx` |
| **GameHUD** | Hearts, level, XP, streak, coins. Always visible. | `src/components/gamificacion/GameHUD.tsx` |
| **LevelUpCelebration** | Celebration modal. Dopamine hit. | `src/components/gamificacion/LevelUpCelebration.tsx` |
| **AchievementToast** | Unlock notification. Variable reward signal. | `src/components/gamificacion/AchievementToast.tsx` |
| **MissionCard/Panel** | Mission UI. Core game loop. | `src/components/gamificacion/MissionCard.tsx`, `MissionPanel.tsx` |
| **All 5 mini-games** | Riego, Plaga, Diagnostico, Fertilizacion + MiniGameModal. Connected to real alerts. | `src/components/minijuegos/` |
| **RuletaDiaria** | Daily spin wheel. Variable reward. | `src/components/gamificacion/RuletaDiaria.tsx` |
| **NarrativeFeed** | Event timeline. Story of the guardian. | `src/components/gamificacion/NarrativeFeed.tsx` |
| **XP system** | Action/Knowledge/Impact XP. Foundation of progression. | `src/lib/xpConfig.ts` |
| **Narrative engine** | Spanish-language templates. The voice of the app. | `src/lib/narrativeEngine.ts` |
| **PlantaEmotion engine** | 7 emotional states. The soul of the companion. | `src/lib/plantaEmotionEngine.ts` |
| **All gamification hooks** | useLogros, useMisiones, useProgresion, useNarrativa, useEventosNarrativos, useTablaClasificacion, useEconomia, useMinijuegos, useTienda | `src/hooks/use*.ts` |
| **Core data hooks** | useAlertas, useTareas, useParcelas, useAnalisisSatelital | `src/hooks/` |
| **Auth + ProtectedRoute** | Security layer. Required. | `src/components/auth/` |
| **Edge functions** | assign-daily-missions, check-achievements, update-leaderboard, generate-briefing | `supabase/functions/` |
| **Database schema** | All 7+ gamification tables with RLS. | `supabase/migrations/` |

### FIX (Exists but needs rework)

| Feature | Problem | Fix Required | Files |
|---------|---------|-------------|-------|
| **PerfilHub** (/perfil) | Profile page exists but should become the "Guardian's Journal" -- a scrollable history of the farmer's journey, not just stats. | Redesign as narrative timeline. Add shareable monthly summary card. | `src/pages/PerfilHub.tsx` |
| **Explorar** (/explorar) | Gallery/discovery page. Currently vague. Should become the "Academy" -- where farmers learn agricultural knowledge through structured mini-game paths. | Redesign as the learning path (Duolingo's winding path). Each node is a mini-game or knowledge challenge. | `src/pages/Explorar.tsx` |
| **Tienda** (/tienda) | Shop exists but cosmetics alone are shallow. Should sell functional items too: streak freezes, XP boosts, rare seeds for PlantaGuardiana. | Expand inventory. Add functional items. Ensure nothing pay-to-win. Never gate utility behind purchase. | `src/pages/Tienda.tsx` |
| **Onboarding** (/onboarding) | Current onboarding is generic. Needs the structured 7-day hook sequence (see Section 5). | Complete rewrite as guided first-week experience. | `src/pages/Onboarding.tsx` |
| **DashboardRouter** (/dashboard/:vistaId) | Modular view system. Good architecture, but should be accessible from PerfilHub, not a separate route that competes with MiCampoHoy. | Embed modular views within existing pages. Remove as standalone route. | `src/pages/DashboardRouter.tsx` |
| **Bottom Nav** | Currently 4 tabs: Campo, Explorar, Misiones, Perfil. Needs to be the ONLY navigation. Sidebar should be removed on mobile entirely. | Ensure tab navigation covers 100% of core flows. | `src/components/layout/BottomNav.tsx` |
| **Dark theme on 16+ pages** | Hardcoded white backgrounds break dark mode. | Apply `getTheme()` to all remaining pages. Systematic pass. | All pages listed in Diagnosis section |
| **useProgresion** | Only used in 2 files. Should be the single source of truth for all XP/level/streak state. | Wire into every component that shows XP, level, or streak data. | `src/hooks/useProgresion.ts` |
| **Missing DB migrations** | `economia_usuario`, `tienda_items`, `compras_usuario`, `minijuego_resultado` not in migrations folder. | Create migration files for all missing tables. | `supabase/migrations/` |
| **Notification system** | No structured notification escalation. Needs Duolingo's 5-stage system adapted for agriculture. | Implement escalating notification copy with PlantaGuardiana emotional states in notification icons. | New: notification service |

### KILL (Does not serve the narrative -- remove or hide)

| Feature | Why Kill | Action |
|---------|---------|--------|
| **DashboardLegacy** (/dashboard-legacy) | Deprecated. Route still exists and wastes code. | Delete page and route. |
| **DecisionHistory** (/decision-history) | Audit log feature. Enterprise feature that does not fit the game narrative. Fold relevant history into PerfilHub's narrative timeline. | Remove standalone page. Integrate important data into PerfilHub. |
| **Automations** (/automations) | Rule engine. Advanced feature with no game integration. Should become a Level 10+ "Strategy Lab" unlock, not a standalone page. | Hide behind level gate. Merge into advanced section of Explorar/Academy. |
| **Finances** (/finances) | Cost tracking. Standalone tool that fragments the experience. | Hide behind level gate or move to Settings as a sub-section. |
| **Reports** (/reports) | Legacy report generation. Replace with the AI-generated Monthly Harvest Report tied to achievements. | Replace with narrative report system. |
| **VistaCompartida** (/v/:shareToken) | Public shared view. Keep the sharing mechanism but integrate it into the Monthly Report shareable card format. | Redesign as shareable achievement/report card, not full dashboard view. |
| **useGenerarMemoriaAI** | 269 lines of orphaned code. Never called. | Either wire it into the Monthly Harvest Report feature or delete entirely. |
| **CampoCompanion.tsx** | Possible orphan. Idle companion messages that may duplicate NarrativeFeed functionality. | Verify usage. If unused, delete. If partially used, consolidate into NarrativeFeed. |
| **HealthPlant.tsx** | Not found in any grep results. Dead code. | Delete. |
| **6 Addon upsell pages** (/addons/*) | Marketing pages that fragment the core experience. Move upsell into a single "Upgrade" section within Settings or the shop. | Consolidate into single upgrade flow within Tienda. |
| **LeafyChat redirect** | Legacy name redirect. Clean up. | Remove redirect, update any remaining references. |

### BUILD (Does not exist yet, must be created)

| Feature | Why Build | Supporting Research | Priority |
|---------|----------|-------------------|----------|
| **Structured 7-Day Onboarding** | The #1 retention metric. Users who hit 7 days are 3-4x more likely to stay at Day 30. | Duolingo Deep Dive, Gamification Expert | P0 |
| **Notification Escalation System** | Duolingo's notification optimization drove 5% DAU growth in a single quarter. 5-stage escalation with PlantaGuardiana emotional states. | Duolingo Deep Dive, UX Psychology | P0 |
| **Daily Wordle-Style Agricultural Quiz** | "Trivia Agricola" -- 5 questions per day, same for all users, shareable result grid. Wordle proved daily challenges drive viral sharing. | Mini-games Agent, UX Psychology | P1 |
| **Learning Path** (in Explorar) | Duolingo's winding path through structured content. SmartGrow version: Soil Prep > Planting > Irrigation > Pest Management > Harvest. Each node is a mini-game or knowledge check. | Duolingo Deep Dive, Mini-games Agent | P1 |
| **Streak Freeze + Streak Wager** | Streak freezes reduced Duolingo churn by 21%. Streak wagers boost Day 14 retention by 14%. | Duolingo Deep Dive, Gamification Expert | P1 |
| **Savings Tracker** | "This month you saved approximately 3,200 liters of water by following irrigation recommendations." Makes ROI tangible. Farmers who see concrete savings are 10-30% more likely to continue. | Agriculture Expert | P2 |
| **Monthly Harvest Report** (AI-generated) | Shareable narrative summary. Turn data into social content (Strava model). Wire in `useGenerarMemoriaAI` or rebuild. | Agriculture Expert, Gamification Expert | P2 |
| **SMS/WhatsApp Fallback for Critical Alerts** | Rural Mexico has spotty cellular coverage. Critical alerts must reach farmers regardless of app usage. `send-whatsapp-alert` edge function exists but needs integration. | Agriculture Expert | P2 |
| **Offline-First Caching** | Cache 48 hours of data locally. Queue data uploads. Sync when connectivity returns. Rural connectivity barrier is the #2 reason farmers abandon AgTech apps. | Agriculture Expert | P3 |
| **Mentor Mode** | Advanced users help onboard new farmers. Social accountability (Habitica's party damage model). Unlocks at Level 4+. | Gamification Expert | P3 |

---

## 5. THE 7-DAY HOOK

The most important section of this document. Everything else is optimization -- this is survival. If users do not reach Day 7, nothing else matters. (Source: Duolingo Deep Dive -- "7 days is THE metric")

### Day 0: First Open

**Duration**: 3 minutes maximum.
**Goal**: First meaningful success. The user must feel competent within 60 seconds.

1. **0:00-0:30** -- Splash screen with narrative: "Welcome, Guardian. Your field has been waiting for you." PlantaGuardiana appears as a tiny seed in soil.
2. **0:30-1:30** -- Show ONE field status indicator. Simple green/yellow/red. "Your field is healthy." User taps to acknowledge. XP +5. PlantaGuardiana wiggles.
3. **1:30-2:30** -- Simulated alert fires. Walk user through responding: "Humidity is dropping in your field. Tap to investigate." User taps. Alert resolved. XP +15. Plant sprouts slightly.
4. **2:30-3:00** -- Summary: "Day 1 complete. You performed your first patrol. Your PlantaGuardiana is growing." Show streak: "Day 1 / 7 to Guardian Circle."
5. **Set notification time**: "When should I brief you each morning?" Default: 7:00 AM.

**What is NOT shown on Day 0**: Leaderboards, shop, achievements, advanced analytics, satellite imagery, finances, automations. Progressive disclosure -- hide everything that is not the core loop.

### Day 1: The Morning Briefing

**The anchor habit is introduced.**

1. Push notification at chosen time: "Good morning, Guardian. Your field report is ready."
2. User opens app. One-screen briefing: weather, field health (green), one recommended action ("Check soil moisture today").
3. First daily mission appears: "Complete your morning patrol." User taps through briefing. Mission complete. XP +20.
4. PlantaGuardiana is slightly taller. "Your companion is growing because you are watching over it."
5. Streak: "Day 2 / 7."

### Day 2: First Mini-Game

1. Morning Briefing as usual.
2. An alert triggers (can be simulated for new users without real sensor data). "A pest has been detected near your region!"
3. Mini-game unlocks: "Plaga o Amigo" (swipe game -- identify pests vs beneficial insects). 45 seconds.
4. Game complete. XP + coins earned. PlantaGuardiana reacts with excitement.
5. Daily mission complete. Streak: "Day 3 / 7."

### Day 3: Discovery Mechanic

1. Morning Briefing.
2. During routine check, a "Field Discovery" triggers (variable reward): "Your satellite data shows an interesting pattern -- your northwest section has higher vegetation than the rest. Did you know this could indicate better soil quality?"
3. User learns something unexpected. Educational content delivered through game mechanics.
4. PlantaGuardiana opens its first leaf. Small celebration animation.
5. Streak: "Day 4 / 7. You are halfway to the Guardian Circle."

### Day 4: Social Proof

1. Morning Briefing.
2. After completing daily missions: "3 farmers near you also completed their patrol today." First taste of social layer.
3. Preview of leagues: "In 3 days, you will join a league of guardians like you."
4. Second mini-game type unlocks: "Riego Rapido" (irrigation challenge).
5. Streak: "Day 5 / 7."

### Day 5: Loss Aversion Introduction

1. Morning Briefing.
2. Hearts system gently introduced: "You now have 5 Guardian Hearts. They protect your learning. Making mistakes in challenges costs a heart -- but they regenerate over time."
3. First knowledge challenge with stakes (hearts at risk).
4. Streak freeze offered: "If you ever cannot patrol, use a Streak Shield to protect your streak." One free shield awarded.
5. Streak: "Day 6 / 7. Almost there."

### Day 6: Investment Deepening

1. Morning Briefing.
2. Prompt to customize: "Name your field." "Choose an accessory for your PlantaGuardiana." These micro-investments increase switching cost via the IKEA effect.
3. Show accumulated value: "In 5 days, you have: resolved 3 alerts, completed 12 missions, earned 340 XP. Your PlantaGuardiana has grown from a seed to a sprout."
4. Preview of tomorrow's milestone: "Tomorrow, everything changes."
5. Streak: "Day 7 tomorrow. Your Guardian Circle ceremony awaits."

### Day 7: THE HOOK

1. Morning Briefing -- but with special narrative: "Guardian, today you join the Circle."
2. Major celebration animation: confetti, scale-up, PlantaGuardiana blooms for the first time.
3. **League unlock**: User is placed in a cohort of 30 farmers with similar profiles. "You are now competing with other guardians."
4. **Streak Society badge**: "7-Day Guardian" achievement. Shareable card.
5. **Full app unlock**: Remaining features progressively revealed. Explorar/Academy path appears. Shop opens. Achievement gallery accessible.
6. **The message**: "You have been watching over your field for a full week. 93% of guardians who reach this point continue for a full season. You are one of them."

### Post-Day 7: Transition to Habit

Days 8-14 maintain the structure but introduce:
- League competition (check rankings daily)
- Weekly challenge (spans 7 days)
- More mini-game variety (unlock one new type per week)
- Increasing PlantaGuardiana evolution

The goal gradient effect kicks in: as users approach Day 14, Day 30, and seasonal milestones, the proximity to completion accelerates their engagement. (Source: UX Psychology -- Kivetz/Urminsky/Zheng 2006)

---

## 6. MINI-GAME STRATEGY

### Which Games to Build (Prioritized)

Of the 10 games proposed by the Mini-games Agent, here is the build order based on: educational value, session fit, implementation complexity, and retention impact.

#### Tier 1: Build Immediately (Already exist or simple to add)

| # | Game | Status | Session Length | Education | Retention Impact |
|---|------|--------|---------------|-----------|-----------------|
| 1 | **Plaga o Amigo** (Pest/Friend Swipe) | Exists as JuegoPlaga but needs redesign to swipe format | 30-45 sec | Insect identification | HIGH -- visual, fast, shareable |
| 2 | **Riego Rapido** (Irrigation Challenge) | Exists as JuegoRiego | 45-60 sec | Water management | HIGH -- core farming skill |
| 3 | **Diagnostico de Cultivo** (Crop Doctor) | Exists as JuegoDiagnostico | 2-3 min | Visual diagnosis | HIGH -- practical skill |
| 4 | **Trivia Agricola** (Daily Quiz -- Wordle Style) | NEW. Not yet built. | 75-90 sec | Broad knowledge | VERY HIGH -- daily ritual, shareable results |

**Trivia Agricola is the highest-priority new mini-game.** The Wordle model (one challenge per day, same for all users, shareable colored grid result) has proven viral potential and daily return incentive. Implementation is straightforward: 5 multiple-choice questions, 15 seconds each, color-coded result grid, streak counter. (Source: Mini-games Agent)

#### Tier 2: Build in Month 2

| # | Game | Session Length | Education | Retention Impact |
|---|------|---------------|-----------|-----------------|
| 5 | **Clima Challenge** (Weather Prediction) | 60-90 sec | Weather interpretation | MEDIUM -- ties to real forecast data |
| 6 | **Cosecha Perfecta** (Harvest Timing) | 60 sec | Harvest readiness | MEDIUM -- satisfying timing mechanic |
| 7 | **Receta de Suelo** (Soil Recipe) | 90 sec | Nutrient management | MEDIUM -- slider-based, educational |

#### Tier 3: Build in Month 3+

| # | Game | Session Length | Education | Retention Impact |
|---|------|---------------|-----------|-----------------|
| 8 | **Mercado del Dia** (Market Simulation) | 2-3 min | Market timing | LOW-MEDIUM -- niche interest |
| 9 | **Ciclo de Vida** (Life Cycle Sequencer) | 45-60 sec | Crop phenology | LOW -- sorting mechanic, less exciting |
| 10 | **Defensa del Campo** (Tower Defense) | 2-3 min | Integrated pest management | HIGH but HIGH complexity |

### How Mini-Games Connect to Real Alerts

The existing `mapAlertToGame()` architecture is correct. Expand it:

| Alert Type | Triggered Game | Why |
|-----------|---------------|-----|
| Humidity/irrigation alert | Riego Rapido | Practice water management when it matters |
| Pest detection alert | Plaga o Amigo | Identify the pest that was detected |
| NDVI/health anomaly | Diagnostico de Cultivo | Diagnose the specific problem |
| Fertilization timing | JuegoFertilizacion (existing) | Practice nutrient balancing |
| Weather warning | Clima Challenge (Tier 2) | Predict and prepare |
| Harvest readiness | Cosecha Perfecta (Tier 2) | Practice timing |
| No active alerts | Trivia Agricola | Daily quiz regardless of alert state |

### Session Design

Following the research: 60-90 seconds per mini-game round, 2-3 rounds per session, 3-5 minutes total. Never force a long session. The "just one more" effect should come from the user's choice, not from the game's design. (Source: Mini-games Agent -- session length research)

**XP Rewards** (already defined, keep as-is):
- Riego: 75 XP base (scaled by score)
- Plaga: 60 XP
- Diagnostico: 50 XP
- Fertilizacion: 65 XP
- Trivia: 15 XP per question correct (75 XP max for perfect 5/5)

**Variable Bonus**: 30-60% of game completions should trigger a bonus reward (extra coins, rare seed, streak bonus). This maintains the variable ratio schedule. (Source: UX Psychology)

---

## 7. DESIGN SYSTEM FIX

The Design Audit identified 10 inconsistencies. Here is the definitive specification that resolves all of them. Every value is final. No exceptions.

### Color Tokens

```
BRAND:
  primary-green:     #58CC02    // XP, success, primary CTAs, growth
  primary-blue:      #1CB0F6    // Info, secondary actions, water/irrigation
  primary-purple:    #A855F7    // Premium, achievements, rare content
  primary-orange:    #FF9600    // Streak, fire, hot actions, daily bonus
  primary-red:       #FF4B4B    // Hearts/lives, urgent alerts, danger
  accent-gold:       #FFC800    // Coins, rewards, achievements
  accent-pink:       #FF86D0    // Shop special items

ALERT SEVERITY:
  alta:              #FF6B35    // High severity (shadow: #D45A2B)
  media:             #FFB800    // Medium severity (shadow: #D49A00)
  baja:              #00D4FF    // Low severity (shadow: #00AAD4)

DARK THEME:
  bg:                #131F24
  card:              #1B2B36
  border:            #233845
  nav:               #0D1A1F
  text-primary:      #FFFFFF
  text-secondary:    #8BA4B2
  text-muted:        #4A5C64
  pill-bg:           rgba(255,255,255,0.06)

LIGHT THEME:
  bg:                #F0F3F5
  card:              #FFFFFF
  border:            #E2E8F0
  nav:               #FFFFFF
  text-primary:      #1A202C
  text-secondary:    #64748B
  text-muted:        #94A3B8
  pill-bg:           rgba(0,0,0,0.05)

RARITY TIERS:
  common:            #9CA3AF    // Gray
  uncommon:          #22C55E    // Green
  rare:              #3B82F6    // Blue
  epic:              #8B5CF6    // Purple
  legendary:         #F59E0B    // Gold

MEDALS:
  gold:              #FFD700
  silver:            #90A4AE
  bronze:            #CD7F32

BUTTON SHADOWS (3D press effect):
  green-shadow:      #45A700
  blue-shadow:       #1390C8
  purple-shadow:     #8B3FD4
  orange-shadow:     #D47E00
  red-shadow:        #D83B3B
  gold-shadow:       #D4A800
  pink-shadow:       #D46AAE
```

### Typography Tokens

```
FONT FAMILIES:
  heading:           'DM Serif Display', Georgia, serif
  body:              'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif
  mono:              'JetBrains Mono', monospace

TEXT SCALE (5 sizes only -- no exceptions):
  display:           28px / font-extrabold (800) / line-height 1.2
  heading:           20px / font-extrabold (800) / line-height 1.3
  body:              16px / font-semibold (600) / line-height 1.5
  caption:           14px / font-semibold (600) / line-height 1.4
  label:             12px / font-bold (700) / line-height 1.3

SPECIAL:
  xp-counter:        18px / font-bold (700) / line-height 1.0
  streak-counter:    22px / font-extrabold (800) / line-height 1.0
  level-display:     36px / font-extrabold (800) / line-height 1.0
  stat-value:        20px / font-extrabold (800) / line-height 1.0
  stat-label:        12px / font-bold (700) / line-height 1.3

RULE: Page titles use 'display'. Section headings use 'heading'.
      Card titles use 'body' weight bold. Everything else uses body/caption/label.
      No text-lg/text-xl mixing. Use the 5-size scale.
```

### Spacing Tokens

```
SPACING SCALE (4px base):
  xs:    4px     // Tight gaps (icon + label inline)
  sm:    8px     // Between related elements (icon and text)
  md:    12px    // Between cards in a list, between sections in a card
  lg:    16px    // Card internal padding, screen edge padding (mobile)
  xl:    24px    // Between major sections on a page
  2xl:   32px    // Screen edge padding (desktop), major section breaks

CARD PADDING: 16px (p-4) -- always. No exceptions. No p-5, no p-6.
SCREEN PADDING: 16px mobile, 32px desktop.
GAP BETWEEN CARDS: 12px (gap-3).
GAP BETWEEN SECTIONS: 24px (space-y-6).
```

### Dimension Tokens

```
AVATARS (standardized):
  profile-hero:      80px
  leaderboard-row:   36px    // FIX: was 8-10px, now 36px
  sidebar-mini:      32px
  nav-indicator:     24px

ICONS (3 sizes only):
  lg:                32px    // Primary icons, stat cards, sidebar nav
  md:                24px    // Secondary icons, inline actions
  sm:                20px    // Tertiary, decorative, status indicators

BUTTONS:
  primary-height:    52px    // Main CTAs ("Start Mission", "Continue")
  secondary-height:  44px    // Secondary actions
  pill-height:       36px    // Chips, tags, small actions
  touch-target:      44px minimum (never smaller)

PROGRESS BARS:
  standard:          8px height / rounded-full    // FIX: was 8-16px, now 8px everywhere
  mini:              4px height / rounded-full    // For inline/compact contexts

BORDER RADIUS:
  card:              16px (rounded-2xl)    // ALL cards, buttons, containers
  pill:              9999px (rounded-full) // Pills, progress bars, avatars
  // FIX: Remove rounded-xl (12px) from sidebar. Everything is 16px or full.

SHADOWS:
  button-press:      0 5px 0 {shadow-color}    // All interactive 3D buttons
  card-badge:        0 3px 0 {shadow-color}     // Achievement badges, small elements
  card-subtle:       0 1px 3px rgba(0,0,0,0.06), 0 6px 16px rgba(0,0,0,0.04)
  card-hover:        0 4px 12px rgba(46,125,50,0.1), 0 12px 32px rgba(0,0,0,0.06)
  // FIX: Standardize. Buttons = 5px. Badges = 3px. Cards = subtle. No 4px variant.

LAYOUT:
  left-sidebar:      240px
  right-sidebar:     330px
  bottom-nav:        64px (h-16)
  safe-area-bottom:  34px (iOS home indicator)
  status-bar:        48px clearance
```

### Animation Tokens

```
DURATIONS (3 tiers only):
  fast:              200ms    // Feedback: button press, toggle, hover
  normal:            500ms    // Satisfaction: progress fill, state change, card flip
  celebration:       1000ms   // Celebration: level up, achievement, confetti

EASING:
  default:           cubic-bezier(0.16, 1, 0.3, 1)   // Custom smooth (keep existing)
  spring-bouncy:     { type: "spring", stiffness: 300, damping: 15 }   // Celebrations
  spring-snappy:     { type: "spring", stiffness: 400, damping: 25 }   // UI feedback

BUTTON PRESS:
  whileTap:          { y: 5, boxShadow: '0 0px 0 transparent' }

SPECIFIC ANIMATIONS (standardized):
  streak-fire:       scale [1, 1.2, 1] / duration 1.5s / infinite
  xp-popup:          opacity 0, y: -20 / duration 1.5s / once
  progress-shine:    x ['-100%', '200%'] / duration 2.5s / infinite with 1s delay
  plant-happy:       y [0, -2, 0] / duration 1.5s / infinite
  plant-sad:         rotate [-1, 1, -1] / duration 3s / infinite
  plant-sleeping:    y [0, 1, 0] / duration 3s / infinite

RULE: Never use linear easing. Never exceed 3s duration for continuous animations.
      Infinite animations limited to: streak fire, progress shine, plant idle.
      Everything else plays once.
```

---

## 8. IMPLEMENTATION ORDER

Prioritized by retention impact. Each item cites the supporting research.

### Phase 0: Foundation Fixes (Week 1)

These must happen before any new features. They are bugs, not features.

| # | What | Why | Files | Complexity | Retention Impact |
|---|------|-----|-------|-----------|-----------------|
| 0.1 | **Apply dark theme to all 16+ pages** | Broken dark mode destroys trust. Users on dark mode hit white screens. | All pages listed in Diagnosis | M | 7/10 (prevents churn) |
| 0.2 | **Create missing DB migrations** | New deployments will break without `economia_usuario`, `tienda_items`, `compras_usuario`, `minijuego_resultado` table definitions. | `supabase/migrations/` | S | 9/10 (prevents deployment failure) |
| 0.3 | **Delete dead code** | `useGenerarMemoriaAI` (if not wiring into Monthly Report), `CampoCompanion.tsx`, `HealthPlant.tsx`, `DashboardLegacy`. Reduce confusion. | 4 files | S | 2/10 (code health) |
| 0.4 | **Apply design token standardization** | Fix the 10 inconsistencies identified in Design Audit. Avatar sizes, icon sizes, progress bar heights, border radius, shadows. One systematic pass. | All components using inconsistent values | M | 5/10 (perceived quality) |
| 0.5 | **Wire useProgresion as single source of truth** | Currently only used in 2 files. Every component showing XP/level/streak should consume from this hook. | All components showing XP/level | S | 3/10 (architecture health) |

### Phase 1: The 7-Day Hook (Weeks 2-3)

The highest-impact work. If the app cannot hook users in 7 days, nothing else matters.

| # | What | Why | Files | Complexity | Retention Impact |
|---|------|-----|-------|-----------|-----------------|
| 1.1 | **Rebuild Onboarding as 7-day guided experience** | Users who reach 7 consecutive days are 3-4x more likely to be active at Day 30 (Duolingo data). Current onboarding is generic. | `src/pages/Onboarding.tsx`, new: `src/hooks/useOnboardingProgress.ts`, `src/components/onboarding/` | L | 10/10 |
| 1.2 | **Implement Streak Freeze + Streak Wager** | Streak freezes reduced Duolingo churn by 21%. Wagers boost Day 14 retention by 14%. | `src/hooks/useProgresion.ts`, `src/hooks/useEconomia.ts`, Tienda items | M | 9/10 |
| 1.3 | **Build Morning Briefing push notification system** | The anchor habit. Consistent timing. Personalized content. Duolingo's notification optimization drove 5% DAU growth per quarter. | New: notification service, `supabase/functions/generate-briefing/` (exists, needs integration) | M | 9/10 |
| 1.4 | **Implement notification escalation (5 stages)** | "Your PlantaGuardiana misses you" (Day 1 inactive). "We will stop sending reminders... your plant will figure it out alone" (Day 3). Loss-framed messages outperform gain-framed by 2x. | New: `src/lib/notificationEngine.ts` | M | 8/10 |
| 1.5 | **Progressive feature disclosure** | Hide advanced features until appropriate day/level. Day 0: status only. Day 2: mini-games. Day 4: social proof. Day 7: leagues + full app. | Feature gate system in `src/lib/planLimits.ts` (extend for onboarding progression) | M | 8/10 |

### Phase 2: Core Loop Strengthening (Weeks 4-5)

Make the daily loop so satisfying that missing a day feels wrong.

| # | What | Why | Files | Complexity | Retention Impact |
|---|------|-----|-------|-----------|-----------------|
| 2.1 | **Build Trivia Agricola (Daily Quiz)** | Wordle-model daily challenge. Same questions for all users. Shareable result grid. Proven viral mechanic. | New: `src/components/minijuegos/TriviaAgricola.tsx`, `src/hooks/useTriviaDaily.ts` | M | 9/10 |
| 2.2 | **Redesign Explorar as Learning Path** | Duolingo's winding path through structured content. Nodes unlock progressively. Each node is a mini-game or knowledge check. | `src/pages/Explorar.tsx` (full redesign) | L | 7/10 |
| 2.3 | **Implement Variable Discovery System** | 1 in 5 routine checks reveals bonus content. Tiered reward pool: Common 60%, Uncommon 25%, Rare 10%, Epic 4%, Legendary 1%. | New: `src/lib/discoveryEngine.ts`, modify `useAlertas.ts`, `useNarrativa.ts` | M | 7/10 |
| 2.4 | **Endowed Progress on all new missions** | Pre-fill 10-20% of new mission progress. "You already completed step 1 by opening the app!" Users given head start are 82% more likely to complete. | `src/hooks/useMisiones.ts` | S | 6/10 |
| 2.5 | **Near-miss feedback** | When user is within 10-15% of a threshold: "You scored 85. Bonus unlocks at 90! So close!" | All mini-games, mission completion | S | 6/10 |

### Phase 3: Social Layer (Weeks 6-7)

Social features compound all other retention mechanics.

| # | What | Why | Files | Complexity | Retention Impact |
|---|------|-----|-------|-----------|-----------------|
| 3.1 | **Activity-based league matchmaking** | Match users by activity level so casual farmers compete against casual farmers. Prevents discouragement. | `supabase/functions/update-leaderboard/` | M | 7/10 |
| 3.2 | **Weekly cooperative challenges** | "Your region must collectively identify 1,000 pests this week." Social accountability (Habitica model). | New: `src/hooks/useDesafioSemanal.ts`, `supabase/functions/` | L | 6/10 |
| 3.3 | **Shareable achievement cards** | Wordle-style result grids for Trivia Agricola. Monthly Report cards. "I maintained a 30-day streak!" | New: share card generation utility | M | 6/10 |
| 3.4 | **Social proof notifications** | "3 farmers near you completed their patrol today." Show during daily check, not as push notification. | `src/lib/narrativeEngine.ts` (extend) | S | 5/10 |

### Phase 4: Depth + Endgame (Weeks 8-10)

Prevent the 90-day cliff. Give power users reasons to stay.

| # | What | Why | Files | Complexity | Retention Impact |
|---|------|-----|-------|-----------|-----------------|
| 4.1 | **Monthly Harvest Report (AI-generated)** | Wire `useGenerarMemoriaAI` into a monthly narrative summary. Shareable. Turn data into social content. | `src/hooks/useGenerarMemoriaAI.ts` (existing orphan), new UI | M | 6/10 |
| 4.2 | **Savings Tracker** | "Estimated water saved: 12,000 liters (MX$480)." Makes ROI tangible. | New: `src/components/gamificacion/SavingsTracker.tsx` | M | 7/10 |
| 4.3 | **Tier 2 mini-games** | Clima Challenge, Cosecha Perfecta, Receta de Suelo. New variety prevents staleness. | New: 3 game components in `src/components/minijuegos/` | L | 5/10 |
| 4.4 | **Seasonal content system** | Exclusive badges and challenges tied to real agricultural seasons. Planting, growing, harvest cycles. | New: `src/lib/seasonalEngine.ts`, season-specific missions in DB | M | 6/10 |
| 4.5 | **Mentor Mode** | Level 4+ users can guide new farmers. "A new guardian in your region needs your help." | New: mentor system | L | 4/10 (until user base grows) |

### Phase 5: Resilience (Weeks 11-12)

Make the app work for real farmers in real conditions.

| # | What | Why | Files | Complexity | Retention Impact |
|---|------|-----|-------|-----------|-----------------|
| 5.1 | **Offline-first data caching** | Rural Mexico has spotty 3G. Cache 48 hours of field data, weather forecasts, mission state. Queue uploads. | Service worker + IndexedDB layer | L | 8/10 (prevents abandonment) |
| 5.2 | **WhatsApp critical alert integration** | `send-whatsapp-alert` edge function exists. Wire it into the alert system for high-severity alerts when user is offline. | `supabase/functions/send-whatsapp-alert/` (exists, needs triggering) | M | 7/10 |
| 5.3 | **SMS fallback** | For farmers without smartphones or reliable internet. Critical alerts via SMS. | New: SMS service integration | M | 5/10 |

---

## SUMMARY: THE THREE RULES

Everything in this plan reduces to three rules:

**Rule 1: One Story.** SmartGrow is not a dashboard with a game bolted on. It is the story of a Guardian who patrols, protects, and grows their field. Every feature must serve this narrative. If a feature cannot be explained as something a Guardian would do, it does not belong.

**Rule 2: Day 7 or Death.** If the user does not reach Day 7, they are gone. The 7-day onboarding sequence is the most important feature in the app. Build it first. Test it obsessively. Measure D7 retention as the north star metric. Everything else is optimization.

**Rule 3: Compound, Do Not Stack.** No single feature should carry all the retention weight. Streaks, briefings, missions, leagues, variable rewards, PlantaGuardiana, achievements -- each targets a different human motivation. Together they form a net that catches users even when one thread loosens. The system is the strategy, not any individual mechanic.

---

## APPENDIX: Research Source Map

| Agent | Key Contribution | Sections Used |
|-------|-----------------|---------------|
| Gamification Expert | Octalysis framework, White/Black Hat balance, 12 Commandments, anti-patterns, Forest/Habitica/Strava analysis | Narrative, Retention Stack, Feature Triage, Implementation |
| Agriculture Expert | Farmer daily workflow, pain points, data priorities, CAETEC context, "Let it Rain" case study, offline/connectivity barriers | Narrative, 7-Day Hook, Mini-Game Strategy, Phase 5 |
| UX Psychology | Dopamine mechanics, loss aversion, Zeigarnik effect, endowed progress, animation timing, color psychology, exact pixel specs | Design System, 7-Day Hook, Retention Stack, all dimension tokens |
| Duolingo Deep Dive | Complete game loop, streak data (7-day = 3.6x retention), league mechanics, hearts system, notification escalation, DAU/MAU data | 7-Day Hook, Retention Stack, Feature Triage, Implementation Order |
| Mini-games & Clash Royale | 10 mini-game designs, session length research (60-90s optimal), reward scheduling, Wordle mechanics, Candy Crush near-miss design | Mini-Game Strategy, Core Loop items |
| App Audit | Complete inventory (35 pages, 34 hooks, 18 components, 5 games), orphaned code, missing migrations, XP event system risks | Diagnosis, Feature Triage |
| Design Audit | 10 specific inconsistencies with exact values, full color palette extraction, typography catalog, animation specs | Design System Fix (entire section) |
| Gamification Architecture Report | Variable reward schedules, flow state design, player journey phases, implementation priority matrix | Retention Stack, Narrative, Implementation Order |

---

*This document is the single source of truth for SmartGrow's rebuild. Every implementation decision should trace back to a specific section and supporting research citation in this plan.*
