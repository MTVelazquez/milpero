# Expert Analysis: Duolingo Gamification Mechanics and SmartGrow Adoption Strategy

> **Author**: E1 -- Duolingo Mechanics Expert
> **Date**: 2026-03-30
> **Context**: SmartGrow is a gamified agricultural platform targeting Mexican farmers at CAETEC. This document provides a mechanic-by-mechanic breakdown of Duolingo's retention system, maps each to SmartGrow's current codebase, and prescribes what must be built.
> **Reference**: `docs/MASTER_PLAN.md`

---

## Table of Contents

1. [Streaks](#1-streaks)
2. [Hearts (Lives System)](#2-hearts-lives-system)
3. [Leagues](#3-leagues)
4. [Learning Path](#4-learning-path)
5. [Notifications (5-Stage Escalation)](#5-notifications-5-stage-escalation)
6. [XP System](#6-xp-system)
7. [Daily Quests and Challenges](#7-daily-quests-and-challenges)
8. [Gems/Lingots Economy](#8-gemslingots-economy)
9. [Friend Quests and Social Features](#9-friend-quests-and-social-features)
10. [Retention Metrics](#10-retention-metrics-d1d7d30)
11. [Priority Summary Matrix](#11-priority-summary-matrix)

---

## 1. STREAKS

### How Duolingo Implements It

Duolingo's streak is the single most powerful retention mechanic in consumer apps. The number represents consecutive days the user completed at least one lesson.

**Core mechanics:**
- The streak counter increments by 1 each calendar day the user completes any lesson (even a 30-second practice session counts). The threshold is intentionally low -- the goal is daily return, not daily mastery.
- The streak number is displayed prominently at the top of every screen with an animated flame icon. The flame grows more intense at milestones: a small flicker at 1-6 days, a steady flame at 7-29, a roaring fire at 30+, and a special blue/purple flame at 365+.
- **Streak Freeze**: Users can equip a "streak freeze" that automatically preserves the streak for one missed day. One free streak freeze is earned per week. Additional freezes cost 200 gems. A maximum of 2 can be equipped at once. This mechanic reduced churn by 21% when introduced (Duolingo SEC filing, 2023).
- **Streak Wager**: Users can bet 50 gems that they will maintain their streak for 7 more days. If they succeed, they win 100 gems (2x return). Streak wagers increased D14 retention by 14% in A/B tests.
- **Streak Society**: A weekly leaderboard exclusively for users with active streaks. Members are grouped into cohorts of ~15 people with similar streak lengths. Completing daily goals earns "Streak Society XP." Top performers earn bonus rewards. This creates a social reinforcement layer on top of the individual streak.
- **Streak milestone celebrations**: At 7, 30, 50, 100, 365, and 1000 days, Duolingo shows full-screen celebration animations, awards unique badges, and generates a shareable social card. The 7-day milestone is the critical one -- internal data shows users who reach 7 days are 3.6x more likely to still be active at day 30.
- **Streak repair**: If a user loses their streak within the last 24-48 hours, Duolingo offers a one-time repair for a gem cost proportional to the streak length. This is a revenue driver for Duolingo Plus but also a retention mechanic -- it gives users an emotional "second chance" rather than the devastating feeling of losing a 200-day streak.

**Psychological levers:**
- Loss aversion (Kahneman & Tversky): The longer the streak, the more painful its loss. A 30-day streak feels like an investment that would be wasted.
- Sunk cost fallacy: Users continue because they have "invested" 50+ days already.
- Social identity: "I am a person with a 100-day streak" becomes part of self-image.

### What SmartGrow ALREADY Has

SmartGrow has a foundational streak system:

- **`ProgresionUsuario` type** (`src/types/gamificacion.ts`): Tracks `racha_dias` (current streak) and `racha_max` (longest streak ever). Stored per user in Supabase.
- **`useProgresion` hook** (`src/hooks/useProgresion.ts`): Contains an `updateStreak` mutation that checks the last login date, increments the streak if the user logged in on consecutive days, and resets to 1 if a day was missed. The logic is correct: compares `ultimo_login` to today, calculates day difference, increments on diff === 1, resets on diff > 1.
- **`StreakCounter` component** (`src/components/gamificacion/StreakCounter.tsx`): Renders the streak with an animated fire icon (3D `icon3dFire`), supports compact mode for the HUD and full mode for display. Uses Framer Motion pulsing animation on the flame when the streak is active.
- **`GameHUD` component** (`src/components/gamificacion/GameHUD.tsx`): Shows the streak counter in the persistent top bar alongside hearts, XP, and coins. The streak is only visible when `racha > 0`.
- **`WeekStreak` component** (inline in `src/pages/MiCampoHoy.tsx`): Shows a 7-day week view with checkmarks for completed days. Styled with Duolingo's orange color (#FF9600).
- **Narrative engine** (`src/lib/narrativeEngine.ts`): `getStreakNarrative()` returns contextual Spanish text: "start" for day 1, "building" for <7 days, "strong" for <30 days, "epic" for 30+ days, and a "broken" message.
- **PlantaGuardiana emotion** (`src/lib/plantaEmotionEngine.ts`): The companion plant's emotion factors in `rachaDias >= 7` to trigger the "emocionada" (excited) state.
- **Database schema** (`supabase/migrations/20260401000000_gamificacion.sql`): `progresion_usuario` table has `racha_dias`, `racha_max`, and `ultimo_login` columns.

### What SmartGrow SHOULD Add/Change

**MISSING: Streak Freeze.**
The `EconomiaUsuario` type already has `escudo_activo` and `escudo_expira` fields, and the `useEconomia` hook has `activateEscudo()`. The Tienda even sells a "Escudo 24h" for 40 coins. However, the `updateStreak` mutation in `useProgresion.ts` does NOT check for an active escudo before resetting the streak. If `diffDays > 1`, it blindly resets to 1 regardless of whether a shield is equipped. This is a critical bug -- the escudo is sold but does nothing for streaks.

**Fix required**: Modify `useProgresion.ts` `updateStreak` to check `economia.escudo_activo && escudo_expira > yesterday` before resetting the streak. If a shield is active and covers the missed day, increment the streak and deactivate the shield.

**MISSING: Streak Wager.**
No wager system exists. Should be added to Tienda as a "bet" mechanic: spend 25 coins, maintain streak for 7 days, earn 60 coins. This is a straightforward extension of `useEconomia`.

**MISSING: Streak milestones and celebrations.**
`LevelUpCelebration` component exists but only triggers on level changes. No celebration triggers at streak milestones (7, 30, 50, 100 days). Should create a `StreakMilestoneCelebration` component or extend `LevelUpCelebration` with streak milestones. The shareable card for "7-Day Guardian" is described in the Master Plan but not implemented.

**MISSING: Streak Society.**
No cohort-based streak leaderboard exists. The current leaderboard (`useTablaClasificacion`) only tracks XP by period. A streak-specific cohort would require a new query or view grouping active-streak users.

**MISSING: Streak repair.**
No mechanism to restore a broken streak for a gem/coin cost. Should be offered as a one-time popup when the user opens the app and their streak has been broken in the last 48 hours.

### Priority: P0

Streak freeze is P0 because the escudo is already sold in the Tienda but does not function -- this is a broken promise to the user. Streak milestones at Day 7 are P0 because the Master Plan identifies the 7-day hook as the single most important retention metric. Streak wager and streak society are P1.

---

## 2. HEARTS (Lives System)

### How Duolingo Implements It

Hearts function as a limited-attempt system that makes mistakes meaningful without being permanently punishing.

**Core mechanics:**
- Users start each day with 5 hearts. Each incorrect answer in a lesson costs 1 heart. At 0 hearts, the user cannot continue new lessons.
- Hearts regenerate passively: 1 heart every 4-5 hours, back to 5 maximum. This creates a natural "come back later" cadence.
- Users can earn hearts immediately by completing a "practice" session (reviewing previously learned material). This is a brilliant retention design -- it converts punishment (running out of hearts) into a positive action (revision of old material, which reinforces long-term memory).
- Hearts can also be restored by watching an ad (free tier) or are unlimited for Duolingo Plus subscribers ($6.99/month). This makes hearts a monetization lever.
- The heart count is always visible in the top navigation bar, using a red heart icon with an animated pulse when hearts are low.
- At 1 heart remaining, a warning screen appears: "Careful! You only have 1 heart left." This triggers loss aversion.
- When hearts reach 0, a full-screen modal explains options: wait for regeneration, practice to earn hearts, or upgrade to Plus.

**Psychological levers:**
- Scarcity (Cialdini): Limited hearts make each attempt feel more valuable.
- Loss aversion: Losing a heart is twice as painful as gaining one is pleasurable.
- Behavioral conversion: The "practice to earn hearts" loop converts a negative experience into productive learning.

### What SmartGrow ALREADY Has

SmartGrow has a hearts system with solid infrastructure:

- **`EconomiaUsuario` type** (`src/types/gamificacion.ts`): Tracks `corazones` (current hearts), `corazones_max` (maximum, default 5), and `escudo_activo` (shield protects hearts).
- **`useEconomia` hook** (`src/hooks/useEconomia.ts`): Full CRUD for hearts -- `spendCorazones()` (reduces hearts, respects active shield), `gainCorazones()` (restores up to max), `activateEscudo()` (enables shield for N hours). The shield check in `spendCorazones` is correct: it checks both `escudo_activo` and whether `escudo_expira` is in the future.
- **`CorazonesDisplay` component** (`src/components/gamificacion/CorazonesDisplay.tsx`): Renders hearts with 3D icon (`icon3dHeart`), animated number with spring bounce on change. Supports compact mode for HUD.
- **`GameHUD`** (`src/components/gamificacion/GameHUD.tsx`): Hearts are the first item displayed in the persistent top bar, always visible.
- **PlantaGuardiana emotion** (`src/lib/plantaEmotionEngine.ts`): Plant goes "triste" (sad) when `corazones === 0` and "preocupada" (worried) when `corazones <= 2 && alertasActivas > 0`. This emotional mirror is exactly what Duolingo does with Duo's sad face at low hearts.
- **Tienda items**: "Corazon Extra" for 30 coins (restores 1 heart) and "Escudo 24h" for 40 coins (prevents heart loss) are already defined in the fallback items in `src/pages/Tienda.tsx`.
- **Ruleta prizes** (`src/lib/xpConfig.ts`): The daily spin wheel includes a "+1 heart" prize and a "Escudo 24h" prize.

### What SmartGrow SHOULD Add/Change

**MISSING: Heart regeneration over time.**
Duolingo regenerates 1 heart every 4-5 hours. SmartGrow has no passive regeneration. Hearts only change when explicitly spent or gained via mutations. Should add a server-side cron job (Supabase scheduled function) or client-side calculation: compare `economia.updated_at` to now, grant 1 heart per 4 hours elapsed (up to `corazones_max`). Client-side is simpler: `useEconomia` should calculate "virtual" current hearts based on time elapsed since last heart loss.

**MISSING: "Practice to earn hearts" loop.**
When hearts reach 0, Duolingo offers practice sessions to earn hearts back. SmartGrow should offer a "play a mini-game to earn a heart" prompt when hearts are depleted. The mini-game infrastructure already exists (`src/components/minijuegos/`). Connect it: completing any mini-game with score >= 70% restores 1 heart.

**MISSING: Heart depletion blocking.**
Nothing in the codebase prevents a user from continuing activities at 0 hearts. In Duolingo, 0 hearts = cannot start new lessons. SmartGrow should gate mini-games behind a heart check: attempting a mini-game at 0 hearts shows a modal offering options (wait, practice easier content, buy a heart from Tienda).

**MISSING: Low-heart warning UI.**
No warning appears at 1-2 hearts. Should add a visual indicator (heart turns gray/cracked, pulse animation speeds up) and a narrative from PlantaGuardiana ("Cuidado, me siento debil...").

**CHANGE: Heart spending is not wired to mini-games.**
The `spendCorazones` function exists but is not called anywhere in the mini-game flow. When a user gets a wrong answer in a mini-game, hearts should be deducted. This requires adding `spendCorazones(1)` to the error handling in `JuegoRiego.tsx`, `JuegoPlaga.tsx`, `JuegoDiagnostico.tsx`, and `JuegoFertilizacion.tsx`.

### Priority: P1

Heart regeneration is P1 because the hearts system exists but is static -- without regeneration, hearts are just a number that decreases and never recovers organically. The "practice to earn hearts" loop is P1 because it converts a negative experience into engagement. Heart-gating mini-games is P1 because without consequences, hearts are decorative.

---

## 3. LEAGUES

### How Duolingo Implements It

Leagues are Duolingo's weekly competitive layer, responsible for the end-of-week XP surges that characterize high-engagement users.

**Core mechanics:**
- Users are placed into cohorts of exactly 30 people. Cohort assignment is based on activity level -- casual learners compete against casual learners, power users against power users. This prevents discouragement.
- There are 10 tiers (Bronze, Silver, Gold, Sapphire, Ruby, Emerald, Amethyst, Pearl, Obsidian, Diamond). Users start in Bronze.
- Each week (Monday to Sunday), users earn XP through normal activity. The leaderboard ranks all 30 cohort members by weekly XP.
- At week's end: the top 10 users promote to the next tier, the middle 15 stay, the bottom 5 demote. This creates three distinct emotional experiences: triumph (promotion), relief (staying), and loss aversion (demotion).
- Promotion and demotion zones are visually marked with green (promote), neutral, and red (demote) backgrounds on the leaderboard. Users in the demotion zone receive extra push notifications.
- Leagues unlock after the user completes their first week of activity (Day 7+). This is deliberate -- new users are shielded from competitive pressure during the fragile onboarding period.
- The top 3 finishers each week receive gem bonuses and exclusive badges. First place gets a crown icon for the following week.
- Users can "opt out" of leagues but this is buried deep in settings. The default is opt-in.

**Psychological levers:**
- Social comparison (Festinger, 1954): Seeing others' XP creates upward drive.
- Loss aversion (demotion): Users in the bottom 5 do "panic sessions" late Sunday, creating massive end-of-week engagement spikes.
- Group size optimization: 30 people is large enough for competition but small enough that individuals feel visible.
- Tier aspiration: The 10-tier system creates long-term goals beyond weekly wins.

### What SmartGrow ALREADY Has

- **`EntradaClasificacion` type** (`src/types/gamificacion.ts`): Tracks `usuario_id`, `nombre_display`, `xp_total`, `nivel`, and `periodo` ('semanal' | 'mensual' | 'all_time').
- **`useTablaClasificacion` hook** (`src/hooks/useTablaClasificacion.ts`): Fetches leaderboard data from `tabla_clasificacion` table, ordered by `xp_total` descending, limited to top 10. Supports period switching.
- **`LeaderboardWidget` component** (`src/components/gamificacion/LeaderboardWidget.tsx`): Renders the leaderboard with period selector, podium visualization, and current user position highlighting.
- **`Leaderboard` page** (`src/pages/Leaderboard.tsx`): Full page with "Tu Posicion" card showing rank, XP bar, and the leaderboard widget. Period tabs for weekly/monthly/all-time.
- **`update-leaderboard` edge function** (`supabase/functions/update-leaderboard/index.ts`): Server-side function for updating leaderboard entries.
- **`tabla_clasificacion` table** (`supabase/migrations/20260401000000_gamificacion.sql`): Stores leaderboard snapshots with indexes on `(periodo, xp_total DESC)`.
- **Master Plan references**: 10 league tiers defined as Semilla, Brote, Tallo, Hoja, Flor, Fruto, Cosecha, Experto, Maestro, Leyenda.

### What SmartGrow SHOULD Add/Change

**MISSING: 30-person cohort assignment.**
The current leaderboard is a global top-10. There is no cohort system. All users compete against all users, which means new farmers with 50 XP see veterans with 5,000 XP and feel hopeless. Must implement cohort assignment: when a user's first week ends (Day 7), assign them to a cohort of ~30 users with similar weekly XP output. Store cohort ID in `tabla_clasificacion` or a new `cohort_asignacion` table.

**MISSING: Promotion/demotion mechanics.**
No tier system is implemented. The `EntradaClasificacion` type has no `liga` or `tier` field. Must add: `liga_actual` (current tier), `liga_anterior` (for promotion/demotion animation). The `update-leaderboard` edge function should run weekly (Sunday night) to calculate promotions (top 10), demotions (bottom 5), and stayers (middle 15), then update tier assignments.

**MISSING: Demotion zone visual feedback.**
The leaderboard does not color-code positions by promotion/demotion status. Should add green background for positions 1-10, neutral for 11-25, and red for 26-30 in the `LeaderboardWidget`.

**MISSING: Activity-based matchmaking.**
No matchmaking logic exists. The `update-leaderboard` function should group users by weekly XP range when assigning cohorts. New implementation needed.

**MISSING: League unlock gating.**
Leagues should not be visible until Day 7 (per Master Plan Section 5). Currently the Leaderboard page is accessible from the bottom nav immediately. Need a feature gate check: if `progresion.racha_dias < 7 || daysOnPlatform < 7`, show a "Leagues unlock on Day 7" preview screen instead.

**CHANGE: Leaderboard limit.**
Currently fetches only top 10 (`limit(10)`). Should fetch all 30 members of the user's cohort.

### Priority: P1

Cohort assignment and tier system are P1 because the current global leaderboard is psychologically counterproductive -- it discourages new users instead of motivating them. League gating behind Day 7 is P0 (it is part of the 7-Day Hook sequence). The weekly promotion/demotion flow with the `update-leaderboard` edge function is P1.

---

## 4. LEARNING PATH

### How Duolingo Implements It

Duolingo's learning path underwent a major redesign in 2022, moving from a wide skill tree to a single linear winding path. This was one of the most impactful UX changes in the app's history.

**The old model (skill tree, pre-2022):**
- A branching tree of skill nodes. Users could choose which skill to work on. Multiple paths available at any time.
- Problem: Choice paralysis. Users spent time deciding WHAT to learn instead of learning. Data showed new users were 20% less likely to complete their first lesson when presented with multiple options. The illusion of freedom was actually a retention killer.

**The new model (linear path, 2022-present):**
- A single winding path of nodes, each representing a lesson or practice session. Users see the next 5-7 nodes ahead, and past completed nodes behind.
- Each node has a state: locked (gray), available (colored, pulsing), in-progress (partially filled), and completed (gold crown). Only 1-2 nodes are available at any time.
- The path visually winds left and right across the screen, creating a sense of journey. Milestone markers appear at regular intervals (Unit 1 complete, Unit 2 begins, etc.).
- Periodic "checkpoint" nodes require passing a test to proceed. These validate that the user actually learned the material.
- "Legendary" challenges appear on completed nodes -- optional harder versions that award bonus XP and a purple crown.
- The path includes interspersed "stories" (short reading/listening comprehension narratives) that break up the lesson-practice-lesson monotony.

**Why they changed:**
- A/B testing showed the linear path increased D14 retention by 17% compared to the skill tree.
- Users completed 25% more lessons per session because there was no decision overhead.
- The linear path made progress feel tangible -- every node completed is visible forward motion.
- Reduced the "where do I even start?" problem for returning users who had been away for a week.

### What SmartGrow ALREADY Has

- **`Explorar` page** (`src/pages/Explorar.tsx`): Currently a flat grid of 12 navigation buttons (Terrenos, Satelital, Campo AI, Alertas, Tareas, Finanzas, Reportes, Auto, Integra, Historial, Logros, Tienda). This is essentially a feature launcher, not a learning path. Each button is a 3D-styled card with an icon.
- **Master Plan prescription**: The Master Plan (Section 4, "FIX") explicitly calls for redesigning Explorar as a "Learning Path (Duolingo's winding path). Each node is a mini-game or knowledge check." The proposed progression is: Soil Prep > Planting > Irrigation > Pest Management > Harvest.
- **Mini-games**: 4 games exist (`JuegoRiego`, `JuegoPlaga`, `JuegoDiagnostico`, `JuegoFertilizacion`) plus a `MiniGameModal` wrapper. These are the content that should populate the learning path nodes.
- **Mission system**: `useMisiones` supports `diaria`, `semanal`, and `estacional` mission types with progress tracking. This is structurally similar to path node progression.

### What SmartGrow SHOULD Add/Change

**BUILD: Complete learning path UI in Explorar.**
Replace the current grid with a winding path visualization. Each node represents either: (a) a mini-game, (b) a knowledge quiz (Trivia Agricola), (c) an educational reading (agri-tip), or (d) a checkpoint test. Nodes are organized into units: Unit 1 Soil Prep, Unit 2 Planting, Unit 3 Irrigation, Unit 4 Pest Management, Unit 5 Harvest, with 5-8 nodes per unit.

**BUILD: Node state management.**
New hook `useLearningPath` that tracks: which nodes are completed, which is current, which are locked. Store in Supabase (new table `learning_path_progress` with columns: `usuario_id`, `node_id`, `estado`, `score`, `completed_at`). Nodes unlock sequentially -- completing node N unlocks node N+1.

**BUILD: Path visualization component.**
A vertically scrolling path that winds left-right. Each node is a circle with state-based styling: gray/locked, colored/available, gold/completed. Use Framer Motion for node unlock animations. The current node should pulse and be centered on screen when the page loads.

**KEEP: Explorar's current navigation as "Quick Access" panel.**
The 12-item grid is still useful as a power-user shortcut. Move it to a secondary tab or bottom section of the Explorar page. The learning path should be the primary content.

**BUILD: Checkpoint nodes.**
Every 5-7 nodes, insert a checkpoint that requires passing a 5-question quiz with >= 80% score to proceed. This validates learning and creates a sense of accomplishment.

### Priority: P1

The learning path is P1 per the Master Plan (Phase 2, item 2.2). It is the primary mechanism for structured agricultural education, which is SmartGrow's core value proposition beyond gamification. Without it, Explorar is just a menu page.

---

## 5. NOTIFICATIONS (5-Stage Escalation)

### How Duolingo Implements It

Duolingo's notification system is one of the most studied and copied in the industry. It drove a 5% increase in DAU in a single quarter (Q3 2023 earnings call). The key insight is that notifications are not one-size-fits-all -- they escalate in emotional intensity based on how long the user has been absent.

**The 5-stage escalation:**

| Stage | Trigger | Copy Style | Example | Emoji/Tone |
|-------|---------|-----------|---------|------------|
| 1. Gentle Reminder | Same-day, user hasn't done lesson by usual time | Friendly, informational | "Time for your daily lesson!" | Neutral Duo |
| 2. Mild Guilt | 1 day missed | Light social proof, gentle nudge | "You're on a 5-day streak! Don't lose it today." | Duo looking hopeful |
| 3. Mascot Emotion | 2 days missed | Anthropomorphized sadness | "Duo is sad. You haven't practiced in 2 days." | Duo crying |
| 4. Streak Warning | 3 days missed | Explicit loss framing | "Your 15-day streak is about to disappear forever!" | Duo panicking, red background |
| 5. Last Chance / Reverse Psychology | 4-5 days missed | Passive-aggressive, humor, or opt-out framing | "These reminders don't seem to be working. We'll stop bothering you." / "Fine, we'll let your streak die." | Duo looking away, arms crossed |

**Additional notification strategies:**
- **Time personalization**: Duolingo tracks when each user typically completes their lesson and sends reminders 30 minutes before that time. If the user usually practices at 8 PM, the reminder comes at 7:30 PM.
- **A/B tested copy**: Every notification variant is A/B tested. Duolingo has tested over 1,000 notification copy variants. Loss-framed messages ("Don't lose your streak") outperform gain-framed ("Keep your streak going") by approximately 2x in click-through rate.
- **Duo's emotional states**: The mascot (the green owl) has ~8 visual states used in notifications: happy, neutral, hopeful, sad, crying, angry, disappointed, passive-aggressive. Each maps to a specific escalation stage. Users report feeling genuinely guilty when they see sad Duo -- this anthropomorphization is intentional.
- **Smart frequency capping**: Never more than 1 push notification per day. If the user dismisses 3 consecutive notifications without opening the app, Duolingo backs off to every-other-day. Over-notification is tracked as a churn signal.
- **Re-engagement campaigns**: After 7+ days of inactivity, Duolingo switches from push notifications to email campaigns with "We miss you" messaging and a special re-engagement bonus (double XP for the first lesson back).

### What SmartGrow ALREADY Has

- **`notifications.ts` library** (`src/lib/notifications.ts`): Basic push notification infrastructure. Can request permission, send notifications via Service Worker or Notification API. Has preference types for push, email, weather, crop, sensor alerts, and weekly reports. Has specific functions for `notifyWeatherAlert()`, `notifyCropAlert()`, and `notifySensorAlert()`.
- **Notification preferences**: Stored in localStorage via `getNotificationPreferences()` / `saveNotificationPreferences()`. Default: push disabled, email enabled, all alert types on, weekly reports off.
- **PlantaGuardiana emotion states** (`src/lib/plantaEmotionEngine.ts`): 7 emotional states (feliz, neutral, triste, emocionada, dormida, preocupada, celebrando) that map to engagement context. This is SmartGrow's equivalent of "sad Duo."
- **Companion speech** (`src/lib/plantaEmotionEngine.ts`): `getPlantaSpeech()` returns contextual messages: "Me siento debil..." when sad, "Hay alertas pendientes..." when worried. These could be repurposed as notification copy.
- **Narrative engine** (`src/lib/narrativeEngine.ts`): `getStreakNarrative()` produces escalating messages: "Tu racha comienza" at Day 1, "Tu racha se fortalece" at Day 7, "EPICA racha" at Day 30, and a "broken" message when the streak dies. `getContextualCompanionMessage()` selects priority-based messages considering streak, alerts, missions, health, and recent level-ups.
- **`generate-briefing` edge function**: Exists in Supabase but is not wired to push notifications.

### What SmartGrow SHOULD Add/Change

**BUILD: Notification escalation engine (`src/lib/notificationEngine.ts`).**
Create a 5-stage escalation system adapted for SmartGrow:

| Stage | Trigger | SmartGrow Copy | PlantaGuardiana State |
|-------|---------|---------------|----------------------|
| 1. Patrulla Matutina | Same day, user hasn't opened by preferred time | "Buenos dias, Guardian. Tu reporte de campo esta listo." | feliz |
| 2. Racha en Riesgo | 1 day missed | "Tu racha de {N} dias esta en peligro. Tu PlantaGuardiana te espera." | preocupada |
| 3. Planta Triste | 2 days missed | "Tu PlantaGuardiana se esta marchitando... lleva 2 dias sin tu cuidado." | triste |
| 4. Ultima Oportunidad | 3 days missed | "Tu racha de {N} dias desaparecera manana si no patrullas." | triste (with wilting visual) |
| 5. Despedida | 4-5 days missed | "Entendemos. Dejaremos de enviar recordatorios... tu planta se las arreglara sola." | dormida (giving up) |

**BUILD: Time-personalized scheduling.**
During onboarding Day 0, the user selects their preferred morning briefing time (Master Plan Section 5 specifies this). Store this time in user preferences. Schedule push notifications relative to this time. Use Supabase scheduled functions or a cron-like service.

**BUILD: Notification state tracking.**
New Supabase table `notification_history` tracking: `usuario_id`, `stage` (1-5), `sent_at`, `opened` (boolean), `dismissed` (boolean). This enables smart frequency capping and escalation logic.

**WIRE: Connect `generate-briefing` to push notifications.**
The briefing edge function already exists. It should generate personalized morning briefing content and trigger a push notification via the notification system. Currently orphaned.

**BUILD: Re-engagement email flow.**
After 7+ days inactive, trigger an email (via Supabase or external service) with "Tu campo te necesita" messaging and a special re-engagement bonus (double XP for first session back, "Welcome Back" mini-celebration).

### Priority: P0

The Master Plan identifies notification escalation as P0 (Phase 1, item 1.4) with a retention impact of 8/10. The morning briefing system is also P0 (Phase 1, item 1.3) at 9/10. This is the trigger mechanism for the entire daily habit loop -- without it, users must remember to open the app on their own.

---

## 6. XP SYSTEM

### How Duolingo Implements It

XP (Experience Points) is the universal currency of progress in Duolingo. Every action earns XP, and XP drives level progression, league ranking, and achievement unlocks.

**Core mechanics:**
- **Lesson XP**: Completing a standard lesson awards 10-15 XP. Perfect lessons (no mistakes) award a bonus 5 XP. Longer lessons (listening/speaking) award proportionally more.
- **Practice XP**: Reviewing old material awards 10 XP. This keeps practice rewarding even when the user is not learning new content.
- **Bonus XP / Streak Bonus**: Users with active streaks earn a streak bonus: +1 XP per streak day, capped at +10 XP for a 10+ day streak. This makes streaks compound in value.
- **XP Boost**: A purchasable item (gems or Plus subscription) that doubles all XP earned for 15 minutes. This creates urgency ("use it now") and a power-up fantasy.
- **Double XP events**: Periodic (usually weekend) events where all XP earnings are doubled. Creates FOMO and drives weekend engagement spikes.
- **Ramp up**: XP requirements per level increase geometrically. Early levels are fast (create instant gratification), later levels are slower (prevent feeling of stagnation by stretching out rewards).
- **XP animation**: Every XP gain triggers a floating "+15 XP" animation that flies from the action to the XP counter in the nav bar. This makes every XP gain visible and satisfying.
- **Combo multiplier**: Getting multiple correct answers in a row increases a combo counter that multiplies XP: 2x at 3 correct, 3x at 5 correct, 4x at 8 correct. Breaking the combo resets to 1x. This gamifies accuracy within a single session.

### What SmartGrow ALREADY Has

SmartGrow has a well-structured XP system:

- **`XP_AMOUNTS` config** (`src/lib/xpConfig.ts`): Defines XP per action -- `login_diario` (5), `visitar_parcela` (5), `completar_tarea` (20), `resolver_alerta` (15), `crear_parcela` (50), `generar_memoria` (30), `compartir_vista` (25), `minijuego_riego` (75), `minijuego_plaga` (60), `minijuego_diagnostico` (50), `minijuego_fertilizacion` (65), `minijuego_trivia` (15 per question). This is a comprehensive XP table.
- **`NIVELES` config** (`src/lib/xpConfig.ts`): 5 levels with thresholds -- Novato (0-499), Aprendiz (500-1499), Agricultor (1500-3999), Experto (4000-9999), Maestro (10000+). Geometric progression is present (each level requires roughly 2-3x the XP of the previous).
- **`getMiniGameReward()` function** (`src/lib/xpConfig.ts`): Calculates scaled XP and coin rewards based on score percentage. A score of 100 gives full base XP; a score of 50 gives 50% base XP, with a floor of 30%.
- **Helper functions**: `getNivelForXP()`, `getXPProgress()`, `getXPToNextLevel()`, `checkLevelUp()`, `formatXP()` -- all well-implemented.
- **`useProgresion` hook** (`src/hooks/useProgresion.ts`): `awardXP` mutation that adds XP, recalculates level, detects level-ups, and persists to Supabase.
- **`XPBar` component** (`src/components/gamificacion/XPBar.tsx`): Visual XP progress bar used in MisionesHub, Leaderboard, and MiCampoHoy.
- **`GameHUD`**: Shows level number and XP bar in the persistent top bar.
- **`LevelUpCelebration`** (`src/components/gamificacion/LevelUpCelebration.tsx`): Full-screen celebration modal on level-up.
- **Coin system parallel**: `COIN_AMOUNTS` defines coin rewards per mini-game. This is separate from XP (coins are spendable, XP is permanent).

### What SmartGrow SHOULD Add/Change

**MISSING: Streak bonus XP.**
No XP multiplier based on streak length. Should add: `streakBonus = Math.min(rachaDias, 10)` extra XP per action. This makes maintaining a streak economically valuable, not just psychologically.

**MISSING: XP Boost power-up.**
The Tienda has a "XP Doble (1h)" item defined in fallback data (`pow_xp2`, 60 coins, `{ type: "xp_boost", multiplier: 2, hours: 1 }`). The item can be purchased. However, the `awardXP` mutation in `useProgresion` does not check for an active XP boost before calculating XP. The boost is sold but does not function.

**Fix required**: Modify `useProgresion.ts` `awardXP` to check `economia.xp_boost_active && xp_boost_expira > now()`. If active, multiply `xpToAdd` by the boost multiplier. Requires adding `xp_boost_activo` and `xp_boost_expira` fields to `EconomiaUsuario` (or reuse `escudo_activo/escudo_expira` pattern).

**MISSING: Floating XP animation.**
No "+15 XP" animation flies to the HUD when XP is earned. The Master Plan notes that XP events fire via `window.dispatchEvent('sg:xp')` but verification of the global listener is incomplete. Should create a global `XPPopup` component that listens for XP events and renders a floating animation from the action source to the HUD XP counter.

**MISSING: Combo multiplier.**
No combo system in mini-games. Consecutive correct answers should build a multiplier. This is especially relevant for `JuegoPlaga` (swipe game) and future Trivia Agricola.

**MISSING: Double XP events.**
No event system for limited-time XP multipliers. Should be implementable via a server-side flag: `active_event: { type: 'double_xp', expires: timestamp }`. Check this flag in `awardXP`.

**CHANGE: Level count may be too low.**
5 levels means a dedicated user hits Maestro within weeks and has no further progression. Duolingo has effectively infinite levels. Consider expanding to 10-15 levels, or adding prestige levels after Maestro (Maestro I, Maestro II, etc.) with cosmetic rewards.

### Priority: P1

Fixing the non-functional XP Boost is P1 because it is a broken Tienda purchase (same pattern as the streak freeze bug). Streak bonus XP is P1. The floating XP animation is P2 (polish). Combo multiplier and double XP events are P2.

---

## 7. DAILY QUESTS AND CHALLENGES

### How Duolingo Implements It

Daily quests provide structured short-term goals that give each session a sense of purpose beyond "do a lesson."

**Core mechanics:**
- **3 daily quests**: Each day, the user receives exactly 3 quests. The quests are simple actions: "Earn 20 XP" (easy), "Complete 2 lessons" (medium), "Get a 5-question combo" (stretch). They reset at midnight local time.
- **Quest chest**: Completing all 3 daily quests unlocks a treasure chest with gems, XP boosters, or cosmetic rewards. The chest has a variable reward table (common 60%, uncommon 25%, rare 10%, epic 4%, legendary 1%).
- **Progressive difficulty**: Quests adapt to the user's level. A new user might get "Complete 1 lesson" while a veteran gets "Earn 100 XP in listening exercises."
- **Quest variety**: Quests rotate from a pool of ~20 templates to prevent staleness. Examples: "Practice for 5 minutes," "Use a streak freeze" (drives Tienda engagement), "Complete a Story," "Score 90%+ on a lesson."
- **Monthly challenge**: A longer-running challenge (e.g., "Complete 30 lessons this month") with a cumulative progress bar. Provides a medium-term goal alongside the daily micro-goals.
- **Friend quests**: Shared quests that require cooperative completion (see Section 9).
- **Endowed progress**: New quests start with 10-20% progress pre-filled. "You already earned 5 XP today -- only 15 more for this quest!" This leverages the endowed progress effect (Nunes & Dreze, 2006) -- users given a head start are 82% more likely to complete a task.

### What SmartGrow ALREADY Has

SmartGrow has a mission system that maps closely to Duolingo's daily quests:

- **`MisionDefinicion` type** (`src/types/gamificacion.ts`): Supports `diaria`, `semanal`, and `estacional` types with name, description, icon, XP reward, conditions, and ordering.
- **`MisionUsuario` type**: Tracks per-user mission state: `estado` (activa/completada/expirada), `progreso`, `meta`, `fecha_asignada`, `fecha_expiracion`.
- **`useMisiones` hook** (`src/hooks/useMisiones.ts`): Fetches active missions, merges with definitions, separates into `diarias` and `semanales`, provides `completarMision` and `updateProgreso` mutations. Also has `assignMissions` that calls the `assign-daily-missions` edge function.
- **`MissionCard` component** (`src/components/gamificacion/MissionCard.tsx`): Renders individual mission cards with progress tracking and completion button.
- **`MissionPanel` component** (`src/components/gamificacion/MissionPanel.tsx`): Panel layout for displaying multiple missions.
- **`MisionesHub` page** (`src/pages/MisionesHub.tsx`): Full page showing daily missions, weekly missions, stats bar (racha, hearts, coins, achievements), recent achievements, and quick-link buttons to Logros and Tienda.
- **`assign-daily-missions` edge function**: Server-side mission assignment logic.
- **`MiCampoHoy` page**: Shows pending missions count and whether all daily missions are completed.

### What SmartGrow SHOULD Add/Change

**MISSING: Bonus chest for completing all 3 daily missions.**
When `narrativa.diariasCompleta >= narrativa.diariasTotal`, the MiCampoHoy page shows a celebration message ("Sin misiones pendientes" with a party icon), but no chest/reward is given. Should add: when all dailies are done, show a "Daily Patrol Complete" chest animation that grants a variable reward (coins, XP, rare cosmetic). Implement as a `DailyChest` component that uses the variable reward table from the Master Plan (Common 60%, Uncommon 25%, Rare 10%, Epic 4%, Legendary 1%).

**MISSING: Endowed progress.**
New missions start at `progreso: 0`. Should pre-fill 10-20% progress. For example, a mission "Earn 50 XP today" should start showing "10/50" because the user already earned login XP. This requires modifying the `assign-daily-missions` edge function to calculate initial progress based on the user's current-day activity.

**MISSING: Quest variety and rotation.**
The mission pool size is unclear (depends on `misiones_definicion` seed data in `20260401000001_seed_logros_misiones.sql`). Should ensure at least 20 distinct daily mission templates rotating to prevent staleness. Missions should span multiple action types: check field status, respond to an alert, play a mini-game, visit the learning path, customize your PlantaGuardiana, etc.

**MISSING: Monthly/seasonal challenge.**
The `estacional` type exists in the type definition but there is no UI or logic for seasonal challenges. Should add a "Desafio del Mes" (Monthly Challenge) card to MisionesHub showing a large progress bar with a cumulative goal.

**MISSING: Adaptive difficulty.**
No evidence of missions adapting to user level. A Level 1 Novato and a Level 5 Maestro receive the same missions. Should add level-gated mission pools: easy missions for Novato/Aprendiz, medium for Agricultor, hard for Experto/Maestro.

### Priority: P1

The daily chest is P1 because completing all daily missions currently has no tangible reward -- just a message. Endowed progress is P1 (Master Plan Phase 2, item 2.4, 6/10 impact). Quest variety is P1. Monthly challenge and adaptive difficulty are P2.

---

## 8. GEMS/LINGOTS ECONOMY

### How Duolingo Implements It

Duolingo has an in-app virtual currency (historically "Lingots," now "Gems") that functions as both a reward mechanism and a monetization tool.

**Core mechanics:**
- **Earning gems**: Completing lessons (1-5 gems), daily quests (5-15 gems), streak wagers (100 gems for winning), league placement bonuses (5-50 gems), leveling up (10-25 gems), achievement unlocks (variable).
- **Spending gems**: Streak freeze (200 gems), streak repair (variable, proportional to streak length), heart refill (450 gems), XP boost (200 gems for 15 min double XP), outfits for Duo (cosmetics for the mascot owl), bonus lessons, challenge attempts.
- **Gem economy balance**: Duolingo carefully balances earning vs. spending rates. A casual user earns ~30-50 gems per day, while a streak freeze costs 200 gems. This means a user needs ~4-5 days of consistent play to afford one streak freeze. The economy creates meaningful choices: save for a freeze? Buy a boost? Get a cosmetic?
- **Super Duolingo (paid tier)**: Unlimited hearts, no ads, unlimited streak repair. The gem economy is designed so that free users feel the pinch enough to consider paying, but not so much that they abandon.
- **Daily gem bonus**: Maintaining a streak earns a small daily gem bonus (1-2 gems at low streaks, up to 5 at high streaks). This makes the streak doubly valuable.
- **Shop design**: The gem shop has categories: Power-Ups (functional), Outfits (cosmetic for Duo), and Streak (streak-related items). Items rotate periodically to create novelty.
- **Inflation control**: Duolingo periodically adjusts gem prices and earning rates to prevent hyperinflation. Long-term players should always have meaningful things to spend on.

### What SmartGrow ALREADY Has

SmartGrow has a dual-currency system (coins + hearts) that maps to Duolingo's gems + hearts:

- **`EconomiaUsuario` type** (`src/types/gamificacion.ts`): Tracks `monedas` (coins), `corazones` (hearts), `escudo_activo` (shield), `planta_skin`, `planta_accesorios` (cosmetics), `tema_activo` (theme).
- **`COIN_AMOUNTS` config** (`src/lib/xpConfig.ts`): Coins earned per action -- mini-games (10-15 coins), mission completion (5 coins), Trivia (3 per question).
- **`useEconomia` hook**: Full CRUD -- `gainMonedas()`, `spendMonedas()`, `gainCorazones()`, `spendCorazones()`, `activateEscudo()`, `markRuletaUsed()`.
- **`MonedasDisplay` component** (`src/components/gamificacion/MonedasDisplay.tsx`): Renders coin count with 3D coin icon and animated number.
- **`Tienda` page** (`src/pages/Tienda.tsx`): Full shop with 4 categories -- Macetas (skins), Accesorios, Poderes (power-ups), Temas. 13 fallback items defined with prices ranging from 30 to 200 coins. Power-ups include Escudo 24h (40), XP Doble 1h (60), Corazon Extra (30).
- **`useTienda` hook** (`src/hooks/useTienda.ts`): Purchase tracking -- tracks bought items, available items, provides `comprar` mutation.
- **`RuletaDiaria` component** (`src/components/gamificacion/RuletaDiaria.tsx`): Daily spin wheel with a prize pool including XP (25/50/100), coins (10/25/50), hearts (+1), and shields (24h). Full animated wheel with claim flow.
- **Tienda purchase flow**: Validates sufficient coins, deducts coins, registers purchase, applies effects (heart restore, shield activation).

### What SmartGrow SHOULD Add/Change

**MISSING: Daily coin bonus tied to streaks.**
No streak-based coin bonus. Should add: `dailyStreakBonus = Math.min(rachaDias, 5)` coins awarded on daily login alongside the 5 XP for `login_diario`. This makes streaks economically rewarding.

**MISSING: League placement rewards.**
No gem/coin rewards for weekly league standings. Top 3 finishers should receive coin bonuses: 1st = 50 coins, 2nd = 30 coins, 3rd = 15 coins. Promotion to a new tier should also award coins.

**MISSING: Achievement unlock rewards.**
The `logros_definicion` table has `xp_recompensa` but no coin reward for unlocking achievements. Should add `monedas_recompensa` column or grant a fixed coin amount (10-50 based on rarity) when any achievement unlocks.

**MISSING: Item rotation in Tienda.**
All 13 items are permanently available. Duolingo rotates items to create scarcity and novelty. Should add a "featured item of the week" system and seasonal exclusive items (harvest-themed skins during fall, rain-themed during rainy season).

**MISSING: Economy balance tuning.**
Current earning rate: ~15-75 coins per mini-game + 5 per mission + daily spin (10-50). Current spending rate: cheapest item is 30 coins (Corazon Extra), most expensive is 200 (Maceta Cosmica). A user playing 2-3 mini-games daily earns ~40-60 coins/day, which means they can afford a streak freeze daily. This may be too generous -- the economy should create meaningful choices. Consider adjusting prices upward or earning rates downward to ensure ~3-5 days of play per major purchase.

**CHANGE: Streak freeze should cost coins, not just be a Tienda item.**
The Master Plan mentions 1 free streak freeze per week. This is not implemented. Add logic: users get 1 free `escudo` per week (tracked via `last_free_escudo_date`). Additional escudos cost coins from the Tienda. Currently, all escudos cost 40 coins.

### Priority: P2

The economy system is functional. The missing pieces (streak bonus, league rewards, item rotation) are enhancement-level, not structural gaps. Economy balance tuning should happen after real user data is available. However, the free weekly streak freeze is P1 because it is part of the streak system (the #1 retention mechanic).

---

## 9. FRIEND QUESTS AND SOCIAL FEATURES

### How Duolingo Implements It

Social features create accountability, competition, and shared experience -- all of which compound individual retention mechanics.

**Core mechanics:**
- **Following friends**: Users add friends by username, phone contacts, or social media connections. A friend feed shows recent activity: "Maria completed a French lesson" / "Carlos reached a 30-day streak."
- **Friend leaderboard**: A separate leaderboard showing only friends, ranked by weekly XP. This creates more intimate, meaningful competition than the 30-person league.
- **Friend quests**: Two users are paired for a cooperative quest. Both must complete their individual portion for both to receive the reward. Example: "Together, earn 100 XP today." If one user completes their half and the other doesn't, neither gets the reward. This creates social accountability.
- **Nudge**: Users can send a "nudge" (one tap) to a friend who hasn't practiced today. The friend receives a push notification: "Your friend Maria nudged you! Time to practice."
- **Streak sharing**: Users can share streak milestones to social media or messaging apps with a generated card showing their streak number and a celebratory visual.
- **Duo's classroom**: Educators can create classrooms for students, tracking progress and assigning specific lessons. (Less relevant for SmartGrow.)
- **Leaderboard reactions**: Users can react (thumbs up, fire, mind-blown) to friends' leaderboard positions. These generate notifications for the recipient.

### What SmartGrow ALREADY Has

SmartGrow's social features are minimal:

- **Leaderboard**: Global ranking (`useTablaClasificacion`, `Leaderboard` page). No friend-specific view.
- **Shareable views**: `VistaCompartida` page and `compartir_vista` XP action exist for sharing dashboard views via public links. However, the Master Plan marks this for redesign (Section 4, "KILL").
- **Social proof narrative**: `narrativeEngine.ts` has `getContextualCompanionMessage()` that references mission completion but no friend-specific messaging. The Master Plan (Day 4 of 7-Day Hook) describes "3 farmers near you also completed their patrol today" -- but this is not implemented.
- **No friend system**: No friend list, no follow mechanism, no friend search, no friend leaderboard.

### What SmartGrow SHOULD Add/Change

**BUILD: Friend system (basic).**
New Supabase table `amigos` with columns: `usuario_id`, `amigo_id`, `estado` (pending/accepted), `created_at`. New hook `useAmigos` for sending/accepting friend requests. Search by username or invite via WhatsApp link (critical for Mexican farmer audience -- WhatsApp is the dominant messaging app).

**BUILD: Friend leaderboard tab.**
Add a "Amigos" tab to the Leaderboard page alongside the existing periodo tabs. Shows only friends' weekly XP rankings.

**BUILD: Nudge feature.**
A single-tap action on a friend's profile or leaderboard entry that sends them a push notification: "Tu amigo {nombre} te echo porras! Hora de patrullar." Limit to 1 nudge per friend per day to prevent spam.

**BUILD: Social proof notifications.**
During the daily briefing or MiCampoHoy load, show: "{N} agricultores en tu region completaron su patrulla hoy." This does not require a friend system -- it can be derived from aggregate leaderboard activity data.

**BUILD: Shareable achievement/streak cards.**
When a user hits a streak milestone or unlocks an achievement, generate a visual card (using Canvas or html2canvas) with their stats, PlantaGuardiana visual, and a SmartGrow branded frame. Share button targeting WhatsApp, Instagram Stories, and generic clipboard copy.

**BUILD: Cooperative weekly challenges.**
"Tu region debe identificar colectivamente 500 plagas esta semana." Requires a new `desafios_cooperativos` table tracking regional progress. Reward all participants when the goal is met.

### Priority: P2

Social features are Phase 3 in the Master Plan (Weeks 6-7). The friend system is a significant engineering investment, and its value compounds only with user base growth. Social proof notifications are P1 because they can be implemented without a friend system (use aggregate data). Shareable cards are P2. Cooperative challenges are P2.

---

## 10. RETENTION METRICS (D1/D7/D30)

### How Duolingo Achieves Industry-Leading Retention

Duolingo's retention numbers are exceptional by consumer app standards:

**Reported metrics (2023-2025 SEC filings and earnings calls):**
- **D1 (Day 1 retention)**: ~55-60%. Driven by the frictionless first lesson experience -- the user completes their first lesson within 60 seconds of opening the app without creating an account.
- **D7 (Day 7 retention)**: ~35-40%. Users who reach Day 7 are the "hook point." Duolingo's entire onboarding is designed to get users past this threshold.
- **D14 retention**: ~25-30%. Streak wagers boost this by 14%.
- **D30 (Day 30 retention)**: ~18-22%. Leagues and social features are the primary D30 drivers.
- **DAU/MAU ratio**: ~55% (Q4 2024). This is among the highest in consumer apps. For context, Facebook averages ~65%, most apps average 15-25%.
- **Paid conversion**: ~8% of MAU become Super Duolingo subscribers. Hearts depletion is the #1 conversion trigger.

**What drives each metric:**

| Metric | Primary Driver | Secondary Driver | SmartGrow Equivalent |
|--------|---------------|-----------------|---------------------|
| D1 | Instant first success (first lesson in <60 sec) | Simple, beautiful first screen | Day 0 onboarding: first patrol in <3 min |
| D7 | Streak + daily notifications | Progressive disclosure keeps it fresh each day | 7-Day Hook sequence (Master Plan Section 5) |
| D14 | Streak wagers + habit formation | Hearts scarcity drives practice sessions | Streak wager + mini-game practice loop |
| D30 | Leagues + social comparison | Monthly challenge completions | League promotion/demotion + seasonal challenge |
| DAU/MAU | Overlapping retention stack | No single feature carries all weight | Compound system: streak + briefing + missions + leagues + PlantaGuardiana |

**Duolingo's retention stack (how mechanics compound):**

1. **Trigger**: Push notification (morning reminder)
2. **Action**: Open app (see streak counter, PlantaGuardiana equivalent: Duo)
3. **Variable reward**: Daily quest variety + unpredictable gems + league position change
4. **Investment**: Streak lengthened, XP earned, league position improved, hearts managed

Each session deepens the user's investment (Hooked Model, Nir Eyal). The more sessions completed, the more painful abandonment becomes. This is ethical when the core activity (learning a language / monitoring a field) is genuinely valuable.

**Critical Duolingo insight: "The first week is all that matters."**
Duolingo's growth team has stated publicly that improving D7 retention by 1% has more impact on DAU than improving any other metric. Their entire product roadmap is indexed to D7. Every feature is evaluated by "Does this help users reach Day 7?" If not, it is deprioritized.

### What SmartGrow ALREADY Has (Retention Stack Assessment)

SmartGrow's current retention stack is partially built:

| Layer | Status | Component | Gap |
|-------|--------|-----------|-----|
| **Trigger (Notification)** | Partial | `notifications.ts` can send push notifications. `generate-briefing` edge function exists. | Not wired together. No escalation. No time personalization. |
| **Action (Open app)** | Strong | `MiCampoHoy` is a compelling home screen with PlantaGuardiana, alerts, missions, and leaderboard preview. | Streak counter is small in HUD, not the hero element. |
| **Variable reward** | Partial | `RuletaDiaria` daily spin, narrative variation via `narrativeEngine`, mini-game score variety. | No variable discovery system (1-in-5 checks revealing bonus). No daily chest for completing all missions. |
| **Investment** | Moderate | Streak data tracked, XP accumulated, coins earned, PlantaGuardiana customization. | PlantaGuardiana does not visually grow over time (growth stages exist in code but limited visual differentiation). |
| **Social** | Weak | Leaderboard exists but no cohorts, no friends, no nudges, no social proof. | No friend system. No shareable cards. |
| **Loss aversion** | Partial | Streak exists. Hearts exist. PlantaGuardiana goes sad. | Streak freeze does not work. Hearts don't regenerate. No demotion zones in leagues. |
| **7-Day Hook** | Not implemented | Onboarding page exists but is generic. | Master Plan Section 5 describes full 7-day sequence, none of which is built. |

### What SmartGrow SHOULD Add/Change

**BUILD: The 7-Day Hook (Priority: P0).**
This is the single highest-impact feature. The Master Plan describes a detailed day-by-day sequence (Section 5). Nothing from this sequence is currently implemented. Requires:
- New `useOnboardingProgress` hook tracking which day the user is on (0-7) and what features are unlocked.
- Progressive disclosure system: hide leagues, Tienda, achievements, advanced features until the appropriate day.
- Simulated alerts for new users without real sensor data.
- Day 7 celebration with league unlock and "Guardian Circle" badge.

**BUILD: Retention analytics tracking.**
No analytics infrastructure visible in the codebase. Must track: daily active users, D1/D7/D14/D30 retention cohorts, streak distribution, session length, feature usage frequency, mission completion rate, mini-game play rate. This data is essential for measuring whether gamification changes are working. Implement via Supabase custom logging table or integrate an analytics service (Posthog, Mixpanel, or Amplitude).

**FIX: Make the retention stack actually compound.**
Right now, individual mechanics exist but don't reinforce each other:
- Streak does not affect XP earnings (no streak bonus XP).
- Hearts do not gate mini-games (no consequence for 0 hearts).
- Missions do not grant a chest/bonus for full daily completion.
- Leagues have no promotion/demotion.
- Notifications do not escalate.
- PlantaGuardiana's emotional state is not used in push notification copy.

Each of these is a broken link in the retention chain. The compounding effect that makes Duolingo's system so powerful comes from the interconnection of mechanics, not just their individual existence.

### Priority: P0

D7 retention is the north star metric. The 7-Day Hook is the single most important feature to build. Retention analytics is P0 because without measurement, there is no way to know if any change is working. Fixing the compound mechanics (streak freeze, heart gating, daily chest) is P1 collectively.

---

## 11. PRIORITY SUMMARY MATRIX

### P0 -- Must Build Immediately (Blocks Everything Else)

| Item | Mechanic | What To Do | Key Files |
|------|----------|-----------|-----------|
| P0-1 | 7-Day Hook | Build the structured onboarding sequence (Master Plan Section 5) | New: `src/hooks/useOnboardingProgress.ts`, modify `src/pages/Onboarding.tsx` |
| P0-2 | Notification Escalation | Build 5-stage escalation engine with PlantaGuardiana emotional states | New: `src/lib/notificationEngine.ts`, wire `generate-briefing` edge function |
| P0-3 | Streak Freeze Fix | Make escudo actually prevent streak reset in `useProgresion.updateStreak()` | `src/hooks/useProgresion.ts`, `src/hooks/useEconomia.ts` |
| P0-4 | Morning Briefing | Wire `generate-briefing` to push notifications, set user-preferred time | `supabase/functions/generate-briefing/`, `src/lib/notifications.ts` |
| P0-5 | League Day-7 Gate | Hide leaderboard until Day 7, show preview instead | `src/pages/Leaderboard.tsx`, feature gate system |

### P1 -- Build in Weeks 2-5 (Core Loop Strengthening)

| Item | Mechanic | What To Do | Key Files |
|------|----------|-----------|-----------|
| P1-1 | Heart Regeneration | Add passive 1-heart-per-4-hours regeneration | `src/hooks/useEconomia.ts` |
| P1-2 | Heart Gating | Block mini-games at 0 hearts, offer practice/purchase options | `src/components/minijuegos/MiniGameModal.tsx` |
| P1-3 | XP Boost Fix | Make purchased XP Doble actually multiply XP in `awardXP` | `src/hooks/useProgresion.ts`, `src/hooks/useEconomia.ts` |
| P1-4 | League Cohorts | Implement 30-person activity-based cohort assignment | `supabase/functions/update-leaderboard/`, new table |
| P1-5 | Promotion/Demotion | Weekly tier changes with visual zones on leaderboard | `src/components/gamificacion/LeaderboardWidget.tsx` |
| P1-6 | Learning Path | Redesign Explorar as winding path with node progression | `src/pages/Explorar.tsx`, new: `src/hooks/useLearningPath.ts` |
| P1-7 | Daily Chest | Reward for completing all 3 daily missions with variable loot | New: `src/components/gamificacion/DailyChest.tsx` |
| P1-8 | Endowed Progress | Pre-fill 10-20% on new missions | `supabase/functions/assign-daily-missions/` |
| P1-9 | Streak Wager | Bet coins on maintaining streak for 7 days | `src/hooks/useEconomia.ts`, Tienda items |
| P1-10 | Streak Milestones | Celebration + shareable card at 7, 30, 100 days | New: `src/components/gamificacion/StreakMilestone.tsx` |
| P1-11 | Free Weekly Freeze | 1 free streak freeze per week, extras cost coins | `src/hooks/useProgresion.ts` |
| P1-12 | Streak Bonus XP | +1 XP per streak day (capped at +10) on all actions | `src/hooks/useProgresion.ts` |
| P1-13 | Social Proof | "N farmers completed their patrol today" on MiCampoHoy | `src/pages/MiCampoHoy.tsx`, `src/lib/narrativeEngine.ts` |

### P2 -- Build in Weeks 6-10 (Depth and Polish)

| Item | Mechanic | What To Do | Key Files |
|------|----------|-----------|-----------|
| P2-1 | XP Floating Animation | "+15 XP" flies to HUD counter on every XP gain | New: global `XPPopup` component |
| P2-2 | Combo Multiplier | Consecutive correct answers in mini-games multiply XP | All mini-game components |
| P2-3 | Double XP Events | Weekend/seasonal limited-time XP multiplier | Server flag + `awardXP` check |
| P2-4 | Friend System | Add/follow friends, friend leaderboard, nudge | New tables + hooks + UI |
| P2-5 | Shareable Cards | Generated visual cards for streaks, achievements, monthly reports | New: share card utility |
| P2-6 | Cooperative Challenges | Regional collective goals with shared rewards | New: `desafios_cooperativos` table + UI |
| P2-7 | Tienda Item Rotation | Featured weekly items + seasonal exclusives | `src/pages/Tienda.tsx`, scheduled function |
| P2-8 | Economy Rebalancing | Tune earning/spending rates based on real user data | Config files |
| P2-9 | Monthly Challenge | Long-running cumulative progress challenge | `src/pages/MisionesHub.tsx` |
| P2-10 | Adaptive Difficulty | Level-gated mission pools | `supabase/functions/assign-daily-missions/` |
| P2-11 | Streak Society | Streak-specific cohort leaderboard | New query/view |
| P2-12 | Streak Repair | Pay coins to restore recently broken streak | New: streak repair modal |
| P2-13 | Level Expansion | Add levels 6-15 or prestige system beyond Maestro | `src/lib/xpConfig.ts` |
| P2-14 | Practice-for-Hearts | Complete easy mini-game to restore hearts | `src/components/minijuegos/MiniGameModal.tsx` |
| P2-15 | Re-engagement Email | "Tu campo te necesita" email after 7+ days inactive | New: email service integration |
| P2-16 | Retention Analytics | Track D1/D7/D30 cohorts, session data, feature usage | New: analytics service or Supabase logging |

---

## APPENDIX: Critical Bugs Found During Analysis

These are items where the Tienda sells functionality that does not actually work in the backend. They are trust-breaking bugs.

| Bug | Description | Fix Location | Severity |
|-----|------------|-------------|----------|
| **Escudo does not protect streaks** | `useProgresion.updateStreak()` resets streak on missed day without checking `economia.escudo_activo`. The Tienda sells "Escudo 24h" for 40 coins but it only prevents heart loss, not streak loss. | `src/hooks/useProgresion.ts` line 93 | CRITICAL |
| **XP Doble does not multiply XP** | `useProgresion.awardXP()` does not check for active XP boost. The Tienda sells "XP Doble (1h)" for 60 coins but it has no effect on XP calculations. | `src/hooks/useProgresion.ts` line 51 | CRITICAL |
| **Hearts not wired to mini-games** | `spendCorazones` is never called during mini-game incorrect answers. Hearts decrease only if manually triggered. | `src/components/minijuegos/Juego*.tsx` files | HIGH |
| **Hearts never regenerate** | No time-based regeneration. Once hearts are lost, they only return via Tienda purchase or Ruleta prize. | `src/hooks/useEconomia.ts` | HIGH |

---

*This analysis is based on direct examination of the SmartGrow codebase, Duolingo's publicly documented mechanics (SEC filings, engineering blog, published A/B test results, and product teardowns), and the SmartGrow Master Plan. All file paths reference the current repository structure.*
