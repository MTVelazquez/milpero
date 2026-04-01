# SmartGrow Guided Tutorial -- Complete UX Specification

> T2 -- Tutorial UX Designer
> Date: 2026-03-30
> Source: MASTER_PLAN.md Section 5 (7-Day Hook), Sections 2-3 (Narrative + Retention Stack)
> Target: Under 3 minutes registration, 7 days to full app unlock

---

## Table of Contents

1. [Design Principles](#1-design-principles)
2. [Registration Flow (Before Day 0)](#2-registration-flow)
3. [First Session -- Day 0](#3-first-session--day-0)
4. [Progressive Disclosure Schedule (Days 1-7)](#4-progressive-disclosure-schedule)
5. [Fallback Paths](#5-fallback-paths)
6. [Wireframes (Text-Based)](#6-wireframes)
7. [State Machine](#7-state-machine)
8. [Data Model](#8-data-model)
9. [Copy Bank (All Strings)](#9-copy-bank)
10. [Animation Specification](#10-animation-specification)

---

## 1. DESIGN PRINCIPLES

These five rules govern every tutorial decision:

| # | Principle | Rationale | Source |
|---|-----------|-----------|--------|
| 1 | **One action per screen** | Cognitive load kills onboarding completion. Every screen has exactly one CTA. | UX Psychology |
| 2 | **Success within 60 seconds** | The user must feel competent before they can feel curious. First XP reward fires before minute 1. | Duolingo Deep Dive |
| 3 | **Hide everything that is not today** | Progressive disclosure means features appear when the user has the context to use them. No leaderboard on Day 0. | Master Plan S5 |
| 4 | **Narrative over instructions** | Never say "Tap this button." Say "Your field needs you. What will you do, Guardian?" The tutorial IS the story. | Master Plan S2 |
| 5 | **Every step earns something** | No screen should end without XP, a coin, a plant reaction, or a streak tick. Zero dead-end screens. | Gamification Expert |

---

## 2. REGISTRATION FLOW

**Total target time: under 3 minutes (6 screens)**

The registration replaces the current 3-step `Onboarding.tsx` with a 6-step Guardian-themed flow. The existing profile save (Supabase `profiles` table) and parcel creation (`createParcela`) logic are preserved -- only the UI wrapper and sequencing change.

### Step 1: Welcome Screen

```
Trigger:    First app open after auth (onboarding_completado === false)
Duration:   10-15 seconds (auto-advance option after 5s)
Goal:       Emotional hook -- establish the Guardian identity
DB write:   None
```

**Screen content:**
- Full-screen dark gradient (#131F24 to #1B2B36)
- PlantaGuardiana seed SVG centered, small pulse animation
- Title text fades in after 1s: "Bienvenido, futuro Guardian del Campo"
- Subtitle fades in after 2s: "Tu campo te necesita. Vamos a prepararte."
- Single CTA button: "Comenzar" (primary green, 52px height, 3D press)
- Progress indicator: 1/6 dots at top

**Transition:** CTA tap triggers slide-left to Step 2 (200ms, custom ease).

---

### Step 2: Choose Avatar

```
Trigger:    Step 1 CTA
Duration:   15-30 seconds
Goal:       First personalization (IKEA effect begins)
DB write:   profiles.avatar_url OR profiles.avatar_preset
```

**Screen content:**
- Title: "Elige tu identidad de Guardian"
- 2x4 grid of preset avatar illustrations (farmer archetypes):
  - Hombre joven, Mujer joven, Hombre mayor, Mujer mayor
  - Sombrero, Gorra, Trenza, Panuelo
- Each avatar: 64px circle, 2px border, tap to select (border turns #58CC02)
- Bottom option: camera icon + "Tomar foto" (opens device camera)
- Selected state: checkmark overlay + scale(1.1) spring animation
- CTA: "Siguiente" (disabled until selection made)
- Progress: 2/6

**Transition:** Slide-left 200ms.

---

### Step 3: Parcel Count

```
Trigger:    Step 2 CTA
Duration:   5-10 seconds
Goal:       Set expectation for next step, segment user
DB write:   profiles.parcelas_estimadas (new field: 1 | '2-5' | '6+')
```

**Screen content:**
- Title: "Cuantas parcelas tienes?"
- Three large tap-cards stacked vertically:

```
  +---------------------------+
  |  🌱  Solo 1 parcela       |
  +---------------------------+
  |  🌿  2 a 5 parcelas       |
  +---------------------------+
  |  🌳  6 o mas parcelas     |
  +---------------------------+
```

- Each card: 80px height, #1B2B36 bg, 16px radius, tap highlight
- Selected card: green left border (4px #58CC02), slight scale-up
- CTA: "Siguiente"
- Progress: 3/6

**Logic:** If user selects "Solo 1", Step 4 shows a single parcel form. If "2 a 5" or "6+", Step 4 shows form + "Agregar otra" button (matching current `addedParcelas` pattern).

**Transition:** Slide-left 200ms.

---

### Step 4: Add First Parcel

```
Trigger:    Step 3 CTA
Duration:   60-90 seconds (the longest step)
Goal:       Real data entry -- the parcel is the user's territory
DB write:   parcelas table via createParcela (existing hook)
```

**Screen content:**
This step reuses the existing `OnboardingStep2` map-based parcel creation but wraps it in the Guardian narrative frame.

- Top bar: back arrow + "Tu primer terreno" + 4/6 progress
- Narrative prompt above form: "Todo Guardian necesita un territorio. Registra tu primera parcela."
- Form fields (sequential reveal, 300ms stagger):
  1. **Nombre** -- text input, placeholder "Ej: Parcela Norte"
  2. **Ubicacion** -- map picker (existing `MiniPolygonMap` component), full-width
  3. **Cultivo** -- horizontal scroll chips (existing `CULTIVOS` array), tap to select
  4. **Hectareas** -- numeric input with stepper (+/-), or auto-calculated from polygon
- Added parcela confirmation: card appears below with Leaf icon + name + crop + area
- If user selected "2-5" or "6+": "Agregar otra parcela" button appears
- CTA: "Siguiente" (enabled once at least 1 parcel saved)
- Progress: 4/6

**Transition:** Slide-left 200ms.

---

### Step 5: Name Your PlantaGuardiana

```
Trigger:    Step 4 CTA
Duration:   15-20 seconds
Goal:       Emotional bonding -- naming creates ownership (Endowment effect)
DB write:   profiles.planta_nombre (new field)
```

**Screen content:**
- PlantaGuardiana SVG (level=1, emotion='feliz', size='lg' = 120px) centered
- Seed-to-sprout animation plays on mount (1s, the plant emerges from soil)
- Title below plant: "Esta es tu PlantaGuardiana"
- Subtitle: "Crece contigo. Cuidala y ella te acompanara."
- Text input: placeholder "Ponle un nombre..." (auto-focus, max 20 chars)
- Suggested names as tappable pills below input:
  - "Broti" / "Verdita" / "Campita" / "Raicita" / "Flora"
- As user types or selects, name appears above the plant in a speech bubble
- CTA: "Siguiente" (enabled when name is 1+ char)
- Progress: 5/6

**Transition:** Slide-left 200ms.

---

### Step 6: Notification Preference

```
Trigger:    Step 5 CTA
Duration:   10-15 seconds
Goal:       Set the Morning Briefing anchor time + frequency
DB write:   profiles.notif_frequency ('mucho' | 'normal' | 'poco')
            profiles.briefing_hora (default '07:00')
```

**Screen content:**
- Title: "Tu PlantaGuardiana quiere avisarte cuando algo pase"
- Subtitle: "Cuantas veces al dia quieres que te escriba?"
- Three option cards (same style as Step 3):

```
  +------------------------------------------+
  |  🔔🔔🔔  Mucho                           |
  |  Cada alerta, mision y novedad            |
  +------------------------------------------+
  |  🔔🔔    Normal  (recomendado)            |
  |  Patrulla matutina + alertas urgentes     |
  +------------------------------------------+
  |  🔔      Poco                             |
  |  Solo alertas criticas                    |
  +------------------------------------------+
```

- "Normal" pre-selected with green border
- Below cards: time picker row: "Tu patrulla matutina:"
  - Default "7:00 AM", adjustable in 30-min increments (6:00-10:00)
- CTA: "Estoy listo!" (primary green, larger text, 3D press)
- Progress: 6/6

**Transition:** Full-screen fade to black (500ms), then Day 0 First Session begins.

---

### Registration Flow Timing Summary

| Step | Screen | Target Time | Cumulative |
|------|--------|-------------|------------|
| 1 | Welcome | 10s | 0:10 |
| 2 | Avatar | 20s | 0:30 |
| 3 | Parcel count | 8s | 0:38 |
| 4 | Add parcel | 75s | 1:53 |
| 5 | Name PlantaGuardiana | 15s | 2:08 |
| 6 | Notifications | 12s | 2:20 |
| **Total** | | | **~2:20** |

---

## 3. FIRST SESSION -- DAY 0

**Duration:** 2-3 minutes after registration.
**Goal:** First meaningful success. XP earned. Plant reacts. Streak starts.

Day 0 begins immediately after Step 6 of registration. The user does NOT land on the normal home screen yet. They enter a guided overlay sequence on top of `MiCampoHoy`.

### 3.1 Animated Intro: PlantaGuardiana Sprouts

```
Duration:   4 seconds (auto-advance, no tap required)
Overlay:    Full-screen dark scrim (rgba(0,0,0,0.85))
```

**Sequence:**
1. **0.0s** -- Black screen. Small seed SVG centered.
2. **0.5s** -- Seed cracks (SVG path animation, 500ms).
3. **1.0s** -- Tiny green sprout emerges upward (pathLength 0 to 1, 800ms).
4. **1.8s** -- Two small leaves unfold from stem (scale 0 to 1, spring-bouncy, staggered 200ms).
5. **2.5s** -- PlantaGuardiana face appears on pot (opacity fade, 300ms). Eyes blink once.
6. **3.0s** -- Speech bubble: "Hola! Soy [plantName]. Vamos a patrullar juntos!"
7. **3.5s** -- Scrim fades out, revealing `MiCampoHoy` behind. Plant stays in its normal position.

**Audio cue (optional):** Soft "pop" sound on sprout + gentle chime on speech bubble.

---

### 3.2 Guided Tour: 5 Coach Marks

After the intro animation, the home screen appears with a dark overlay. Five elements are spotlighted one at a time. Each coach mark uses a circular cutout in the scrim to highlight the target element.

**Coach mark anatomy:**
```
  +--------------------------------------+
  |  Dark scrim (rgba(0,0,0,0.7))       |
  |                                      |
  |       +-----------+                  |
  |       | Spotlight |  <-- circular    |
  |       |  (clear)  |      cutout,     |
  |       +-----------+      16px pad    |
  |                                      |
  |  +--------------------------------+  |
  |  | Tooltip card                   |  |
  |  | "This is your..."             |  |
  |  | [Siguiente ->]                |  |
  |  +--------------------------------+  |
  +--------------------------------------+
```

**The 5 coach marks (sequential, tap to advance):**

| # | Target Element | Tooltip Text | Position |
|---|----------------|--------------|----------|
| 1 | **PlantaGuardiana** (center of home) | "Esta es [plantName], tu companera. Su salud refleja como cuidas tu campo." | Below target |
| 2 | **GameHUD** (top bar: hearts + XP + streak) | "Aqui ves tu energia, experiencia y racha. Cada dia que patrullas, tu racha crece." | Below target |
| 3 | **Weather card** (first stat card) | "El clima de tus parcelas en tiempo real. Tu primera mision esta aqui." | Above target |
| 4 | **Alert indicator** (bell icon or alert badge) | "Cuando tu campo necesite atencion, las alertas apareceran aqui." | Below target |
| 5 | **Bottom Nav** (tab bar) | "Navega entre tu campo, misiones y tu perfil. Por ahora, enfocate en tu campo." | Above target |

**Interaction:** Each coach mark has "Siguiente" (steps 1-4) or "Entendido!" (step 5). Tapping anywhere outside the tooltip also advances. Total time: ~30-45 seconds.

**Animation:** Each spotlight transitions with a 300ms morph (old cutout dissolves, new cutout appears with spring-snappy easing). Tooltip cards slide in from bottom (200ms).

---

### 3.3 First Mission Auto-Assigned

Immediately after the 5th coach mark dismisses:

```
Event:      Mission "Revisa el clima de tu parcela" auto-assigned
Trigger:    sg:mission-assigned event
Visual:     MissionCard slides up from bottom as a toast-style banner
Duration:   Stays until completed
```

**Mission card appearance:**
```
  +------------------------------------------+
  |  ☀️  PRIMERA MISION                       |
  |  "Revisa el clima de tu parcela"          |
  |  [████████░░░░░░░░░░░░]  0/1             |
  |                                           |
  |  Toca la tarjeta del clima  ->            |
  +------------------------------------------+
```

- The weather card on `MiCampoHoy` has a subtle pulse animation (green glow, 2s infinite) guiding the user
- When user taps the weather card, the weather detail expands
- Reading the weather detail counts as mission completion

---

### 3.4 First XP Celebration

```
Trigger:    Weather card tapped + viewed for 2+ seconds
Events:     sg:xp (+15 XP), sg:mission-complete, streak day 1 registered
```

**Celebration sequence (1.5 seconds total):**

1. **0.0s** -- XP popup floats up from the weather card: "+15 XP" in #58CC02, bold, scale-up from 0 to 1 with spring-bouncy. Fades out after 1.5s at y-20.
2. **0.2s** -- GameHUD XP bar fills with progress-shine animation (2.5s).
3. **0.4s** -- PlantaGuardiana emotion transitions to 'emocionada'. Speech bubble: "Mi primera patrulla!"
4. **0.6s** -- Mission card in the banner updates: progress bar fills to 1/1, checkmark appears.
5. **0.8s** -- Confetti burst (8-12 particles, celebration duration 1000ms).

**If this XP crosses a level threshold (unlikely on first action but handled):**
- `LevelUpCelebration` modal fires (existing component)
- Full-screen overlay with level badge, confetti, PlantaGuardiana celebrating

---

### 3.5 Level Up Visual (First Session)

Even if the user does not technically level up (15 XP is not enough for Level 2), we show a custom "First Patrol Complete" card:

```
  +------------------------------------------+
  |         🌱 PRIMERA PATRULLA COMPLETA      |
  |                                           |
  |  [PlantaGuardiana SVG, celebrando]        |
  |                                           |
  |  +15 XP ganados                           |
  |  Racha: Dia 1 / 7                         |
  |  ▓▓▓▓░░░░░░░░░░░░░░░░  1/7              |
  |                                           |
  |  "Manana te espera tu primera             |
  |   patrulla matutina"                      |
  |                                           |
  |  [Explorar mi campo]                      |
  +------------------------------------------+
```

- Card appears as a centered modal with scrim behind
- Progress bar shows 1/7 toward "Guardian del Campo" badge (endowed progress -- they already have 1!)
- CTA "Explorar mi campo" dismisses the modal and leaves the user on `MiCampoHoy`
- After dismissal, the home screen is now in its normal state (no more guided overlays)
- Bottom nav is visible but only "Campo" (home) tab is fully active. Other tabs show a lock icon with tooltip "Disponible manana" on tap.

---

### 3.6 Day 0 End State

After the First Session, the following is set in the database:

| Field | Value |
|-------|-------|
| `onboarding_completado` | `true` |
| `tutorial_day` | `0` |
| `tutorial_completed_steps` | `['registro', 'intro', 'tour', 'primera_mision']` |
| `racha_dias` | `1` |
| `xp_total` | `15` (or more if they explored further) |
| `ultima_actividad` | now |
| `briefing_hora` | User's chosen time |
| `notif_frequency` | User's chosen frequency |

---

## 4. PROGRESSIVE DISCLOSURE SCHEDULE

Each day unlocks new features. Locked features are hidden entirely (not grayed out) to avoid clutter. The unlock is tracked via `tutorial_day` in the user's progression record.

### Day 0: Home + Weather + First Mission

```
UNLOCKED:
  - MiCampoHoy (home screen)
  - Weather card
  - PlantaGuardiana display + speech
  - GameHUD (hearts, XP, streak)
  - First mission system (auto-assigned only)

LOCKED (hidden):
  - Alerts page
  - MisionesHub
  - Explorar / Academy
  - PerfilHub
  - Leaderboard
  - Tienda
  - Logros
  - Mini-games
  - Settings (except notification time)

BOTTOM NAV TABS:
  - Campo  [active]
  - Explorar  [hidden]
  - Misiones  [hidden]
  - Perfil  [shows avatar only, tap shows "Proximamente"]
```

---

### Day 1: Alerts + First Mini-Game

```
Trigger:    Morning push notification at chosen time:
            "Buenos dias, Guardian. Tu reporte de campo esta listo."

UNLOCK EVENT:
  User opens app on Day 1. PlantaGuardiana speech:
  "Algo nuevo hoy! Tengo noticias de tu campo."

NEW CONTENT:
  1. Morning Briefing card appears at top of MiCampoHoy:
     - Weather summary (1 line)
     - Field health indicator (green/yellow/red)
     - One recommended action: "Revisa las alertas de humedad"
     - Tap to dismiss = mission progress

  2. Alerts section revealed:
     - Alert bell icon now visible in header
     - If real alerts exist, show them
     - If no real alerts, simulate one:
       "Humedad baja detectada en [parcelName]. Toca para investigar."

  3. First mini-game unlock:
     - When user opens simulated alert, a prompt appears:
       "Quieres aprender a manejar el riego? Juega un reto rapido."
     - Launches JuegoRiego (existing component) OR Plaga o Amigo
     - 45-60 seconds gameplay
     - Completion: +75 XP, coins earned
     - PlantaGuardiana reacts: 'emocionada'

DAILY MISSIONS (auto-assigned):
  1. Easy: "Revisa tu patrulla matutina" (tap briefing) -- +20 XP
  2. Medium: "Responde a una alerta" (tap alert) -- +30 XP

COACH MARK (1 only):
  Spotlight on alert bell: "Las alertas te avisan cuando tu campo
  necesita atencion. Responde rapido para ganar mas XP."

STREAK: Day 2 / 7
PlantaGuardiana: visibly taller stem (level stays at 1 but growth stage subtle shift)
```

---

### Day 2: Mission Hub + Second Mini-Game

```
Trigger:    Morning push notification:
            "[plantName] dice: 'Hoy descubrimos algo nuevo!'"

UNLOCK EVENT:
  MisionesHub tab appears in bottom nav (slides in with spring animation).
  PlantaGuardiana speech: "Mira! Ya puedes ver todas tus misiones."

NEW CONTENT:
  1. MisionesHub page accessible:
     - Shows daily missions panel
     - Mission cards with progress bars
     - "Completa las 3 misiones diarias para un cofre bonus"

  2. Second mini-game type unlocked:
     - If Day 1 was JuegoRiego, today unlocks JuegoPlaga (or vice versa)
     - Mission: "Completa el mini-juego de hoy" -- +60 XP
     - Mini-game triggered from an alert or from MisionesHub

DAILY MISSIONS:
  1. Easy: "Revisa tu patrulla matutina" -- +20 XP
  2. Medium: "Completa una alerta" -- +30 XP
  3. Stretch: "Juega un mini-juego" -- +60 XP
  (First time user sees all 3 daily missions)

COACH MARK:
  Spotlight on Misiones tab: "Aqui encuentras tus misiones diarias.
  Completa las tres para ganar un cofre de recompensas."

STREAK: Day 3 / 7
  "Llevas 3 dias. Tu PlantaGuardiana abre su primera hoja manana!"
```

---

### Day 3: PlantaGuardiana Emotions + Streak Explanation

```
Trigger:    Morning push notification:
            "Tu [plantName] tiene algo especial que mostrarte hoy."

UNLOCK EVENT:
  PlantaGuardiana displays its first leaf opening animation (500ms spring).
  Small celebration: confetti particles (6 particles, 800ms).

NEW CONTENT:
  1. PlantaGuardiana emotion system revealed:
     - After the leaf animation, a tooltip explains:
       "Tu [plantName] siente lo que tu campo siente.
        Feliz cuando patrullas. Preocupada cuando hay alertas sin resolver.
        Triste si la olvidas."
     - Show all 7 emotion states as small icons in a horizontal scroll
     - Current emotion highlighted

  2. Streak mechanic explicitly explained:
     - Modal or bottom sheet:
       "Tu racha es tu compromiso con tu campo.
        Cada dia que abres la app y completas una accion, tu racha crece.
        A los 7 dias, algo especial pasa."
     - Visual: flame icon with Day 4/7 progress
     - Preview of streak freeze: "Pronto podras proteger tu racha."

  3. Variable Discovery (first instance):
     - During routine check, one card says:
       "Descubrimiento: Tu parcela [name] tiene un patron interesante.
        La seccion noroeste muestra vegetacion mas densa que el resto."
     - This is the first "Field Discovery" -- educational + surprising
     - +25 XP bonus for discovery

DAILY MISSIONS:
  1. Easy: "Patrulla matutina" -- +20 XP
  2. Medium: "Revisa el estado de [plantName]" -- +25 XP
  3. Stretch: "Completa un mini-juego" -- +60 XP

STREAK: Day 4 / 7
  "Estas a la mitad del camino hacia el Circulo de Guardianes."
```

---

### Day 4: Leaderboard Preview (Social Proof)

```
Trigger:    Morning push notification:
            "3 granjeros cerca de ti tambien patrullaron ayer. Tu turno, Guardian."

UNLOCK EVENT:
  After completing daily missions, a social proof card appears:
  "No estas solo. [N] guardianes en tu region tambien cuidan sus campos."

NEW CONTENT:
  1. Leaderboard preview (not yet full access):
     - A teaser card on MiCampoHoy:
       "En 3 dias te uniras a una liga de guardianes como tu."
     - Shows silhouetted avatars: "Guardian #1: ???  Guardian #2: ???  Tu: ???"
     - Creates anticipation (Zeigarnik effect)

  2. Second mini-game type available in MisionesHub:
     - Both JuegoRiego and JuegoPlaga now accessible
     - New mission type: "Juega 2 mini-juegos diferentes" -- +50 XP

  3. Hearts system soft intro:
     - GameHUD hearts now pulse once on first view
     - Tooltip: "Tus Corazones de Guardian. Los usaras pronto para proteger tu aprendizaje."

DAILY MISSIONS:
  1. Easy: "Patrulla matutina" -- +20 XP
  2. Medium: "Responde a una alerta" -- +30 XP
  3. Stretch: "Juega 2 mini-juegos" -- +50 XP

STREAK: Day 5 / 7
PlantaGuardiana speech: "Cada dia estamos mas fuertes!"
```

---

### Day 5: Tienda + Coins Explanation

```
Trigger:    Morning push notification:
            "[plantName] encontro algo brillante en tu campo. Ven a ver!"

UNLOCK EVENT:
  Tienda accessible from a new icon in the header (shopping bag).
  First coin reward: +50 coins bonus "por llegar al Dia 5."

NEW CONTENT:
  1. Tienda (Shop) page accessible:
     - Coach mark on shop icon:
       "La Tienda del Guardian. Usa tus monedas para personalizar
        a [plantName] y comprar herramientas utiles."
     - Categories shown: Accesorios, Escudos de Racha, Potenciadores
     - User can browse but buying is optional

  2. Coin economy explained:
     - Bottom sheet or modal:
       "Monedas del Guardian:
        - Las ganas completando misiones y mini-juegos
        - Compra accesorios para [plantName]
        - Compra Escudos de Racha para proteger tu racha
        - Nunca necesitas gastar dinero real"
     - Show current coin balance with animated counter

  3. Hearts system fully introduced:
     - "Ahora tienes 5 Corazones de Guardian.
        Protegen tu aprendizaje. Si fallas en un reto, pierdes uno.
        Se regeneran con el tiempo."
     - First knowledge challenge with stakes (hearts at risk)
     - Hearts visible in GameHUD, pulsing

  4. Streak freeze revealed:
     - Award 1 free Streak Shield:
       "Si algun dia no puedes patrullar, usa un Escudo de Racha
        para proteger tu racha. Te regalamos uno."
     - Shield appears in inventory with shine animation

DAILY MISSIONS:
  1. Easy: "Patrulla matutina" -- +20 XP
  2. Medium: "Visita la Tienda por primera vez" -- +15 XP
  3. Stretch: "Completa un reto con corazones en juego" -- +75 XP

STREAK: Day 6 / 7
  "Manana es el dia. Casi llegas al Circulo de Guardianes."
```

---

### Day 6: Weekend Challenge + Investment Deepening

```
Trigger:    Morning push notification:
            "Guardian, manana es el gran dia. Hoy preparamos todo."

UNLOCK EVENT:
  First Weekend Challenge appears (or Weekly Challenge if not weekend).
  Customization prompt triggers.

NEW CONTENT:
  1. Weekend / Weekly Challenge:
     - Special mission card with distinct visual (gold border, larger):
       "Desafio Semanal: Responde a todas las alertas en menos de 2 horas esta semana."
     - Or collaborative: "Tu region debe identificar 500 plagas entre todos."
     - Progress bar: endowed at 1/7 (they already started by being active)

  2. Investment deepening prompts:
     - "Ponle nombre a tu parcela favorita" (if they used a generic name)
     - "Elige un accesorio para [plantName]" (free first accessory from Tienda)
     - These micro-investments increase switching cost (IKEA effect)

  3. Accumulated value summary:
     - Card shows:
       "En 5 dias has logrado:
        - [N] alertas resueltas
        - [N] misiones completadas
        - [N] XP ganados
        - [plantName] crecio de semilla a brote"
     - PlantaGuardiana shown at current growth stage vs Day 0 seed (side-by-side)

  4. Tomorrow preview:
     - Teaser card at bottom of home screen:
       "Manana, todo cambia. Tu ceremonia del Circulo de Guardianes te espera."
     - Card has a shimmer/glow animation (subtle gold shine on border)

DAILY MISSIONS:
  1. Easy: "Patrulla matutina" -- +20 XP
  2. Medium: "Personaliza a [plantName]" -- +25 XP
  3. Stretch: "Avanza en el desafio semanal" -- +50 XP

STREAK: Day 7 tomorrow.
  "Tu ceremonia del Circulo de Guardianes te espera manana."
PlantaGuardiana speech: "Manana es nuestro dia!"
```

---

### Day 7: Full App Unlock -- "Guardian del Campo"

```
Trigger:    Morning push notification (special):
            "Guardian: hoy te unes al Circulo. [plantName] te espera."

UNLOCK EVENT:
  ALL remaining features unlocked. This is the graduation ceremony.
```

**The Day 7 Sequence (5 phases):**

#### Phase 1: Special Morning Briefing (auto-opens)

```
  +------------------------------------------+
  |  ✦  PATRULLA ESPECIAL  ✦                 |
  |                                           |
  |  "Guardian, hoy es el dia.                |
  |   Has patrullado tu campo por 7 dias      |
  |   consecutivos. Eso te convierte en       |
  |   parte del Circulo."                     |
  |                                           |
  |  [PlantaGuardiana, celebrando, lg]        |
  |                                           |
  |  [Continuar a la ceremonia ->]            |
  +------------------------------------------+
```

#### Phase 2: Celebration Animation (3 seconds, auto-play)

1. **0.0s** -- Screen dims. PlantaGuardiana scales from normal to 2x center screen.
2. **0.5s** -- Plant blooms for the first time: flower buds open (spring-bouncy, 500ms stagger per flower).
3. **1.0s** -- Confetti explosion: 40+ particles, gold + green + orange, celebration duration 1000ms.
4. **1.5s** -- Badge reveal: "Guardian del Campo - 7 Dias" badge slides up from bottom with gold glow.
5. **2.0s** -- XP burst: "+100 XP" flies up in large display text.
6. **2.5s** -- Text fades in: "Eres parte del Circulo de Guardianes."

#### Phase 3: League Placement

```
  +------------------------------------------+
  |  LIGA DE GUARDIANES                       |
  |  Liga Semilla -- Semana 1                 |
  |                                           |
  |  Has sido asignado a un grupo de 30       |
  |  guardianes con campos como el tuyo.      |
  |                                           |
  |  🥇  Guardian_123      340 XP             |
  |  🥈  CampoVerde        280 XP             |
  |  🥉  AguacateRey       250 XP             |
  |  ...                                      |
  |  15. Tu  [avatar]      [your XP]          |
  |  ...                                      |
  |                                           |
  |  Los 10 mejores suben de liga.            |
  |  Los ultimos 5 bajan.                     |
  |                                           |
  |  [Ver mi liga completa ->]                |
  +------------------------------------------+
```

- User is placed in Liga Semilla (tier 1 of 10)
- 30 farmers matched by activity level and region
- Leaderboard page now fully accessible

#### Phase 4: Achievement Gallery + Badge

```
  +------------------------------------------+
  |  🏅  LOGRO DESBLOQUEADO                   |
  |                                           |
  |  [Badge SVG: shield with "7" and flame]   |
  |                                           |
  |  "Guardian de 7 Dias"                     |
  |  "Patrullaste tu campo 7 dias seguidos.   |
  |   93% de los guardianes que llegan aqui   |
  |   continuan toda la temporada."           |
  |                                           |
  |  Rareza: ★★ Poco comun (verde)            |
  |                                           |
  |  [Compartir]  [Ver todos mis logros ->]   |
  +------------------------------------------+
```

- AchievementToast fires (existing component)
- Logros page now accessible
- Shareable card generated (Wordle-style grid):
  ```
  SmartGrow Guardian -- Dia 7
  🟩🟩🟩🟩🟩🟩🟩
  7 dias, [N] misiones, [N] XP
  ```

#### Phase 5: Full App Reveal

```
  +------------------------------------------+
  |  TODO DESBLOQUEADO                        |
  |                                           |
  |  Ahora tienes acceso completo:            |
  |                                           |
  |  🏆  Liga de Guardianes                   |
  |       Compite con otros guardianes        |
  |                                           |
  |  🎓  Academia (Explorar)                  |
  |       Aprende con rutas de conocimiento   |
  |                                           |
  |  🛒  Tienda completa                      |
  |       Accesorios, escudos y mas           |
  |                                           |
  |  📊  Perfil del Guardian                  |
  |       Tu historia completa                |
  |                                           |
  |  [Ir a mi campo ->]                       |
  +------------------------------------------+
```

**Bottom nav after Day 7:**
```
  [ Campo ]  [ Explorar ]  [ Misiones ]  [ Perfil ]
     ✓           NEW           ✓            NEW
```

- Explorar tab appears for the first time (with "NUEVO" badge, 3-day auto-dismiss)
- Perfil tab now shows full PerfilHub (not just avatar)
- All features accessible from this point forward

---

### Post-Day 7: Transition to Habit

Days 8-14 maintain the daily structure but introduce:

| Day | New Element |
|-----|-------------|
| 8 | League competition begins (check rankings prompt) |
| 9 | First full weekly challenge (spans 7 days) |
| 10 | Third mini-game type unlocks (JuegoDiagnostico) |
| 11 | RuletaDiaria (daily spin wheel) introduced |
| 12 | Variable Discovery frequency increases to 1-in-4 |
| 13 | Weekend Mystery Briefing teaser |
| 14 | "2-Week Guardian" badge + Day 14 streak wager offered |

After Day 14, the tutorial system is fully retired. All progressive disclosure gates are removed. The user is in the standard game loop described in Master Plan Sections 3-4.

---

## 5. FALLBACK PATHS

### 5.1 User Skips Tutorial

```
Trigger:    User taps "Saltar" link (small, bottom of screen, available on Steps 2-6
            of registration and during Day 0 coach marks)

Behavior:
  - Registration Steps 2-6: Skip to end, set defaults:
    - Avatar: random preset
    - Parcel count: skip (can add later from home)
    - PlantaGuardiana name: "Plantita" (default)
    - Notifications: "normal" at 7:00 AM
  - Day 0 coach marks: Dismiss all, go straight to home
  - tutorial_day still tracks -- progressive disclosure still applies
  - Minimal coach marks appear on first interaction with each feature:
    - First time tapping weather: 1 tooltip
    - First time visiting Misiones: 1 tooltip
    - First time opening an alert: 1 tooltip
  - These one-shot tooltips stored in: tutorial_seen_tooltips[] array

State:
  onboarding_completado = true
  tutorial_skipped = true
  tutorial_day = 0 (still increments daily)
```

### 5.2 User Doesn't Return Day 1

```
Timeline:
  +0h (missed briefing time):
    - Push notification: "Buenos dias, Guardian. Tu reporte de campo esta listo."

  +4h:
    - Push notification: "[plantName] te esta esperando. Solo toma 1 minuto."
    - Notification icon: PlantaGuardiana with 'preocupada' face

  +8h:
    - Push notification: "Tu campo tuvo cambios hoy. Quieres verlos?"
    - Notification includes one real or simulated data point

  +24h (missed full day):
    - Push notification: "[plantName] se ve un poco triste. No has patrullado hoy."
    - Notification icon: PlantaGuardiana with 'triste' face
    - Streak does NOT break yet (Day 1 grace period)
    - tutorial_day stays at 0 until they return

  +48h (Day 2 missed):
    - Push notification: "Guardian, tu racha esta en peligro.
      Abre la app para protegerla."
    - Loss-framed: streak warning

  +72h (Day 3 missed):
    - Push notification: "[plantName] pregunta si todo esta bien...
      Estaremos aqui cuando vuelvas."
    - This is the LAST notification for 7 days (avoid notification fatigue)
    - After 7 days of silence: one final "win-back" notification:
      "Han pasado cosas en tu campo. Resumen listo cuando quieras verlo."

When user returns:
  - If within 24h: no special treatment, continue Day 1 flow
  - If 24-72h: show catch-up screen (see 5.3)
  - If 72h+: show extended catch-up (see 5.3)

Notification frequency respects user preference:
  - "mucho": all notifications above
  - "normal": +0h, +8h, +48h only
  - "poco": +0h, +48h only
```

### 5.3 User Returns After 3+ Days

```
Trigger:    User opens app AND (now - ultima_actividad) >= 72 hours

Screen:     "Resumen de lo que paso" (catch-up modal)
```

**Catch-up screen wireframe:**

```
  +------------------------------------------+
  |  MIENTRAS NO ESTABAS...                   |
  |                                           |
  |  [PlantaGuardiana, triste -> neutral]     |
  |  "[plantName] te extraño."                |
  |                                           |
  |  📊  Tu campo en [N] dias:                |
  |  - [N] alertas nuevas (2 urgentes)        |
  |  - Clima: [resumen de 1 linea]            |
  |  - Racha: perdida (era de [N] dias)       |
  |                                           |
  |  💡  Buenas noticias:                     |
  |  - Tu [plantName] esta lista para crecer  |
  |  - Tienes [N] misiones esperandote        |
  |  - La liga sigue abierta                  |
  |                                           |
  |  [Volver a patrullar ->]                  |
  +------------------------------------------+
```

**Logic:**
- If streak was broken: show streak loss but frame positively -- "Tu nueva racha empieza hoy."
- If they had a streak freeze: auto-apply it -- "Tu Escudo de Racha te protegio!"
- Resume tutorial_day where they left off (do not skip days)
- If they were on Day 3, they resume Day 3 content even if calendar says Day 10
- PlantaGuardiana emotion: starts 'triste', transitions to 'neutral' as they read, then 'feliz' when they tap CTA

**Extended absence (7+ days):**
- Same catch-up screen but with additional:
  - "Tu [plantName] estuvo dormida esperandote." (dormida emotion)
  - Offer to reset tutorial if they feel lost: "Quieres un recorrido rapido?" (Y/N)
  - If yes: replay Day 0 coach marks (5 coach marks, compressed)

### 5.4 User Has No Parcels (Edge Case)

```
Trigger:    Registration Step 3 skipped, or parcels deleted

Behavior:
  - Day 0 shows a simulated demo parcel: "Parcela Demo"
  - All weather/alert data is simulated
  - Persistent prompt at top of home: "Agrega tu primera parcela para datos reales"
  - Tutorial continues normally with simulated data
  - On first real parcel creation: celebration + bonus XP (+50)
  - Demo parcel auto-hides when real parcel exists
```

### 5.5 User Has No Internet (Offline Edge Case)

```
Trigger:    App opens without connectivity

Behavior:
  - Registration: cannot proceed (requires Supabase write). Show:
    "Necesitas conexion a internet para registrarte.
     Intentaremos de nuevo en unos segundos."
    Auto-retry every 10s with visual indicator.

  - Day 1-7 (already registered):
    - Show cached data from last session
    - Tutorial steps that don't require server writes still function
    - Missions and XP queue locally, sync when connection returns
    - PlantaGuardiana works fully offline (emotion engine is client-side)
    - Banner at top: "Sin conexion. Tus datos se guardaran cuando vuelvas."
```

---

## 6. WIREFRAMES

### 6.1 Registration Step 1: Welcome

```
+=============================================+
|  status bar                          7:00   |
+---------------------------------------------+
|  ○ ○ ○ ○ ○ ○                        1 / 6  |
+---------------------------------------------+
|                                             |
|                                             |
|                                             |
|                   🌱                        |
|              (seed pulse)                   |
|                                             |
|                                             |
|       Bienvenido, futuro                    |
|       Guardian del Campo                    |
|                                             |
|    Tu campo te necesita.                    |
|    Vamos a prepararte.                      |
|                                             |
|                                             |
|                                             |
|   +-------------------------------------+  |
|   |          C O M E N Z A R            |  |
|   |          (3D green btn)             |  |
|   +-------------------------------------+  |
|                                             |
+=============================================+

ANIMATIONS:
  - Seed: scale [1, 1.05, 1], 2s infinite
  - Title: opacity 0->1, y 10->0, delay 1.0s, 500ms
  - Subtitle: opacity 0->1, y 10->0, delay 2.0s, 500ms
  - Button: opacity 0->1, delay 2.5s, 300ms
  - BG: gradient #131F24 top -> #1B2B36 bottom
```

### 6.2 Registration Step 2: Avatar

```
+=============================================+
|  status bar                          7:00   |
+---------------------------------------------+
|  ● ○ ○ ○ ○ ○                        2 / 6  |
+---------------------------------------------+
|   <- Atras                                  |
|                                             |
|   Elige tu identidad de Guardian            |
|                                             |
|   +--------+  +--------+  +--------+       |
|   | Avatar |  | Avatar |  | Avatar |       |
|   |   1    |  |   2    |  |   3    |       |
|   | 64x64  |  | 64x64  |  | 64x64  |      |
|   +--------+  +--------+  +--------+       |
|                                             |
|   +--------+  +--------+  +--------+       |
|   | Avatar |  | Avatar |  | Avatar |       |
|   |   4    |  |  [✓5]  |  |   6    |       |
|   | 64x64  |  | 64x64  |  | 64x64  |      |
|   +--------+  +--------+  +--------+       |
|                                             |
|   +--------+  +--------+                    |
|   | Avatar |  |  📷    |                    |
|   |   7    |  | Foto   |                    |
|   +--------+  +--------+                    |
|                                             |
|   +-------------------------------------+  |
|   |          S I G U I E N T E          |  |
|   +-------------------------------------+  |
|                                             |
|           Saltar  (text link)               |
+=============================================+

ANIMATIONS:
  - Avatars: staggered entry, 50ms each, scale 0->1 spring
  - Selected: border 2px #58CC02, scale(1.1), 200ms spring
  - Checkmark: fade + scale from center, 200ms
```

### 6.3 Registration Step 5: Name PlantaGuardiana

```
+=============================================+
|  status bar                          7:00   |
+---------------------------------------------+
|  ● ● ● ● ○ ○                        5 / 6  |
+---------------------------------------------+
|   <- Atras                                  |
|                                             |
|                                             |
|              +-----------+                  |
|              |  💬"Broti"|                  |
|              +-----------+                  |
|                  ↓                          |
|          +---------------+                  |
|          |               |                  |
|          | PlantaGuard.  |                  |
|          |  (120x120)    |                  |
|          |  level=1      |                  |
|          |  feliz        |                  |
|          |               |                  |
|          +---------------+                  |
|                                             |
|    Esta es tu PlantaGuardiana               |
|    Crece contigo. Cuidala y ella            |
|    te acompanara.                           |
|                                             |
|   +-------------------------------------+  |
|   |  Ponle un nombre...           |     |  |
|   +-------------------------------------+  |
|                                             |
|   [Broti] [Verdita] [Campita] [Raicita]    |
|                                             |
|   +-------------------------------------+  |
|   |          S I G U I E N T E          |  |
|   +-------------------------------------+  |
|                                             |
|           Saltar  (text link)               |
+=============================================+

ANIMATIONS:
  - Plant: seed-to-sprout on mount (1s)
    0.0s: seed only visible
    0.3s: crack appears
    0.5s: stem grows (pathLength 0->1)
    0.8s: leaves unfold (scale 0->1, spring)
    1.0s: face appears (opacity 0->1)
  - Speech bubble: appears when input changes, 200ms fade
  - Suggested names: tappable pills, tap fills input
```

### 6.4 Day 0: Coach Mark (example -- mark #1)

```
+=============================================+
|  status bar                          7:00   |
+---------------------------------------------+
|  ♥♥♥♥♥  Nv.1  [====----] 15XP  🔥1       |
+- - - - - - - - - - - - - - - - - - - - - - +
|▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
|▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
|▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
|▓▓▓▓▓▓▓▓▓ +---------------+ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
|▓▓▓▓▓▓▓▓▓ |               | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
|▓▓▓▓▓▓▓▓▓ | PlantaGuard.  | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
|▓▓▓▓▓▓▓▓▓ |  (SPOTLIGHT)  | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
|▓▓▓▓▓▓▓▓▓ |               | ▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
|▓▓▓▓▓▓▓▓▓ +---------------+ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
|▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ ↓ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
|▓▓▓▓ +----------------------------------+ ▓▓|
|▓▓▓▓ | Esta es [plantName], tu          | ▓▓|
|▓▓▓▓ | companera. Su salud refleja      | ▓▓|
|▓▓▓▓ | como cuidas tu campo.            | ▓▓|
|▓▓▓▓ |                                  | ▓▓|
|▓▓▓▓ |  1/5        [Siguiente ->]       | ▓▓|
|▓▓▓▓ +----------------------------------+ ▓▓|
|▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓|
+=============================================+

▓ = dark scrim rgba(0,0,0,0.7)
SPOTLIGHT = circular cutout, 16px padding around target

ANIMATIONS:
  - Scrim: opacity 0->0.7, 300ms
  - Spotlight: clip-path circle, morph between marks, 300ms spring
  - Tooltip: slide-up from bottom, 200ms, spring-snappy
  - Counter "1/5": static, updates on advance
```

### 6.5 Day 0: First Mission Completion

```
+=============================================+
|  status bar                          7:00   |
+---------------------------------------------+
|  ♥♥♥♥♥  Nv.1  [======--] 30XP  🔥1       |
+---------------------------------------------+
|                                             |
|  Buenos dias, Guardian                      |
|  +---------------------------------------+ |
|  | ☀️ Clima: 24°C, soleado              | |
|  | 💧 Humedad: 65%                      | |
|  | 🌱 Campo: Saludable                  | |
|  +---------------------------------------+ |
|                                             |
|     +15 XP                                  |
|       ↑ (floating, fading)                  |
|                                             |
|   [PlantaGuardiana, emocionada]             |
|   💬 "Mi primera patrulla!"                |
|                                             |
|  +---------------------------------------+ |
|  | ✅ PRIMERA MISION                     | |
|  | "Revisa el clima de tu parcela"       | |
|  | [████████████████████] 1/1  ✓         | |
|  +---------------------------------------+ |
|                                             |
|  🎊 (confetti particles)                   |
|                                             |
+---------------------------------------------+
| [ Campo* ] [  ...  ] [  ...  ] [  ...  ]   |
+=============================================+

ANIMATIONS (sequenced):
  0.0s: XP popup -- scale 0->1 spring, y float -20px, fade out 1.5s
  0.2s: HUD XP bar fills with shine sweep
  0.4s: PlantaGuardiana -> emocionada, speech bubble
  0.6s: Mission card progress bar fills, checkmark bounces in
  0.8s: 8-12 confetti particles burst from center
  All complete by 2.0s
```

### 6.6 Day 7: Celebration Screen

```
+=============================================+
|  status bar                          7:00   |
+---------------------------------------------+
|                                             |
|     ✦  CIRCULO DE GUARDIANES  ✦            |
|                                             |
|  🎊🎊🎊🎊🎊🎊🎊🎊🎊🎊🎊🎊🎊🎊🎊         |
|                                             |
|          +---------------+                  |
|          |               |                  |
|          | PlantaGuard.  |                  |
|          |  BLOOMING     |                  |
|          |  celebrando   |                  |
|          |  2x scale     |                  |
|          |               |                  |
|          +---------------+                  |
|                                             |
|    +-----------------------------------+    |
|    |  🛡️  GUARDIAN DEL CAMPO           |    |
|    |      7 Dias Consecutivos          |    |
|    |                                   |    |
|    |  ★★ Poco comun                    |    |
|    |  +100 XP                          |    |
|    +-----------------------------------+    |
|                                             |
|    "Eres parte del Circulo de               |
|     Guardianes. 93% de los que              |
|     llegan aqui siguen toda                 |
|     la temporada."                          |
|                                             |
|   +-------------------------------------+  |
|   |  [Compartir]   [Continuar ->]       |  |
|   +-------------------------------------+  |
|                                             |
+=============================================+

ANIMATIONS (sequenced):
  0.0s: Screen dims, plant scales to 2x center
  0.5s: Flower buds open (spring-bouncy, stagger 200ms each)
  1.0s: 40+ confetti particles, gold+green+orange
  1.5s: Badge slides up from bottom with gold glow
  2.0s: "+100 XP" flies up, display font size
  2.5s: Quote text fades in
  3.0s: Buttons appear
```

### 6.7 Catch-Up Screen (Returning After 3+ Days)

```
+=============================================+
|  status bar                          7:00   |
+---------------------------------------------+
|                                             |
|   MIENTRAS NO ESTABAS...                    |
|                                             |
|          +---------------+                  |
|          | PlantaGuard.  |                  |
|          |  triste ->    |                  |
|          |  neutral      |                  |
|          +---------------+                  |
|   💬 "[plantName] te extraño"               |
|                                             |
|   +--------------------------------------+  |
|   | 📊  Tu campo en 4 dias:             |  |
|   |                                      |  |
|   |  • 3 alertas nuevas (1 urgente)      |  |
|   |  • Clima: lluvias el jueves          |  |
|   |  • Racha: perdida (era de 3 dias)    |  |
|   +--------------------------------------+  |
|                                             |
|   +--------------------------------------+  |
|   | 💡  Buenas noticias:                 |  |
|   |                                      |  |
|   |  • [plantName] lista para crecer     |  |
|   |  • 3 misiones esperandote            |  |
|   |  • Tu nueva racha empieza hoy        |  |
|   +--------------------------------------+  |
|                                             |
|   +-------------------------------------+  |
|   |     VOLVER A PATRULLAR  ->          |  |
|   +-------------------------------------+  |
|                                             |
+=============================================+

ANIMATIONS:
  - Plant: starts 'triste', transitions to 'neutral' at 1.5s
  - Cards: stagger slide-in from right, 200ms each, 100ms delay
  - CTA: appears last, 300ms delay after last card
  - On CTA tap: plant transitions to 'feliz', then navigate to home
```

---

## 7. STATE MACHINE

The tutorial system is a finite state machine. Each user has a single `tutorial_state` that determines what they see.

```
                    ┌──────────────────┐
                    │   AUTH_COMPLETE   │
                    │  (just signed up) │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
              ┌────>│   REGISTRATION   │
              │     │  (steps 1-6)     │
              │     └────────┬─────────┘
              │              │ step 6 complete
              │     skip     │     OR skip
              │              ▼
              │     ┌──────────────────┐
              │     │     DAY_0        │
              │     │  (intro + tour   │
              │     │   + 1st mission) │
              │     └────────┬─────────┘
              │              │ 1st mission complete
              │              ▼
              │     ┌──────────────────┐
              │     │     DAY_1        │──── no return ──── LAPSED_1
              │     │  (alerts +       │                        │
              │     │   mini-game)     │                   returns
              │     └────────┬─────────┘                        │
              │              │                                  │
              │              ▼                                  ▼
              │     ┌──────────────────┐               ┌──────────────┐
              │     │     DAY_2        │               │  CATCH_UP    │
              │     │  (mission hub)   │               │  (show       │
              │     └────────┬─────────┘               │   summary)   │
              │              │                         └──────┬───────┘
              │              ▼                                │
              │     ┌──────────────────┐               resumes at
              │     │     DAY_3        │               last day
              │     │  (emotions +     │
              │     │   streaks)       │
              │     └────────┬─────────┘
              │              │
              │              ▼
              │     ┌──────────────────┐
              │     │     DAY_4        │
              │     │  (leaderboard)   │
              │     └────────┬─────────┘
              │              │
              │              ▼
              │     ┌──────────────────┐
              │     │     DAY_5        │
              │     │  (tienda +       │
              │     │   coins)         │
              │     └────────┬─────────┘
              │              │
              │              ▼
              │     ┌──────────────────┐
              │     │     DAY_6        │
              │     │  (challenge +    │
              │     │   investment)    │
              │     └────────┬─────────┘
              │              │
              │              ▼
              │     ┌──────────────────┐
              │     │     DAY_7        │
              │     │  (graduation)    │
              │     └────────┬─────────┘
              │              │
              │              ▼
              │     ┌──────────────────┐
              │     │   GRADUATED      │
              │     │  (full app,      │
              │     │   no gates)      │
              │     └──────────────────┘
              │
              │
              └──── reset requested (from extended absence)
```

**State transitions:**
- `REGISTRATION` -> `DAY_0`: Step 6 complete OR skip pressed
- `DAY_N` -> `DAY_N+1`: Next calendar day AND user opens app AND previous day had at least 1 action logged
- `DAY_N` -> `LAPSED`: 72+ hours without app open
- `LAPSED` -> `CATCH_UP` -> `DAY_N`: User returns, sees catch-up, resumes
- `DAY_7` -> `GRADUATED`: Day 7 ceremony completed
- `GRADUATED` -> (no more tutorial states, standard game loop)

---

## 8. DATA MODEL

### New Fields on `profiles` Table

```sql
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS
  avatar_preset         TEXT DEFAULT NULL,
  parcelas_estimadas    TEXT DEFAULT NULL,         -- '1' | '2-5' | '6+'
  planta_nombre         TEXT DEFAULT 'Plantita',
  notif_frequency       TEXT DEFAULT 'normal',     -- 'mucho' | 'normal' | 'poco'
  briefing_hora         TEXT DEFAULT '07:00',
  tutorial_state        TEXT DEFAULT 'registration', -- state machine value
  tutorial_day          INTEGER DEFAULT 0,
  tutorial_skipped      BOOLEAN DEFAULT FALSE,
  tutorial_seen_tooltips TEXT[] DEFAULT '{}',
  tutorial_completed_steps TEXT[] DEFAULT '{}',
  tutorial_graduated_at TIMESTAMPTZ DEFAULT NULL;
```

### Feature Gate Table (Progressive Disclosure)

```sql
CREATE TABLE IF NOT EXISTS tutorial_feature_gates (
  feature_key    TEXT PRIMARY KEY,
  unlock_day     INTEGER NOT NULL,
  label_es       TEXT NOT NULL,
  description_es TEXT
);

INSERT INTO tutorial_feature_gates VALUES
  ('weather_card',     0,  'Clima',               'Tarjeta del clima en la pantalla principal'),
  ('planta_display',   0,  'PlantaGuardiana',     'Tu companera de campo'),
  ('game_hud',         0,  'HUD',                 'Barra de energia, XP y racha'),
  ('alerts',           1,  'Alertas',             'Notificaciones de tu campo'),
  ('first_minigame',   1,  'Mini-juego',          'Primer juego de aprendizaje'),
  ('morning_briefing', 1,  'Patrulla matutina',   'Tu reporte diario personalizado'),
  ('misiones_hub',     2,  'Hub de Misiones',     'Todas tus misiones diarias y semanales'),
  ('second_minigame',  2,  'Segundo mini-juego',  'Nuevo tipo de juego'),
  ('planta_emotions',  3,  'Emociones',           'Sistema de emociones de tu PlantaGuardiana'),
  ('streak_explain',   3,  'Rachas',              'Sistema de racha explicado'),
  ('leaderboard',      4,  'Liga',                'Tabla de clasificacion'),
  ('hearts_system',    5,  'Corazones',           'Sistema de corazones de guardian'),
  ('tienda',           5,  'Tienda',              'Tienda de accesorios y herramientas'),
  ('coins_explain',    5,  'Monedas',             'Economia de monedas'),
  ('streak_freeze',    5,  'Escudo de Racha',     'Proteccion de racha'),
  ('weekly_challenge',  6,  'Desafio Semanal',    'Retos que duran toda la semana'),
  ('explorar_academy', 7,  'Academia',            'Rutas de aprendizaje'),
  ('perfil_full',      7,  'Perfil completo',     'Tu historial de guardian'),
  ('logros_gallery',   7,  'Galeria de Logros',   'Todos tus logros'),
  ('league_full',      7,  'Liga completa',       'Liga con 30 guardianes');
```

### Hook: `useOnboardingProgress`

```typescript
// src/hooks/useOnboardingProgress.ts
//
// Returns:
//   tutorialState: TutorialState
//   tutorialDay: number
//   isFeatureUnlocked: (featureKey: string) => boolean
//   advanceDay: () => void
//   markTooltipSeen: (tooltipId: string) => void
//   hasSeenTooltip: (tooltipId: string) => boolean
//   completeTutorialStep: (stepId: string) => void
//   graduateTutorial: () => void
//   skipRegistration: () => void
//
// State is persisted to Supabase profiles table.
// Feature gate checks are instant (cached in memory from profiles row).
// Day advancement runs on app open if (lastActivity < today AND tutorialDay < 7).
```

---

## 9. COPY BANK

All user-facing strings for the tutorial, organized by screen. All text is in Spanish (Mexican).

### Registration

| Screen | Key | Text |
|--------|-----|------|
| Step 1 | title | "Bienvenido, futuro Guardian del Campo" |
| Step 1 | subtitle | "Tu campo te necesita. Vamos a prepararte." |
| Step 1 | cta | "Comenzar" |
| Step 2 | title | "Elige tu identidad de Guardian" |
| Step 2 | camera | "Tomar foto" |
| Step 2 | cta | "Siguiente" |
| Step 3 | title | "Cuantas parcelas tienes?" |
| Step 3 | opt_1 | "Solo 1 parcela" |
| Step 3 | opt_2 | "2 a 5 parcelas" |
| Step 3 | opt_3 | "6 o mas parcelas" |
| Step 4 | title | "Tu primer terreno" |
| Step 4 | narrative | "Todo Guardian necesita un territorio. Registra tu primera parcela." |
| Step 4 | add_another | "Agregar otra parcela" |
| Step 5 | title | "Esta es tu PlantaGuardiana" |
| Step 5 | subtitle | "Crece contigo. Cuidala y ella te acompanara." |
| Step 5 | placeholder | "Ponle un nombre..." |
| Step 5 | suggestions | "Broti", "Verdita", "Campita", "Raicita", "Flora" |
| Step 6 | title | "Tu PlantaGuardiana quiere avisarte cuando algo pase" |
| Step 6 | subtitle | "Cuantas veces al dia quieres que te escriba?" |
| Step 6 | opt_mucho | "Cada alerta, mision y novedad" |
| Step 6 | opt_normal | "Patrulla matutina + alertas urgentes" |
| Step 6 | opt_poco | "Solo alertas criticas" |
| Step 6 | time_label | "Tu patrulla matutina:" |
| Step 6 | cta | "Estoy listo!" |
| All | skip | "Saltar" |

### Day 0

| Screen | Key | Text |
|--------|-----|------|
| Intro | speech | "Hola! Soy {plantName}. Vamos a patrullar juntos!" |
| Coach 1 | text | "Esta es {plantName}, tu companera. Su salud refleja como cuidas tu campo." |
| Coach 2 | text | "Aqui ves tu energia, experiencia y racha. Cada dia que patrullas, tu racha crece." |
| Coach 3 | text | "El clima de tus parcelas en tiempo real. Tu primera mision esta aqui." |
| Coach 4 | text | "Cuando tu campo necesite atencion, las alertas apareceran aqui." |
| Coach 5 | text | "Navega entre tu campo, misiones y tu perfil. Por ahora, enfocate en tu campo." |
| Mission | title | "PRIMERA MISION" |
| Mission | desc | "Revisa el clima de tu parcela" |
| Mission | hint | "Toca la tarjeta del clima" |
| Complete | title | "PRIMERA PATRULLA COMPLETA" |
| Complete | xp | "+15 XP ganados" |
| Complete | streak | "Racha: Dia 1 / 7" |
| Complete | tomorrow | "Manana te espera tu primera patrulla matutina" |
| Complete | cta | "Explorar mi campo" |

### Push Notifications

| Day | Time | Text |
|-----|------|------|
| 1 | morning | "Buenos dias, Guardian. Tu reporte de campo esta listo." |
| 2 | morning | "{plantName} dice: 'Hoy descubrimos algo nuevo!'" |
| 3 | morning | "Tu {plantName} tiene algo especial que mostrarte hoy." |
| 4 | morning | "3 granjeros cerca de ti tambien patrullaron ayer. Tu turno, Guardian." |
| 5 | morning | "{plantName} encontro algo brillante en tu campo. Ven a ver!" |
| 6 | morning | "Guardian, manana es el gran dia. Hoy preparamos todo." |
| 7 | morning | "Guardian: hoy te unes al Circulo. {plantName} te espera." |

### Lapsed User Notifications

| Hours | Text |
|-------|------|
| +4h | "{plantName} te esta esperando. Solo toma 1 minuto." |
| +8h | "Tu campo tuvo cambios hoy. Quieres verlos?" |
| +24h | "{plantName} se ve un poco triste. No has patrullado hoy." |
| +48h | "Guardian, tu racha esta en peligro. Abre la app para protegerla." |
| +72h | "{plantName} pregunta si todo esta bien... Estaremos aqui cuando vuelvas." |
| +7d | "Han pasado cosas en tu campo. Resumen listo cuando quieras verlo." |

### Catch-Up Screen

| Key | Text |
|-----|------|
| title | "MIENTRAS NO ESTABAS..." |
| plant_speech | "{plantName} te extraño." |
| field_title | "Tu campo en {N} dias:" |
| streak_lost | "Racha: perdida (era de {N} dias)" |
| streak_saved | "Tu Escudo de Racha te protegio!" |
| new_streak | "Tu nueva racha empieza hoy." |
| good_news | "Buenas noticias:" |
| cta | "Volver a patrullar" |

### Day 7 Ceremony

| Key | Text |
|-----|------|
| title | "CIRCULO DE GUARDIANES" |
| badge_name | "Guardian del Campo" |
| badge_desc | "Patrullaste tu campo 7 dias seguidos." |
| stat_line | "93% de los guardianes que llegan aqui continuan toda la temporada." |
| league_title | "LIGA DE GUARDIANES" |
| league_desc | "Has sido asignado a un grupo de 30 guardianes con campos como el tuyo." |
| league_rules | "Los 10 mejores suben de liga. Los ultimos 5 bajan." |
| unlock_title | "TODO DESBLOQUEADO" |
| share_grid | "SmartGrow Guardian -- Dia 7\n{7 green squares}\n7 dias, {N} misiones, {N} XP" |

---

## 10. ANIMATION SPECIFICATION

All animations follow the Master Plan Design System tokens (Section 7).

### Duration Tiers

| Tier | Duration | Usage in Tutorial |
|------|----------|-------------------|
| fast | 200ms | Button press, tooltip show/hide, coach mark advance |
| normal | 500ms | Screen transitions, progress bar fills, plant growth, card reveals |
| celebration | 1000ms | Level up, Day 7 ceremony, confetti, badge reveal |

### Easing

| Name | Value | Usage |
|------|-------|-------|
| custom-smooth | cubic-bezier(0.16, 1, 0.3, 1) | All screen transitions, tooltip movement |
| spring-bouncy | stiffness: 300, damping: 15 | Celebrations, plant sprout, avatar selection, badge reveal |
| spring-snappy | stiffness: 400, damping: 25 | Coach mark spotlight morph, button feedback, card flip |

### Key Animation Sequences

| Animation | Trigger | Spec |
|-----------|---------|------|
| Seed pulse | Step 1 mount | scale [1, 1.05, 1], 2s infinite, custom-smooth |
| Seed-to-sprout | Step 5 mount + Day 0 intro | 5-phase SVG: crack (500ms) + stem (800ms) + leaves (500ms spring) + face (300ms) + speech (200ms) |
| Screen slide | Registration step advance | x: 40->0 (enter), x: 0->-40 (exit), 200ms, custom-smooth |
| Coach mark morph | Coach mark advance | clip-path circle transition, 300ms, spring-snappy |
| Tooltip slide | Coach mark show | y: 20->0, opacity 0->1, 200ms, spring-snappy |
| XP popup | XP earned | scale 0->1 spring-bouncy, then y: 0->-20 + opacity 1->0, total 1.5s |
| Progress fill | XP bar update | width 0%->N%, 500ms, custom-smooth + shine sweep 2.5s |
| Confetti burst (small) | Mission complete | 8-12 particles, random positions, scale+fade, 1000ms |
| Confetti burst (large) | Day 7 ceremony | 40+ particles, gold+green+orange, gravity sim, 1000ms |
| Plant emotion change | Context change | cross-fade 300ms (old emotion -> new emotion) |
| Badge reveal | Achievement unlock | y: 100->0, scale 0.8->1, spring-bouncy, gold glow pulse |
| Feature unlock | New day, new feature | Bottom nav icon: scale 0->1 spring-bouncy + "NUEVO" badge fade-in |
| Catch-up plant heal | Returning user taps CTA | triste->neutral (0.5s) -> feliz (0.5s), leaf regrows |

### Transition Map Between Screens

```
Registration Step N -> Step N+1:
  Exit:  { opacity: 0, x: -40 },  200ms
  Enter: { opacity: 0, x: 40 } -> { opacity: 1, x: 0 },  200ms

Registration -> Day 0 Intro:
  Full-screen fade to black:  500ms
  Hold black:  300ms
  Seed appears:  300ms fade-in

Day 0 Intro -> Home (MiCampoHoy):
  Dark scrim dissolves:  500ms
  Home screen already rendered behind scrim

Coach Mark N -> Coach Mark N+1:
  Old tooltip:  fade-out 150ms
  Spotlight:    morph to new position 300ms spring-snappy
  New tooltip:  slide-in from bottom 200ms

Day 7 Phase -> Phase:
  Each phase auto-advances after its animation completes
  No manual tap required between phases 1-2-3
  Phase 3 (league), 4 (badge), 5 (unlock) require tap to advance
```

---

## SUMMARY: IMPLEMENTATION CHECKLIST

| # | Task | Complexity | Files |
|---|------|-----------|-------|
| 1 | Add new profile columns | S | `supabase/migrations/` |
| 2 | Create `tutorial_feature_gates` table | S | `supabase/migrations/` |
| 3 | Build `useOnboardingProgress` hook | M | `src/hooks/useOnboardingProgress.ts` |
| 4 | Rebuild `Onboarding.tsx` as 6-step registration | L | `src/pages/Onboarding.tsx` |
| 5 | Build `TutorialIntro` component (seed-to-sprout animation) | M | `src/components/onboarding/TutorialIntro.tsx` |
| 6 | Build `CoachMark` reusable component | M | `src/components/onboarding/CoachMark.tsx` |
| 7 | Build `FirstMission` overlay component | S | `src/components/onboarding/FirstMission.tsx` |
| 8 | Build `FirstPatrolComplete` celebration modal | M | `src/components/onboarding/FirstPatrolComplete.tsx` |
| 9 | Build `CatchUpScreen` modal | M | `src/components/onboarding/CatchUpScreen.tsx` |
| 10 | Build `Day7Ceremony` multi-phase modal | L | `src/components/onboarding/Day7Ceremony.tsx` |
| 11 | Add feature gate checks to all gated pages/components | M | Multiple layout + page files |
| 12 | Build notification scheduling for Days 1-7 | M | `supabase/functions/tutorial-notifications/` |
| 13 | Build lapsed-user notification escalation | M | `supabase/functions/lapsed-notifications/` |
| 14 | Wire Day N content reveals into `MiCampoHoy` | M | `src/pages/MiCampoHoy.tsx` |
| 15 | Add simulated alerts/data for users without real sensor data | S | `src/lib/tutorialSimulatedData.ts` |
| 16 | Build shareable Day 7 card generator | S | `src/lib/shareCardGenerator.ts` |

**Total estimated effort:** 3-4 developer-weeks

**Critical path:** Items 1-4-3-6-7-8 must ship together as the MVP registration + Day 0 experience. Items 11-14 follow immediately. Items 10-12-13 ship by end of week 2. Items 9-15-16 are polish.

---

*This document is the complete UX specification for the SmartGrow guided tutorial. Every screen, animation, string, and fallback path is defined here. Implementation should follow the MASTER_PLAN.md Phase 1 timeline (Weeks 2-3).*
