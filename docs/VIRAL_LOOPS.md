# SmartGrow Viral Loops — 5 Shareable Moments That Drive Organic Growth

> Agent: Y1 — Viral Loop Designer
> Date: 2026-03-31
> Dependencies: `MASTER_PLAN.md` (retention stack, league tiers, narrative), `EXPERT_WORDLE.md` (trivia grid format, sharing flow)
> Target platform: WhatsApp (dominant in rural Mexico), secondary: Instagram Stories

---

## Table of Contents

1. [Moment 1: Trivia Result Grid](#moment-1-trivia-result-grid)
2. [Moment 2: Achievement Unlock](#moment-2-achievement-unlock)
3. [Moment 3: Streak Milestone](#moment-3-streak-milestone)
4. [Moment 4: Monthly Harvest Report](#moment-4-monthly-harvest-report)
5. [Moment 5: League Promotion](#moment-5-league-promotion)
6. [Share Nudge UX](#share-nudge-ux)
7. [Deep Link Strategy](#deep-link-strategy)
8. [Viral Loop Tracking](#viral-loop-tracking)
9. [Viral Coefficient Model](#viral-coefficient-model)

---

## Moment 1: Trivia Result Grid

### Trigger Condition

Fires immediately after the user completes the daily Trivia Agricola (all 5 questions answered or timed out). The results screen displays for a minimum of 3 seconds before any share prompt appears — the user must first process their own result before being asked to share it.

### Share Text Template (WhatsApp)

**Standard result:**

```
🌱 Trivia Agricola — Dia #247

🟩🟩🟨🟩🟩

4/5 correctas | ⏱️ 47s | 🔥 Racha: 12 dias

Cuanto sabes del campo? 👇
smartgrow.app/trivia
```

**Perfect score:**

```
🌱 Trivia Agricola — Dia #247

🟩🟩🟩🟩🟩 PERFECTO! ✨

5/5 correctas | ⏱️ 38s | 🔥 Racha: 12 dias

Ponte a prueba 👇
smartgrow.app/trivia
```

**Zero score (dignity-preserving):**

```
🌱 Trivia Agricola — Dia #247

🟨🟥🟨🟨🟥

1/5 correctas | 🔥 Racha: 12 dias

El campo siempre tiene algo nuevo que ensenar 🌾
smartgrow.app/trivia
```

### Visual Card Description

The results screen shows:
- **Header:** "Trivia Agricola — Dia #247" in the app's primary green (#58CC02) on dark background
- **Grid row:** 5 large colored squares (40px each) arranged horizontally, with a subtle pop-in animation staggered left to right (100ms delay per square)
- **Score line:** "4/5 correctas" in bold white, response time in muted gray, streak with flame emoji in orange
- **PlantaGuardiana reaction:** Small companion in corner — excited dance for 5/5, happy nod for 3-4/5, encouraging gesture for 0-2/5
- **Share button:** Large green pill button: "Compartir en WhatsApp" with WhatsApp icon. Secondary ghost button: "Copiar resultado"
- **Below share:** "Ver Estadisticas" link

### Call to Action (Recipient)

The link `smartgrow.app/trivia` is the CTA. The recipient sees the question "Cuanto sabes del campo?" — a direct challenge. This triggers competitive instinct without requiring agricultural knowledge to understand. The phrasing avoids "download the app" which feels like an ad.

### Viral Coefficient Estimate

- **Share rate:** 15-25% of completions (Wordle benchmarked ~20% share rate at peak)
- **Recipients per share:** 2.5 average (1 group chat + 1 direct message)
- **Tap-through rate:** 12-18% (curiosity from seeing a friend's grid)
- **Install conversion:** 30-40% of tap-throughs (low-friction PWA or app store)
- **K-factor estimate:** 0.15 - 0.25 per daily active trivia player
- **Perfect score shares** will have ~2x the share rate of standard results (bragging motivation)

### A/B Test Ideas

| Test | Variant A | Variant B | Metric |
|------|-----------|-----------|--------|
| CTA text | "Cuanto sabes del campo?" | "Te atreves a intentarlo?" | Tap-through rate |
| Grid emoji style | Standard squares (🟩🟨🟥) | Agricultural emojis (🌿🌾🥀) | Share rate |
| Streak visibility | Show streak in share text | Hide streak (less intimidating to new users) | Install conversion |
| Share timing | Immediate after results | After 3-second celebration delay | Share rate |
| Perfect score text | "PERFECTO!" | "Maestro del Campo!" | Share rate on 5/5 |

---

## Moment 2: Achievement Unlock

### Trigger Condition

Fires when the `check-achievements` edge function confirms a new achievement unlock. The AchievementToast appears with a 2-second animation, then transitions to a full-screen celebration modal with the share option. The share prompt appears ONLY for achievements of Rare tier or above (blue, purple, gold). Common and Uncommon achievements show the toast but do not prompt sharing — this prevents share fatigue on easy unlocks.

**Specific achievement examples that trigger sharing:**
- "Guardian Veterano" (Rare) — 30 consecutive days of activity
- "Detector de Plagas" (Rare) — Identified and resolved 10 pest alerts
- "Maestro del Riego" (Epic) — Maintained optimal irrigation for 60 days
- "Leyenda del Campo" (Legendary) — Reached Level 5 (Maestro)
- "Trivia Imparable" (Rare) — 20 consecutive perfect trivia scores

### Share Text Template (WhatsApp)

**Standard achievement:**

```
🏅 Desbloquee el logro "Guardian Veterano" en SmartGrow!

🌱 30 dias protegiendo mi campo sin fallar
⭐ Logro Raro — solo el 12% de guardianes lo tienen

Tu campo tambien necesita un guardian 👇
smartgrow.app/logros
```

**Legendary achievement:**

```
🏆 Logro LEGENDARIO desbloqueado!

✨ "Leyenda del Campo" ✨
Alcance el nivel maximo en SmartGrow

Solo el 1% de guardianes llegan aqui 🌾
smartgrow.app/logros
```

### Visual Card Description

- **Full-screen modal** with dark overlay and particle effects (gold particles for Legendary, purple for Epic, blue for Rare)
- **Badge image:** Large circular badge (120px) with the achievement icon, tier-colored border ring, and a shine animation
- **Achievement name** in bold, tier color
- **Description** in white: what the user did to earn it
- **Rarity line:** "Solo el X% de guardianes lo tienen" — percentage updates dynamically from the database
- **PlantaGuardiana:** Wearing a tiny matching medal, celebrating
- **Share button:** "Presumir logro" (show off achievement) — uses playful language, not corporate "Share"
- **Card format for Instagram Stories:** 1080x1920 vertical card with badge centered, dark gradient background (#1a1a2e to #16213e), SmartGrow watermark at bottom

### Call to Action (Recipient)

"Tu campo tambien necesita un guardian" — frames the recipient as someone whose field is unprotected. This creates a subtle emotional pull: agricultural identity + protection metaphor. Does not say "download" — implies a role to fill.

### Viral Coefficient Estimate

- **Share rate:** 30-40% for Rare, 50-60% for Epic, 70-80% for Legendary (rarity drives share motivation)
- **Average across all shareable achievements:** ~35%
- **Recipients per share:** 3.0 (group chats + individual brags to 1-2 people)
- **Tap-through rate:** 8-12% (lower than trivia because it is a one-time brag, not a daily challenge)
- **Install conversion:** 20-30%
- **K-factor estimate:** 0.08 - 0.12 per achievement unlock event
- **Volume consideration:** Each user unlocks ~2-3 shareable achievements per month, so contribution is steady but lower frequency than trivia

### A/B Test Ideas

| Test | Variant A | Variant B | Metric |
|------|-----------|-----------|--------|
| Rarity percentage | Show "solo el 12% lo tienen" | Hide rarity percentage | Share rate |
| Button text | "Presumir logro" | "Compartir" | Share rate |
| Prompt timing | Immediately on unlock | After user taps badge to inspect | Share rate |
| Card vs text | WhatsApp text-only | WhatsApp with generated image card | Tap-through rate |
| Rarity threshold | Share prompt at Rare+ | Share prompt at Uncommon+ | Share fatigue (measured by dismiss rate) |

---

## Moment 3: Streak Milestone

### Trigger Condition

Fires when the user's streak counter hits a milestone number upon completing their first daily action. Milestones: **7, 14, 30, 50, 100, 200, 365 days**. The celebration screen interrupts the normal flow — it is a full-screen takeover with animation, not a dismissible toast. The user MUST interact with the screen (tap to continue or share) before returning to the app.

**Why these numbers:**
- 7 days: Completes the Guardian Circle (onboarding). Critical retention inflection point.
- 14 days: Two full weeks. Habit is forming. Streak wager unlocks here.
- 30 days: One month. "You are a Regular." Serious commitment signal.
- 50 days: Uncommon dedication. Social bragging threshold.
- 100 days: Triple digits. Major psychological milestone.
- 200 days: Half a year of dedication. Rare territory.
- 365 days: Full year. Legendary. Tied to a complete agricultural cycle.

### Share Text Template (WhatsApp)

**7-day milestone:**

```
🔥 7 dias seguidos en SmartGrow!

🌱 Me uni al Circulo de Guardianes
📊 Patrullando mi campo todos los dias

Cuantos dias aguantas? 👇
smartgrow.app/racha
```

**30-day milestone:**

```
🔥🔥🔥 30 DIAS de racha en SmartGrow!

🛡️ Un mes completo protegiendo mi campo
🌿 Mi PlantaGuardiana esta mas fuerte que nunca

Aceptas el reto? 👇
smartgrow.app/racha
```

**100-day milestone:**

```
🔥 100 DIAS DE RACHA! 🔥

💯 Cien dias sin fallar. Mi campo nunca ha estado mejor.
🌱 PlantaGuardiana en plena florescencia
⭐ Solo el 5% de guardianes llegan aqui

smartgrow.app/racha
```

**365-day milestone:**

```
🔥🏆 365 DIAS — UN AÑO COMPLETO 🏆🔥

🌾 Un ciclo agricola entero como Guardian del Campo
🌱 Mi PlantaGuardiana alcanzo su forma final
👑 Logro Legendario: Guardian Eterno

smartgrow.app/racha
```

### Visual Card Description

**Celebration screen layers:**
1. **Background:** Dark with animated flames rising from bottom. Flame intensity scales with milestone (small flickers at 7, roaring flames at 365)
2. **Streak number:** Massive centered number (200px font) in gradient orange-to-gold, with a subtle pulse animation
3. **Ring of progress:** Circular progress ring around the number showing position toward next milestone
4. **PlantaGuardiana:** Center stage, growth state matches streak length. At 365, the plant is in full bloom with golden leaves
5. **Milestone title:** "Circulo de Guardianes" (7), "Guardian Regular" (30), "Guardian Centenario" (100), "Guardian Eterno" (365)
6. **Stats ribbon:** Days active, total XP earned, alerts resolved — all-time stats that justify the streak
7. **Two buttons:** "Compartir racha" (primary green) and "Continuar" (ghost)

**Instagram Stories format:** 1080x1920. The streak number dominates the center. Dark gradient background. Animated flame GIF overlay. SmartGrow brand bar at bottom. "Dia X como Guardian del Campo" text overlay.

### Call to Action (Recipient)

- 7 days: "Cuantos dias aguantas?" — direct challenge, competitive
- 30 days: "Aceptas el reto?" — escalated challenge
- 100 days: No explicit CTA — the number speaks for itself. The link is enough.
- 365 days: No CTA needed — this is pure social proof

The progression from challenge-CTA to no-CTA mirrors the user's confidence. Early milestones need external validation; later milestones are self-evident.

### Viral Coefficient Estimate

- **Share rate by milestone:** 7d: 20%, 14d: 15%, 30d: 35%, 50d: 40%, 100d: 55%, 200d: 60%, 365d: 75%
- **Weighted average across all milestones:** ~28% (most users hit 7 and 14 but fewer hit 100+)
- **Recipients per share:** 4.0 (milestone brags go to more people — group chats, family, agricultural co-ops)
- **Tap-through rate:** 10-15%
- **Install conversion:** 25-35%
- **K-factor estimate:** 0.10 - 0.18 per milestone event
- **Volume:** Each active user hits ~4-5 milestones in first year, weighted toward early milestones

### A/B Test Ideas

| Test | Variant A | Variant B | Metric |
|------|-----------|-----------|--------|
| Full-screen vs toast | Full-screen celebration takeover | Large toast with share button | Share rate |
| CTA framing | Challenge ("Cuantos dias aguantas?") | Invitation ("Unete a los guardianes") | Tap-through rate |
| Flame animation | Animated flames | Static celebration card | Time on celebration screen |
| Stats inclusion | Show all-time stats in share | Show only streak number | Share rate (less text = more shares?) |
| Intermediate milestones | Only 7, 30, 100, 365 | Add 14, 50, 200 | Share fatigue vs engagement |

---

## Moment 4: Monthly Harvest Report

### Trigger Condition

Generated on the 1st of each month at 9:00 AM local time via an edge function (`generate-monthly-report`). Uses `useGenerarMemoriaAI` (currently orphaned — wire it in) to produce an AI-generated narrative summary. Push notification: "Tu Resumen de [Mes] esta listo. Mira lo que lograste este mes." The report lives in the PerfilHub (Guardian's Journal) and can be accessed any time. The share prompt appears when the user first views the report.

**Data included:**
- Days active out of total days in month
- Total missions completed
- Alerts resolved (with breakdown by type)
- Current level and XP progress
- Streak status
- Mini-games played and average trivia score
- PlantaGuardiana growth stage change
- NDVI trend for their fields (if available)
- Top achievement unlocked that month
- Estimated resource savings ("Ahorraste aproximadamente X litros de agua")

### Share Text Template (WhatsApp)

**Standard monthly report:**

```
📊 Mi Resumen SmartGrow — Marzo 2026

🌱 28 dias activo
⚔️ 45 misiones completadas
🚨 12 alertas resueltas
📈 Nivel 4 — Guardian Avanzado
🔥 Racha actual: 34 dias
💧 ~3,200 litros de agua ahorrados

Mi campo esta en buenas manos 🌾
smartgrow.app/resumen
```

**Outstanding month (top 10% of activity):**

```
📊 Mi Resumen SmartGrow — Marzo 2026 ⭐

🌱 31/31 dias — MES PERFECTO!
⚔️ 62 misiones completadas
🚨 18 alertas resueltas
📈 Subi a Nivel 5 — Maestro!
🔥 Racha: 67 dias y contando
💧 ~5,100 litros de agua ahorrados
🏆 Liga: Ascendi a Cosecha

El campo recompensa a quien lo cuida 🌾
smartgrow.app/resumen
```

**Minimal activity month (encouraging, not shaming):**

```
📊 Mi Resumen SmartGrow — Marzo 2026

🌱 8 dias activo
⚔️ 12 misiones completadas
🌿 PlantaGuardiana sigue esperandote

Abril es un nuevo comienzo 🌱
smartgrow.app/resumen
```

### Visual Card Description

**Spotify Wrapped-style presentation:**
- **Multi-screen swipeable story** (5 screens, swipe right to advance):
  1. **Title card:** "Tu Resumen de Marzo" with the month's dominant crop illustration in the background. User's avatar and PlantaGuardiana centered.
  2. **Activity card:** Large "28 dias activo" with a calendar heatmap showing active days in green, missed in gray. "Eso es el 90% del mes!"
  3. **Impact card:** Alerts resolved with icon breakdown (water droplet, bug, sun). "Tu campo estuvo protegido X% del tiempo." Estimated water savings in a large number.
  4. **Growth card:** Level progress bar, XP earned this month, league position. PlantaGuardiana side-by-side comparison (start of month vs end of month).
  5. **Share card:** All key stats compiled into a single shareable card (1080x1920 for Instagram, 1200x630 for WhatsApp link preview). "Compartir mi resumen" button.

- **Color theme:** Dark background (#1a1a2e), stats in white and green (#58CC02), accents in gold for exceptional stats
- **Typography:** Large bold numbers (stat-first design), small descriptive labels
- **Animation:** Numbers count up from 0 when each card appears (Spotify Wrapped style)

### Call to Action (Recipient)

"Mi campo esta en buenas manos" — does not ask the recipient to do anything. It is a statement of pride. The implicit CTA is: "My farm is doing well because of this tool. Yours could too." The link `smartgrow.app/resumen` leads to a preview page showing what a monthly report looks like, with a CTA to sign up and generate your own.

### Viral Coefficient Estimate

- **Share rate:** 20-30% (Spotify Wrapped achieves ~60% but has massive brand momentum; SmartGrow's niche audience will be lower but more targeted)
- **Recipients per share:** 5.0 (monthly summaries go to more groups — family WhatsApp, agricultural cooperatives, social media)
- **Tap-through rate:** 8-12% (summary format is visually engaging but less competitive than a challenge)
- **Install conversion:** 15-25% (lower urgency — no daily challenge to compete in)
- **K-factor estimate:** 0.12 - 0.20 per monthly report generation
- **Volume:** 1x per month per active user. Low frequency but high-quality shares.

### A/B Test Ideas

| Test | Variant A | Variant B | Metric |
|------|-----------|-----------|--------|
| Report format | Multi-screen swipeable story | Single scrollable page | Completion rate, share rate |
| Water savings | Show estimated water savings | Hide water savings (if data uncertain) | Share rate, credibility |
| Comparative framing | "Eso es el 90% del mes" | "Mejor que el 72% de guardianes" | Share rate |
| Share format | Text-only WhatsApp message | Generated image card | Tap-through rate |
| Delivery timing | 1st of month at 9 AM | 1st of month at 7 PM (evening reflection) | Open rate |
| Low-activity framing | Encouraging ("Abril es un nuevo comienzo") | Skip report for <5 active days | Re-engagement rate |

---

## Moment 5: League Promotion

### Trigger Condition

Fires at the weekly league reset (Sunday 23:59 local time) when the user finishes in the **top 10 of their cohort of 30**, earning a promotion to the next league tier. The celebration screen appears the next time the user opens the app after the reset. Demotion (bottom 5) does NOT trigger a share moment — only promotions.

**League tiers (from Master Plan):**
Semilla → Brote → Tallo → Hoja → Flor → Fruto → Cosecha → Experto → Maestro → Leyenda

### Share Text Template (WhatsApp)

**Standard promotion:**

```
🏆 Subi a Liga Cosecha en SmartGrow!

📊 #7 de 30 guardianes esta semana
⚔️ 1,240 XP en 7 dias
🌱 Racha: 41 dias

Cuantas ligas puedes subir? 👇
smartgrow.app/liga
```

**Promotion to top 3 tiers (Experto, Maestro, Leyenda):**

```
🏆✨ Liga MAESTRO desbloqueada!

👑 Top 3 entre 30 guardianes
⚡ 2,180 XP esta semana
🌱 Racha: 89 dias

Solo los mejores guardianes llegan aqui 🌾
smartgrow.app/liga
```

**First-ever promotion (from Semilla to Brote):**

```
🏆 Mi primera promocion en SmartGrow!

🌱 Subi de Liga Semilla a Liga Brote
📊 #8 de 30 en mi primera semana

Unete a las ligas 👇
smartgrow.app/liga
```

### Visual Card Description

- **Full-screen promotion celebration:**
  1. Old league badge (left, smaller, fading) → arrow → New league badge (right, larger, glowing)
  2. New league badge pulses with tier-colored glow (green for lower tiers, gold for Experto+, diamond sparkle for Leyenda)
  3. Rank display: "#7 de 30" with a mini-leaderboard showing the user highlighted among nearby ranks
  4. XP bar showing the week's total with daily breakdown sparkline
  5. PlantaGuardiana wearing league-specific accessory (each tier has a unique cosmetic)
  6. Confetti animation matching the league color palette

- **Demotion prevention screen** (shown when user is at risk, not at share time): "Estas en zona de descenso. 2 dias para subir." This drives engagement without creating a negative share moment.

### Call to Action (Recipient)

- Early tiers: "Cuantas ligas puedes subir?" — framed as a challenge with implied easy entry
- Top tiers: "Solo los mejores guardianes llegan aqui" — exclusivity signal, aspirational
- First promotion: "Unete a las ligas" — simple invitation, lowest barrier

### Viral Coefficient Estimate

- **Share rate:** 25-35% (promotions are inherently brag-worthy; Duolingo league promotions have ~20% share rate)
- **Recipients per share:** 3.0 (targeted brags to competitive friends)
- **Tap-through rate:** 10-15% (competitive framing drives curiosity)
- **Install conversion:** 25-35% (league system implies ongoing competition — strong pull)
- **K-factor estimate:** 0.10 - 0.15 per promotion event
- **Volume:** ~33% of active users promote each week (top 10 of 30), so this is a reliable weekly viral pulse

### A/B Test Ideas

| Test | Variant A | Variant B | Metric |
|------|-----------|-----------|--------|
| Rank visibility | Show exact rank "#7 de 30" | Show only "Top 10" | Share rate (exact rank may feel less impressive) |
| League badge style | Shield/crest design | Crop-themed badge (wheat, flower, fruit) | Tap-through rate |
| XP display | Show raw XP number | Show "Top X%" of all players | Share rate |
| Demotion prevention | Show demotion risk mid-week | Only show at week's end | Weekly engagement increase |
| Celebration intensity | Full-screen takeover | Banner at top of app | Share rate |

---

## Share Nudge UX

### The Three Rules of Share Prompts

1. **Never interrupt a flow.** Share prompts appear only at natural pause points: after results, after celebrations, after viewing a report. Never mid-mission, mid-trivia, or mid-game.
2. **Never repeat.** If the user dismisses a share prompt for a specific event, that prompt never reappears for that event. A new milestone creates a new prompt, but the same one is never shown twice.
3. **Scale with rarity.** The rarer the event, the more prominent the share prompt. Common events get a subtle share icon. Rare events get a full-screen celebration with share button. Legendary events make the share button the primary action.

### Share Prompt Tiers

| Event Frequency | Prompt Style | Example |
|----------------|-------------|---------|
| **Daily** (trivia, missions) | Inline share button below results. No animation. No modal. | Small green "Compartir" text button under trivia grid |
| **Weekly** (league promotion) | Celebration modal with share as primary button. 1-second animation. | Full-screen with confetti, "Compartir" is the largest button |
| **Monthly** (harvest report) | Multi-screen story ending with share card. Share is the natural conclusion. | Last slide is the shareable card with "Enviar a WhatsApp" |
| **Rare** (achievement unlock, 100-day streak) | Full-screen celebration. Share button is the dominant CTA. PlantaGuardiana celebrates. | Gold particles, massive badge, "Presumir logro" button |
| **Legendary** (365-day streak, Leyenda league) | Unique animated sequence. Share is integrated into the celebration, not a separate step. | Special animation plays, transitions into share card as the final frame |

### The "Gentle Nudge" Pattern

For daily events (trivia), the share button follows this escalation across the user's first 14 days:

- **Days 1-3:** No share button shown. Let the user discover the feature organically. Focus on core loop.
- **Days 4-7:** Small "Compartir" text link appears below trivia results. No tooltip, no animation.
- **Day 7 (first share prompt):** After the first 5/5 perfect trivia score OR after completing the 7-day streak, a one-time tooltip appears: "Comparte tu resultado y reta a tus amigos." This is the only time the app explains sharing.
- **Day 8+:** Share button is always visible but never animated, never modal, never blocking. Its position is consistent. Users who share learn where it is; users who do not share are never pestered.

### Anti-Annoyance Safeguards

- **Maximum 1 share prompt per session.** If the user unlocks an achievement AND completes trivia in the same session, only the higher-rarity event shows a celebration with share. The other gets a toast with a small share icon.
- **Cool-down period.** After the user shares anything, no share prompts appear for the next 2 hours. The app respects that sharing is an emotional expenditure.
- **Dismiss memory.** Dismissing a share prompt 3 times in a row across different events triggers a permanent reduction: all future share prompts downgrade one tier (celebrations become toasts, toasts become inline icons). The user can re-enable full prompts in settings.
- **No dark patterns.** The "X" close button on share celebrations is always visible, always the same size, always in the top-right corner. Never hidden, never delayed, never requires scrolling.

### PlantaGuardiana as Share Advocate

Instead of generic prompts, PlantaGuardiana can contextualize sharing:
- After a perfect trivia: PlantaGuardiana holds up the result grid with sparkly eyes. Tapping the plant triggers the share sheet. Not tapping it closes the celebration.
- After a streak milestone: PlantaGuardiana holds a tiny flame icon and looks at the user expectantly.
- This makes sharing feel like a character interaction, not a system prompt. It is opt-in, character-driven, and emotionally warmer than a modal dialog.

---

## Deep Link Strategy

### Link Structure

All share links follow the pattern: `smartgrow.app/{moment-type}`

| Moment | Link | Destination |
|--------|------|-------------|
| Trivia result | `smartgrow.app/trivia` | Today's trivia landing page |
| Achievement | `smartgrow.app/logros` | Achievement gallery preview |
| Streak milestone | `smartgrow.app/racha` | Streak challenge page |
| Monthly report | `smartgrow.app/resumen` | Sample report preview |
| League promotion | `smartgrow.app/liga` | League system overview |

### Recipient Experience Flow

```
Recipient taps link in WhatsApp
        |
        v
[LANDING PAGE — No auth required]
  Branded page matching the share moment:
  - Trivia: "Tu amigo acerto 4/5 hoy. Tu turno."
    Shows today's trivia preview (question count, categories)
    [JUGAR TRIVIA] button
  - Achievement: "Tu amigo desbloqueo Guardian Veterano."
    Shows the badge with description and rarity
    [VER TODOS LOS LOGROS] button
  - Streak: "Tu amigo lleva 30 dias sin fallar."
    Shows a streak challenge: "Cuantos dias puedes lograr?"
    [EMPEZAR MI RACHA] button
  - Report: "Asi se ve un mes como Guardian del Campo."
    Shows a sample monthly report with blurred personal data
    [GENERAR MI RESUMEN] button
  - League: "Tu amigo esta en Liga Cosecha."
    Shows league tier ladder with the friend's position highlighted
    [UNIRME A LAS LIGAS] button
        |
        v
[CTA BUTTON TAPPED]
  ┌─── Existing user? ──── Open app directly to relevant section
  │
  └─── New user? ──── App store / PWA install prompt
                        After install: deep link preserved
                        First screen shows the context:
                        "Tu amigo [Name] te invito.
                         Completa el tutorial y unete a su liga."
```

### Technical Implementation

- **Deferred deep links:** Use a deep linking service (Branch.io or Firebase Dynamic Links) to preserve link context through app install. The referral source and moment type are stored.
- **Attribution:** Each share link includes an encoded `ref` parameter: `smartgrow.app/trivia?ref=u_abc123_trivia_247`. This maps to: user ID (hashed), moment type, and day/event number. The referrer gets credit when the recipient installs AND completes Day 1.
- **Fallback:** If deep linking fails, the landing page is a fully functional web page (not just a redirect). It works standalone as a marketing page with clear value proposition.
- **WhatsApp link preview:** Each landing page includes Open Graph meta tags:
  - `og:title`: "Trivia Agricola — Cuanto sabes del campo?"
  - `og:description`: "5 preguntas diarias sobre agricultura. Gratis."
  - `og:image`: Branded card image (1200x630) matching the moment type
  - This ensures the link renders a rich preview in WhatsApp, not just a bare URL.

### Referral Reward

When a referred user completes Day 7 (enters the Guardian Circle):
- **Referrer receives:** 50 coins + "Reclutador" badge (first referral) or +10 coins per subsequent referral
- **New user receives:** 1 free streak freeze + "Bienvenido al equipo" message from PlantaGuardiana
- **Both placed in same league cohort** if possible (within matchmaking constraints) — this creates a social bond that reinforces retention for both users

---

## Viral Loop Tracking

### Core Metrics

| Metric | Definition | Target | Measurement |
|--------|-----------|--------|-------------|
| **Share Rate** | % of shareable events where user taps share | 20% overall | `shares / shareable_events` per moment type |
| **Viral Reach** | Average recipients per share | 3.0 | Estimated from WhatsApp group sizes; measured via unique link clicks |
| **Tap-Through Rate (TTR)** | % of link recipients who tap the link | 12% | `link_clicks / estimated_recipients` |
| **Install Conversion** | % of link tappers who install the app | 25% | `installs_from_referral / link_clicks` |
| **Activation Rate** | % of referred installs who complete Day 1 | 60% | `day1_completions / referral_installs` |
| **D7 Conversion** | % of referred installs who reach Day 7 | 25% | `day7_completions / referral_installs` |
| **Viral Coefficient (K)** | Average new users generated per existing user per cycle | 0.15-0.30 | `(shares * reach * TTR * install_rate) / active_users` |
| **Viral Cycle Time** | Average time from share → referred user's first share | 10-14 days | Median time between referral install and first share event |

### Event Tracking Schema

Every share-related event logs to the `eventos_virales` analytics table:

```sql
CREATE TABLE eventos_virales (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  evento_tipo TEXT NOT NULL,         -- 'share_initiated', 'share_completed', 'link_clicked', 'referral_installed', 'referral_activated'
  momento_tipo TEXT NOT NULL,        -- 'trivia', 'logro', 'racha', 'resumen', 'liga'
  momento_detalle JSONB,            -- { day_number: 247, score: "4/5", achievement_id: "..." }
  plataforma_destino TEXT,          -- 'whatsapp', 'instagram', 'clipboard', 'other'
  referral_code TEXT,               -- Unique per share event
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE referral_atribucion (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  referrer_id UUID REFERENCES auth.users(id),
  referred_id UUID REFERENCES auth.users(id),
  referral_code TEXT NOT NULL,
  momento_origen TEXT NOT NULL,      -- Which moment type drove the referral
  installed_at TIMESTAMPTZ,
  activated_at TIMESTAMPTZ,         -- Day 1 completion
  retained_at TIMESTAMPTZ,          -- Day 7 completion
  reward_paid BOOLEAN DEFAULT false
);
```

### Dashboard Metrics (Internal)

Build an internal dashboard (admin-only) tracking:

1. **Funnel by moment type:** For each of the 5 shareable moments, visualize the funnel: Events → Shares → Link Clicks → Installs → D1 → D7
2. **K-factor trend:** Weekly K-factor plotted over time. Target: sustained K > 0.15
3. **Top referrers:** Power users driving the most installs. Consider a "Guardian Reclutador" leaderboard.
4. **Platform split:** WhatsApp vs Instagram vs clipboard vs other. Optimize for the dominant channel.
5. **Share rate heatmap:** Share rate by time of day and day of week. Identify when users are most likely to share.
6. **A/B test results:** Each test variant's impact on the funnel metrics above.

### Cohort Analysis

Track referred users separately from organic users:
- **D1, D7, D14, D30 retention** for referred vs organic cohorts
- **Hypothesis:** Referred users retain better because they have a social anchor (the referrer). If this is true, invest more in referral rewards. If not, focus on improving the landing page experience.
- **Segment by moment type:** Do trivia-referred users retain differently than league-referred users? This informs which moments to optimize first.

---

## Viral Coefficient Model

### Aggregate K-Factor Estimate

Combining all 5 moments with their estimated frequencies and conversion rates:

| Moment | Events/User/Month | Share Rate | Reach | TTR | Install Conv. | Monthly K Contribution |
|--------|-------------------|-----------|-------|-----|--------------|----------------------|
| Trivia Result | 25 (daily) | 18% | 2.5 | 15% | 32% | 0.054 |
| Achievement Unlock | 2.5 | 35% | 3.0 | 10% | 25% | 0.007 |
| Streak Milestone | 0.4 | 30% | 4.0 | 12% | 30% | 0.002 |
| Monthly Report | 1.0 | 25% | 5.0 | 10% | 20% | 0.003 |
| League Promotion | 2.0 | 30% | 3.0 | 12% | 30% | 0.006 |
| **TOTAL** | | | | | | **~0.072/month** |

**Interpretation:** Each active user generates ~0.07 new installs per month through organic sharing. With 1,000 DAU, this produces ~70 new installs/month from virality alone.

**To reach K > 0.15 (self-sustaining growth with other acquisition channels):**
- Increase trivia share rate from 18% to 30% (A/B test CTA text and celebration design)
- Increase WhatsApp tap-through rate from 15% to 20% (optimize OG preview cards)
- Add referral rewards to increase motivation for sharing

**To reach K > 1.0 (true viral growth):** Not realistic for a niche agricultural app. The target is K = 0.15-0.30, which significantly reduces customer acquisition cost when combined with paid/organic channels. Wordle achieved K > 1.0 because it was universal entertainment; SmartGrow targets a specific professional demographic.

### Growth Projection (Conservative)

Assuming 500 initial active users, K = 0.15, 14-day viral cycle time:

| Month | Active Users (Viral Only) | Cumulative New from Viral |
|-------|--------------------------|--------------------------|
| 1 | 500 | 75 |
| 2 | 575 | 161 |
| 3 | 661 | 260 |
| 6 | 1,006 | 506 |
| 12 | 2,027 | 1,527 |

This assumes no paid acquisition, no churn, and constant K — all unrealistic. The point is that even modest viral loops compound meaningfully over 12 months. Viral sharing is not the growth engine; it is the growth multiplier that makes every other acquisition channel more efficient.

---

## Implementation Priority

| Priority | Item | Effort | Impact |
|----------|------|--------|--------|
| P0 | Trivia share text + WhatsApp native share | Small (text generation + share API) | Highest frequency moment |
| P0 | Deep link landing pages (5 pages) | Medium (web pages + OG tags) | Required for all viral loops |
| P0 | `eventos_virales` tracking table + basic events | Small (DB + event logging) | Cannot optimize without data |
| P1 | Achievement celebration modal with share | Medium (UI + image generation) | High share rate per event |
| P1 | Streak milestone celebration screens | Medium (UI + animations) | Emotional peak moments |
| P1 | Referral attribution system | Medium (deferred deep links + DB) | Required to measure true K |
| P2 | Monthly Harvest Report (Wrapped-style) | Large (AI generation + multi-screen UI) | High reach per share, monthly |
| P2 | League promotion celebration with share | Medium (UI + league system dependency) | Weekly viral pulse |
| P2 | Instagram Stories card generation | Medium (server-side image generation) | Secondary channel |
| P3 | Internal viral dashboard | Medium (admin UI + queries) | Optimization enabler |
| P3 | Referral rewards system | Small (coin grants + badge) | Incentive layer |
| P3 | Share nudge escalation system | Small (conditional UI logic) | Anti-fatigue protection |
