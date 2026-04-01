# E4 — Wordle Expert Analysis for SmartGrow's "Trivia Agricola"

> Expert: Wordle Mechanics Specialist
> Target feature: Trivia Agricola (Daily Agricultural Quiz)
> Priority: P1 — Phase 2.1 in Master Plan
> Status: `minijuego_trivia` type already declared in codebase; component not yet built

---

## Table of Contents

1. [Wordle Mechanic Deconstruction](#1-wordle-mechanic-deconstruction)
2. [Why Wordle Worked: The Psychology](#2-why-wordle-worked-the-psychology)
3. [Trivia Agricola: Complete Design](#3-trivia-agricola-complete-design)
4. [Question System Architecture](#4-question-system-architecture)
5. [Shareable Result Grid](#5-shareable-result-grid)
6. [Streak Integration](#6-streak-integration)
7. [Difficulty Tiers](#7-difficulty-tiers)
8. [Connection to Real Farm Data](#8-connection-to-real-farm-data)
9. [Hard Mode: Modo Experto](#9-hard-mode-modo-experto)
10. [Statistics Screen](#10-statistics-screen)
11. [Anti-Patterns to Avoid](#11-anti-patterns-to-avoid)
12. [Technical Implementation Map](#12-technical-implementation-map)

---

## 1. WORDLE MECHANIC DECONSTRUCTION

### One Puzzle Per Day

Wordle's single most important design decision: **everyone plays the same puzzle, once per day.** This creates three forces simultaneously:

- **Scarcity.** You cannot binge. When today's puzzle is done, it is done. This makes each attempt precious and prevents burnout. The user walks away wanting more, not exhausted.
- **FOMO.** If you skip a day, that puzzle is gone forever. You cannot go back. This is loss aversion operating at the content level — the fear of missing an experience that everyone else shared.
- **Synchronization.** Because all players solve the same puzzle on the same day, the game creates a shared temporal experience. Two strangers can discuss "today's Wordle" because they both know exactly which puzzle the other is referencing. This is the foundation of social virality.

Wordle launched December 2021 with 90 players. By January 2022, 300,000. By February, 2 million daily players. The daily constraint was not a limitation — it was the growth engine.

### 6 Attempts — Constraint Creates Strategy

The 6-guess limit transforms a simple word game into a strategic exercise:

- **Attempt 1-2**: Information gathering. Which letters exist? Which positions are confirmed?
- **Attempt 3-4**: Narrowing. Apply what you know. Eliminate remaining possibilities.
- **Attempt 5-6**: Pressure. Stakes increase with each guess. Getting it in 6 feels like a near-miss escape. Getting it in 2 feels legendary.

The fixed attempt count means every player's experience fits on the same scale. A "3/6" is universally understood as "good." A "6/6" is universally understood as "barely survived." This standardization is what makes the result shareable.

### Color-Coded Feedback — Immediate, Clear, Universal

Wordle's three-color system is a masterclass in information design:

| Color | Meaning | Emotion |
|-------|---------|---------|
| Green | Correct letter, correct position | Confirmation, progress |
| Yellow | Correct letter, wrong position | Partial success, direction |
| Gray | Letter not in word | Elimination, clarity |

Why this works:
1. **Zero learning curve.** A child understands the system after one round.
2. **Information density.** Each guess yields 5 data points simultaneously.
3. **Visual pattern recognition.** Humans process color faster than text. A row of green is instantly recognized as "close to solving."
4. **Accessibility.** High contrast mode exists for color-blind users (orange replaces yellow, blue replaces green).

### The Shareable Grid — Viral Without Spoilers

The emoji grid is Wordle's most brilliant invention:

```
Wordle 542 4/6

⬛🟨⬛⬛⬛
⬛⬛🟩⬛🟨
🟩⬛🟩🟩⬛
🟩🟩🟩🟩🟩
```

Why this spread to millions:
- **No spoilers.** The grid shows the journey without revealing the answer. You can share without ruining it for others.
- **Narrative compression.** Each row tells a story — how much you learned, how quickly you converged.
- **Social comparison without confrontation.** Seeing someone else's grid instantly tells you if they did better or worse, without explicit ranking.
- **Platform-native.** Emoji grids work on Twitter, WhatsApp, iMessage, Slack — everywhere text exists. No image generation required. No links. Pure text.
- **Identity signal.** Sharing your grid says "I am the kind of person who solves puzzles." It is a low-effort, high-signal status marker.

### Streak Tracking — The Invisible Chain

Wordle tracks consecutive days solved. The streak counter is:

- **Visible but not aggressive.** It shows in the statistics screen, not as a screaming banner.
- **Binary.** You either solved it or you did not. No partial credit.
- **Fragile.** Miss one day, streak resets to zero. This fragility creates protective behavior — users play even when they do not feel like it, just to avoid breaking the chain.
- **Compound.** A 50-day streak is 50x harder to abandon than a 1-day streak. The longer it gets, the more painful the potential loss.

Duolingo data (cited in Master Plan): users with 7+ day streaks are 3.6x more likely to be active at Day 30. The streak is not decoration — it is a retention mechanism.

### No Monetization Pressure

Original Wordle had:
- No ads
- No premium tier
- No in-app purchases
- No energy system
- No push notifications
- No account requirement

This created a trust relationship. Users felt Wordle respected their time and intelligence. The game's virality was earned through experience quality, not through growth hacking. When the New York Times acquired Wordle for "low seven figures," the reaction was concern about monetization — proving users valued the purity.

**Key lesson for SmartGrow:** Trivia Agricola must not gate participation behind hearts, coins, or premium status. The daily quiz should be universally accessible. Monetization (if any) should come from cosmetic rewards, not access restriction.

### Social Conversation — The Water Cooler Effect

Wordle created a new daily conversation:
- "Did you get today's Wordle?"
- "I got it in 3!"
- "I almost lost it — 6/6."
- "Do NOT tell me the word."

This conversation has three properties that SmartGrow must replicate:
1. **Daily cadence.** The conversation resets every 24 hours.
2. **Spoiler tension.** Everyone wants to discuss strategy without revealing answers.
3. **Universal accessibility.** A CEO and a college student play the same puzzle. Agricultural context creates this same leveling — a veteran farmer and a first-year student face the same questions.

### Hard Mode — Optional Challenge

Wordle's Hard Mode adds one constraint: any revealed hints must be used in subsequent guesses. Green letters must stay in position. Yellow letters must be reused.

Why this works:
- **Self-selected difficulty.** Players who want more challenge opt in. Players who want casual play are never forced.
- **Social bragging rights.** Hard Mode is shown in the shareable grid. It signals mastery.
- **Same content, different experience.** No extra content creation needed. The constraint transforms existing puzzles.

### Statistics Screen — The Mirror

Wordle's stats screen shows:
- Games played
- Win percentage
- Current streak
- Max streak
- Guess distribution (bar chart: how many times you solved in 1, 2, 3, 4, 5, or 6 guesses)

The guess distribution is particularly powerful because it creates a personal signature. A player who consistently solves in 3 identifies as "efficient." A player who often needs 5-6 identifies as "persistent." The stats screen reflects the player's identity back to them, deepening investment.

---

## 2. WHY WORDLE WORKED: THE PSYCHOLOGY

| Principle | Wordle Mechanism | Psychological Driver |
|-----------|-----------------|---------------------|
| Scarcity | One puzzle per day | Loss aversion, FOMO |
| Constraint | 6 attempts max | Strategic thinking, tension curve |
| Immediate feedback | Color-coded tiles | Dopamine at each guess, not just at completion |
| Social proof | Shareable grid | Belonging, identity signaling |
| Streak | Consecutive day tracking | Sunk cost, loss aversion, habit formation |
| Autonomy | No forced monetization | Trust, intrinsic motivation (Self-Determination Theory) |
| Competence | Clear difficulty curve | Flow state — not too easy, not too hard |
| Relatedness | "Did you get today's?" | Social bonding, shared experience |
| Variable reward | Some days easy, some brutal | Unpredictability maintains engagement (Skinner) |
| Completion | Solving the puzzle | Zeigarnik resolution — the itch is scratched |

These principles map directly to Octalysis Core Drives referenced in the Master Plan:
- CD2 (Development & Accomplishment): streak growth, statistics improvement
- CD4 (Ownership & Possession): personal stats, streak investment
- CD5 (Social Influence): shareable grid, water cooler conversations
- CD6 (Scarcity & Impatience): one puzzle per day
- CD7 (Unpredictability & Curiosity): daily question variety
- CD8 (Loss & Avoidance): streak protection

---

## 3. TRIVIA AGRICOLA: COMPLETE DESIGN

### Core Concept

**5 agricultural multiple-choice questions per day. Same questions for all users. 15 seconds per question. Color-coded result grid. Shareable on WhatsApp. Streak counter. One chance per day.**

### Game Flow

```
[Daily notification: "Tu Trivia del dia esta lista"]
         |
         v
[INTRO SCREEN]
  "Trivia Agricola — Dia #247"
  "5 preguntas, 15 segundos cada una"
  "Racha actual: 12 dias"
  [COMENZAR]
         |
         v
[QUESTION 1/5] ─── 15 second timer
  Category pill: "Suelos"
  "Cual es el pH ideal para el maiz?"
  [A] 4.0 - 5.0
  [B] 5.5 - 7.0  <-- correct
  [C] 8.0 - 9.0
  [D] 2.0 - 3.5
         |
  User taps answer
         |
  ┌──────┴──────┐
  │   CORRECT   │   INCORRECT
  │  Green flash │   Red flash
  │  +15 XP     │   +0 XP
  │  "Correcto!"│   Show correct answer
  │             │   Brief explanation
  └──────┬──────┘
         |
  [QUESTION 2/5] ─── repeat
  ...
  [QUESTION 5/5] ─── repeat
         |
         v
[RESULTS SCREEN]
  Score: 4/5
  +60 XP earned
  +12 coins
  Time: 47 seconds
  [Shareable grid]
  [Share on WhatsApp]
  [Ver Estadisticas]
  [Cerrar]
```

### Timing Design

- **15 seconds per question.** Long enough to read and think, short enough to create urgency. Timer bar depletes visually (green to yellow to red in final 3 seconds).
- **Total session: 75-90 seconds.** Fits the Master Plan's 60-90 second target for mini-game rounds.
- **No pause.** Once started, the quiz runs continuously. This prevents cheating (looking up answers) and creates a "live event" feeling.
- **Timer expiry = wrong answer.** If the timer runs out, the question is marked incorrect and the quiz advances automatically.

### Answer Feedback

After each answer:
- **Correct:** Green flash on selected answer. Checkmark icon. "+15 XP" floats upward. Brief 1.2-second pause.
- **Incorrect:** Red flash on selected answer. Correct answer highlights in green. Brief explanation text (1 sentence max). 2-second pause to read.
- **Timeout:** Gray flash. "Tiempo agotado!" message. Correct answer shown. 2-second pause.

### Scoring

| Outcome | XP | Coins |
|---------|-----|-------|
| Per correct answer | 15 XP | 3 coins |
| Perfect score (5/5) | 75 XP + 25 bonus = **100 XP** | 15 + 5 bonus = **20 coins** |
| 4/5 | 60 XP | 12 coins |
| 3/5 | 45 XP | 9 coins |
| 2/5 | 30 XP | 6 coins |
| 1/5 | 15 XP | 3 coins |
| 0/5 | 0 XP + 5 participation | 0 coins |

The 5 XP participation reward for 0/5 is intentional — it ensures the daily mission "complete Trivia Agricola" can still be marked done even on a bad day. The player engaged; that deserves acknowledgment.

The perfect-score bonus (25 XP + 5 coins) creates a meaningful threshold. Getting 5/5 feels distinct from 4/5. This is the "near-miss" mechanic from Candy Crush applied positively.

These values align with the existing `xpConfig.ts` entry: `minijuego_trivia: 15` (per question), `COIN_AMOUNTS.minijuego_trivia: 3` (per question).

### Speed Bonus (Optional Layer)

For each correct answer, track response time. If answered in under 5 seconds:
- "Respuesta rapida!" badge on that question
- +2 bonus coins per fast correct answer
- Fast answers display a lightning bolt in the result grid

This rewards confident knowledge without penalizing careful thinking.

---

## 4. QUESTION SYSTEM ARCHITECTURE

### Question Pool

Trivia Agricola needs a curated question bank organized by category and difficulty. Questions must be:

1. **Agriculturally accurate.** Reviewed by agronomists. Wrong information destroys trust with real farmers.
2. **Regionally relevant.** Mexican agriculture context: crops grown in Nuevo Leon, CAETEC context, common pests in the region, local soil types.
3. **Educational.** Every question should teach something. Even wrong answers become learning moments through the explanation text.
4. **Non-trivial.** Questions must require actual agricultural knowledge, not common sense. "What color are tomatoes?" is useless. "At what soil temperature should you plant tomato seedlings?" teaches.

### Category System

5 categories, one question per category each day:

| Category | Icon | Color | Topics |
|----------|------|-------|--------|
| Cultivos (Crops) | `Sprout` | `#58CC02` (primary-green) | Crop varieties, growth stages, planting schedules, companion planting, seed selection |
| Plagas y Enfermedades (Pests) | `Bug` | `#FF4B4B` (primary-red) | Pest identification, beneficial insects, disease symptoms, organic control, IPM |
| Suelos y Nutrientes (Soil) | `Mountain` | `#FF9600` (primary-orange) | pH levels, nutrient deficiencies, soil types, composting, fertilizer application |
| Clima y Agua (Climate) | `CloudRain` | `#1CB0F6` (primary-blue) | Irrigation timing, weather interpretation, drought management, frost protection |
| Tecnicas (Techniques) | `Wrench` | `#A855F7` (primary-purple) | Pruning methods, crop rotation, harvest timing, storage, post-harvest handling |

**Why one question per category per day:** Guarantees variety in every session. A farmer never gets 5 soil questions and 0 pest questions. The balanced diet of topics makes each day's quiz feel complete.

### Daily Question Selection Algorithm

```
daily_trivia_selection(day_number, difficulty_pool):
  1. Seed random generator with day_number (deterministic — same for all users)
  2. For each of 5 categories:
     a. Filter question pool by category
     b. Filter by difficulty tier (based on day_of_week or user level — see Section 7)
     c. Exclude questions used in last 90 days
     d. Select 1 question using seeded random
  3. Shuffle the 5 selected questions (seeded random)
  4. Return ordered array of 5 questions
```

The seeded random with `day_number` ensures all users worldwide get the same 5 questions on the same day. No server coordination needed — any client can compute the same selection independently.

### Question Schema

```typescript
interface TriviaQuestion {
  id: string;
  categoria: 'cultivos' | 'plagas' | 'suelos' | 'clima' | 'tecnicas';
  dificultad: 1 | 2 | 3;               // 1=basic, 2=intermediate, 3=expert
  pregunta: string;                      // The question text
  opciones: [string, string, string, string]; // Exactly 4 options, always
  respuesta_correcta: 0 | 1 | 2 | 3;   // Index of correct answer
  explicacion: string;                   // 1-sentence explanation shown on wrong answer
  dato_curioso?: string;                 // Optional fun fact shown on correct answer
  fuente?: string;                       // Citation (builds credibility with farmers)
  region?: string;                       // If regionally specific (e.g., "Nuevo Leon")
  temporada?: 'primavera' | 'verano' | 'otono' | 'invierno' | null; // Seasonal relevance
  tags: string[];                        // For connecting to real farm data
  created_at: string;
}
```

### Question Volume Requirements

| Phase | Questions Needed | Coverage |
|-------|-----------------|----------|
| Launch (Month 1) | 150 questions (30 per category) | 30 unique days before repeat |
| Month 2 | 250 total | 50 unique days |
| Month 6 | 500 total | 100 unique days |
| Year 1 | 900+ total | 180 unique days (with 90-day exclusion window, never repeats) |

At launch, 150 questions with 90-day exclusion means the pool recycles after 30 days. This is acceptable for Month 1 — users who have played 30 consecutive days are deeply retained and will tolerate occasional repeats. Priority should be getting the first 150 right, not generating 900 mediocre ones.

### Question Content Generation Strategy

1. **Seed 50 questions manually.** Written by the team, reviewed by an agronomist.
2. **Generate 100 via AI with expert review.** Use structured prompts referencing CAETEC curriculum, regional agriculture data, and Mexican farming practices. Every AI-generated question must be reviewed by a human with agricultural knowledge before entering the pool.
3. **Community contribution (Month 3+).** Allow Maestro-level users (Level 5) to submit question proposals. Reviewed and approved before entering the pool. Submitters earn an exclusive "Maestro Agricultor" badge.

---

## 5. SHAREABLE RESULT GRID

### The Grid Format

Adapted for agricultural context and WhatsApp sharing:

```
🌱 Trivia Agricola — Dia #247
🟩🟩🟨🟩🟩
Puntuacion: 4/5 | Racha: 12 dias
smartgrow.app/trivia
```

### Color Encoding

| Symbol | Meaning |
|--------|---------|
| `🟩` | Correct answer |
| `🟨` | Incorrect but within time (partial knowledge — user engaged) |
| `🟥` | Incorrect — timer expired (did not answer) |

**Why three states instead of Wordle's two (correct/incorrect)?** In Wordle, gray means "not in the word" — information, not failure. In a quiz, we need to distinguish between "tried and failed" (engaged but wrong) and "did not try" (disengaged or stumped). The yellow square for a wrong-but-attempted answer preserves dignity — the player can share a grid with yellows and still feel they participated meaningfully.

### WhatsApp-Optimized Sharing

WhatsApp is the dominant messaging platform in Mexico. The share flow:

1. User taps "Compartir" button on results screen
2. System generates the text string (no image generation needed)
3. Native share sheet opens, pre-selecting WhatsApp
4. Text is pre-filled in the WhatsApp compose field
5. User sends to individual contact or group

**Full share text:**

```
🌱 Trivia Agricola — Dia #247

🟩🟩🟨🟩🟩

4/5 correctas | ⏱️ 47s | 🔥 Racha: 12 dias

Cuanto sabes del campo? 👇
smartgrow.app/trivia
```

**Perfect score variant:**

```
🌱 Trivia Agricola — Dia #247

🟩🟩🟩🟩🟩 PERFECTO!

5/5 correctas | ⏱️ 38s | 🔥 Racha: 12 dias

Cuanto sabes del campo? 👇
smartgrow.app/trivia
```

### Why This Will Spread in Agricultural Communities

Mexican farming communities are highly social. WhatsApp groups for cooperatives, ejidos, and agricultural associations are standard communication channels. A farmer sharing their Trivia grid in the cooperative WhatsApp group creates:

1. **Peer curiosity.** "What is this quiz? Let me try."
2. **Competitive dynamic.** "I got 5/5, can you?"
3. **Educational discussion.** "I got question 3 wrong — did you know that about soil pH?"
4. **Daily ritual.** The quiz becomes a group activity, like the morning weather check.

The share link (`smartgrow.app/trivia`) is the acquisition funnel. A farmer who clicks it should land on a page that lets them play today's quiz immediately (even without an account), then prompts sign-up to save their streak.

---

## 6. STREAK INTEGRATION

### Connection to Existing Streak System

SmartGrow already tracks streaks via `ProgresionUsuario.racha_dias` and `racha_max` in the database. Trivia Agricola must integrate with this system, not create a parallel one.

### Streak Rules for Trivia

| Rule | Behavior |
|------|----------|
| Completing the daily trivia counts as daily activity | Maintains the main app streak (`racha_dias`) |
| Trivia has its own sub-streak | `trivia_racha` — consecutive days of trivia completion (separate from main streak) |
| Score does not affect streak | Completing the quiz (even 0/5) maintains the streak. The goal is daily engagement, not perfection. |
| Streak freeze applies | If the user has an active `escudo_activo` (streak shield from `EconomiaUsuario`), missing trivia does not break either streak. |
| Trivia streak milestones | 7, 14, 30, 60, 100, 365 days — each unlocks a trivia-specific badge |

### Why Separate Sub-Streak?

The main app streak tracks overall engagement (any daily activity counts). The trivia sub-streak tracks quiz-specific dedication. This allows:

- A user who does their morning patrol but skips trivia keeps their main streak.
- A user who only plays trivia still maintains their trivia streak (and their main streak, since trivia counts as activity).
- Power users who maintain both streaks earn special "Doble Racha" recognition.

### Streak Milestones and Rewards

| Trivia Streak | Badge | Reward |
|--------------|-------|--------|
| 7 days | "Curioso del Campo" (bronze) | 50 bonus coins |
| 14 days | "Estudiante Aplicado" (silver) | Exclusive PlantaGuardiana accessory: graduation cap |
| 30 days | "Sabio del Surco" (gold) | 200 bonus coins + exclusive question submission privilege |
| 60 days | "Enciclopedia Viviente" (epic) | Exclusive quiz theme (custom colors for result grid) |
| 100 days | "Centenario del Conocimiento" (legendary) | Exclusive PlantaGuardiana skin + permanent "+5% XP" trivia bonus |
| 365 days | "Maestro Absoluto" (mythic) | Unique shareable badge + name in app credits |

These milestones align with the Master Plan's rarity tiers: Common (gray), Uncommon (green), Rare (blue), Epic (purple), Legendary (gold).

### Streak Recovery

Following the Master Plan's streak freeze system:
- 1 free streak freeze per week (already specified).
- Additional freezes purchasable with coins in Tienda.
- Streak freeze protects BOTH the main streak and the trivia sub-streak.
- A missed day with active freeze shows in the trivia history as a shield icon, not a gap.

---

## 7. DIFFICULTY TIERS

### Three Tiers by Topic Depth

| Tier | Name | Target Audience | Question Style |
|------|------|----------------|----------------|
| 1 | Basico | Levels 1-2 (Novato, Aprendiz) | Common knowledge, visual recognition, basic terminology |
| 2 | Intermedio | Levels 3-4 (Agricultor, Experto) | Application of knowledge, numeric thresholds, cause-effect |
| 3 | Avanzado | Level 5 (Maestro) | Expert-level decisions, regional specifics, edge cases |

### Example Questions by Tier

**Category: Suelos (Soil)**

| Tier | Question | Why This Tier |
|------|----------|--------------|
| 1 | "Cual de estos NO es un tipo de suelo?" [A] Arcilloso [B] Arenoso [C] Carbonico [D] Limoso | Recognition — the student identifies terms |
| 2 | "Un suelo con pH de 4.5 es considerado:" [A] Muy acido [B] Neutro [C] Ligeramente alcalino [D] Muy alcalino | Application — the farmer interprets a measurement |
| 3 | "En suelos vertisol del noreste de Mexico, cual es el riesgo principal durante la temporada seca?" [A] Salinizacion superficial [B] Agrietamiento y dano radicular [C] Lixiviacion de fosforo [D] Compactacion por lluvia | Expert — requires knowledge of regional soil behavior |

### Adaptive Difficulty System

The daily quiz should not be the same difficulty for all users. A Level 1 Novato receiving Level 3 questions on Day 2 will feel defeated and churn. A Level 5 Maestro receiving Level 1 questions on Day 200 will feel bored and churn.

**Approach: Base difficulty on user level, with daily variation.**

```
daily_difficulty(user_level, day_of_week):
  base_tier = ceil(user_level / 2)  // Level 1-2 = Tier 1, Level 3-4 = Tier 2, Level 5 = Tier 3

  // Monday-Thursday: base difficulty
  // Friday: +1 tier (challenge day — "Viernes Dificil")
  // Saturday-Sunday: -1 tier (relaxed weekend)

  if day_of_week == Friday:
    tier = min(base_tier + 1, 3)
  elif day_of_week in [Saturday, Sunday]:
    tier = max(base_tier - 1, 1)
  else:
    tier = base_tier

  return tier
```

**Critical constraint:** The "same puzzle for all users" principle means difficulty adaptation cannot change which questions are selected. Instead, the system works by having a fixed daily question set but the SHARED GRID only reflects correct/incorrect — it does not reveal what tier the user played.

**Resolution:** All users see the same 5 questions (seeded by day number, drawn from mixed difficulty). The shareable grid is universal. The per-user adaptation happens through **hint availability** (see Hard Mode, Section 9) rather than through different question selection. This preserves the Wordle principle of shared experience.

Alternative approach if the team prefers differentiated content: Run two parallel trivia tracks ("Trivia del Dia" for Tier 1-2 and "Desafio del Dia" for Tier 3), each with its own shareable grid. This allows farmers to compare within their tier while advanced users can optionally play both.

---

## 8. CONNECTION TO REAL FARM DATA

### The Killer Differentiator

No other agricultural trivia app connects quiz content to the user's actual farm data. This is SmartGrow's unique advantage.

### Personalized Questions

Once per week (rotating slot, e.g., every Wednesday's Question 5), the final question is personalized based on the user's real farm data:

| Data Source | Personalized Question Example |
|-------------|-------------------------------|
| Soil sensor (humidity at 32%) | "Tu sensor muestra humedad del 32%. Para tu cultivo de maiz, esto indica:" [A] Riego urgente [B] Nivel optimo [C] Exceso de agua [D] Falla del sensor |
| NDVI satellite (declining trend) | "Tu indice NDVI bajo 0.15 puntos en 2 semanas. La causa mas probable es:" [A] Estres hidrico [B] Cambio de estacion normal [C] Error del satelite [D] Mejora del suelo |
| Weather forecast (frost warning) | "Se pronostica una helada para tu zona manana. La accion mas importante es:" [A] Regar abundantemente [B] Cubrir cultivos sensibles [C] Aplicar fertilizante [D] No hacer nada |
| Recent alert (pest detected) | "Se detecto [specific pest] en tu region. El control biologico mas efectivo es:" [A] Option based on actual pest [B]... [C]... [D]... |

### How Personalized Questions Work Without Breaking Universality

The personalized question (Q5 on Wednesdays) is the ONLY question that differs between users. The shareable grid still shows 5 squares, but the 5th square on Wednesday has a small farm icon (`🌾`) to indicate it was personalized:

```
🌱 Trivia Agricola — Dia #289 (Miercoles)
🟩🟨🟩🟩🌾
4/5 correctas | 🔥 Racha: 18 dias
```

Users understand that `🌾` means "my question was different — based on my farm." This becomes a conversation starter: "What did your personalized question ask?"

### Data-Triggered Special Trivia Events

When SmartGrow detects a significant event in the user's farm data, a special "Trivia de Emergencia" can appear alongside (not replacing) the daily quiz:

| Farm Event | Special Trivia |
|-----------|---------------|
| Pest alert fires | 3-question rapid quiz about that specific pest |
| Irrigation threshold crossed | 3-question quiz about water management |
| Harvest window approaching | 3-question quiz about harvest timing and storage |
| Seasonal transition | 5-question seasonal quiz (e.g., "Preparacion para la Siembra") |

These special trivias are bonus — they award extra XP and coins but are not required for streak maintenance. They connect the game to real-time farm reality, reinforcing the Master Plan's "Guardian del Campo" narrative: "A threat appeared in your field. Test your knowledge to defend it."

---

## 9. HARD MODE: MODO EXPERTO

### Design

Modo Experto is an opt-in toggle on the trivia intro screen. Once activated for a day, it cannot be deactivated mid-quiz.

### Hard Mode Constraints

| Constraint | Effect |
|-----------|--------|
| Timer reduced | 10 seconds per question instead of 15 |
| No answer elimination | All 4 options remain viable (in normal mode, the most obviously wrong answer is slightly exaggerated) |
| Explanation hidden | Wrong answers do not show the correct answer or explanation until the end-of-quiz review |
| Streak bonus at risk | In Modo Experto, a score of 0/5 or 1/5 does NOT count toward the trivia streak (must get at least 2/5) |

### Hard Mode Rewards

| Benefit | Detail |
|---------|--------|
| +50% XP per correct answer | 22 XP instead of 15 |
| Shareable grid indicator | Star icon appears: `🌱⭐ Trivia Agricola — Dia #247 (Modo Experto)` |
| Exclusive monthly badge | "Experto del Mes" for completing 20+ Modo Experto sessions in a month |
| Guess distribution tracked separately | Stats screen shows normal and expert distributions side by side |

### Why Hard Mode Matters for SmartGrow

Mexican agricultural communities have experienced farmers who have been working the land for decades. These users will find basic trivia insulting. Modo Experto signals: "We respect your knowledge. This is for you." It also creates aspiration for newer farmers: "One day I will play in Modo Experto."

---

## 10. STATISTICS SCREEN

### Layout

The statistics screen is accessible from the trivia results screen ("Ver Estadisticas") and from PerfilHub.

### Stats Displayed

```
┌─────────────────────────────────────┐
│  📊  Mis Estadisticas de Trivia     │
│                                     │
│  Jugadas    Acierto    Racha   Max  │
│    142       78%        18     34   │
│                                     │
│  ── Distribucion de Puntuacion ──   │
│                                     │
│  5/5  ████████████████████  28%     │
│  4/5  ████████████████████████ 34%  │
│  3/5  ████████████  18%             │
│  2/5  ██████  9%                    │
│  1/5  ████  6%                      │
│  0/5  ██  5%                        │
│                                     │
│  ── Acierto por Categoria ──       │
│                                     │
│  🌱 Cultivos      82%  ████████    │
│  🐛 Plagas        71%  ███████     │
│  🏔️ Suelos        85%  █████████   │
│  🌧️ Clima         68%  ██████      │
│  🔧 Tecnicas      76%  ████████    │
│                                     │
│  ── Registro Reciente ──           │
│                                     │
│  Hoy      🟩🟩🟨🟩🟩  4/5        │
│  Ayer     🟩🟩🟩🟩🟩  5/5  ⭐    │
│  Hace 2d  🟩🟨🟩🟨🟩  3/5        │
│  Hace 3d  🟩🟩🟩🟩🟨  4/5        │
│  ...                                │
│                                     │
│  ── Mejor Momento ──               │
│  🏆 Racha mas larga: 34 dias       │
│  ⚡ Respuesta mas rapida: 1.8s     │
│  📅 Primer trivia: 15 Ene 2026     │
│  🎯 Perfectos totales: 40          │
└─────────────────────────────────────┘
```

### Psychology of the Stats Screen

1. **Score distribution** creates personal identity. The user sees their pattern and wants to improve it (shift the distribution toward 5/5).
2. **Category accuracy** reveals knowledge gaps. A farmer at 68% in Clima knows they should study weather. This is self-directed learning without being told what to do.
3. **Recent history** provides narrative continuity. The user sees their journey as a story unfolding day by day.
4. **"Best moments"** are pride anchors. The max streak and fastest answer are personal records that create aspiration.

### Category Accuracy as Learning Signal

The per-category accuracy data should feed back into SmartGrow's learning system:

- If a user consistently scores low in "Plagas" (< 50% over 2 weeks), the app can surface pest-related content in their Morning Briefing, or recommend the "Plaga o Amigo" mini-game.
- If a user excels in "Suelos" (> 90% over a month), unlock the "Maestro del Suelo" badge and suggest they attempt Modo Experto.
- The Explorar/Academy learning path can use trivia category data to recommend which knowledge nodes to tackle next.

---

## 11. ANTI-PATTERNS TO AVOID

### Things That Would Kill Trivia Agricola

| Anti-Pattern | Why It Is Tempting | Why It Is Destructive |
|-------------|--------------------|-----------------------|
| **Gating behind hearts** | Matches the existing hearts economy | Wordle worked because access was unconditional. Gating daily content behind a scarce resource creates resentment, not engagement. A farmer who ran out of hearts and cannot play today's quiz will not come back tomorrow. |
| **Multiple attempts per day** | "Let users retry for a better score" | Destroys scarcity. If you can retry, the stakes disappear. The result grid becomes meaningless. The social conversation dies ("I got 5/5... on my 4th try" is not a story worth telling). |
| **Rewarding only perfection** | "5/5 or nothing motivates excellence" | Punishes learning. A farmer who gets 2/5 is still learning. Rewarding only 5/5 makes 80% of sessions feel like failures. Participation XP (even at 0/5) is essential. |
| **Too many questions** | "10 questions = more engagement" | Session exceeds 90 seconds. The quiz starts feeling like homework. 5 is the sweet spot: meaningful variety, fast completion, each question feels important. |
| **Showing correct answers during the quiz (before all 5 are done)** | "Immediate feedback is always good" | For incorrect answers, showing the correct answer immediately is fine and educational. But do NOT allow users to dwell — the quiz must keep moving. The timer prevents analysis paralysis. |
| **Pay-to-win hints** | "Sell hint packs for coins" | Undermines the knowledge-testing purpose. A farmer who buys hints is not learning. Hints in Modo Experto would defeat the point of Hard Mode. |
| **Random difficulty per day** | "Keep it unpredictable" | If Monday is brutally hard and Tuesday is trivially easy, the experience feels inconsistent. Difficulty should be level-appropriate with predictable variation (Friday = hard day). |
| **Leaderboard ranked by trivia score only** | "Compete on knowledge" | Creates toxic dynamics. The farmer who has been farming for 30 years but is not good at quizzes should not feel inferior. Trivia contributes to the overall XP leaderboard alongside all other activities — it is one stream, not the whole river. |

---

## 12. TECHNICAL IMPLEMENTATION MAP

### Files to Create

| File | Purpose |
|------|---------|
| `src/components/minijuegos/TriviaAgricola.tsx` | Main quiz component (questions, timer, feedback, results) |
| `src/hooks/useTriviaDaily.ts` | Hook: fetch daily questions, submit results, track trivia streak |
| `src/lib/triviaEngine.ts` | Question selection algorithm (seeded random, category balancing, exclusion window) |
| `src/lib/triviaShareGrid.ts` | Generate shareable text string for WhatsApp/social |
| `supabase/migrations/XXXX_create_trivia_tables.sql` | DB tables for question pool and daily results |
| `supabase/functions/generate-daily-trivia/index.ts` | Edge function: compute daily question set, cache it |

### Files to Modify

| File | Change |
|------|--------|
| `src/components/minijuegos/MiniGameModal.tsx` | Add `trivia` case to game router (already has title defined: "Trivia del Campo") |
| `src/types/gamificacion.ts` | `MiniGameType` already includes `'trivia'` — no change needed |
| `src/lib/xpConfig.ts` | `minijuego_trivia: 15` already defined — no change needed |
| `src/hooks/useProgresion.ts` | Ensure trivia completion triggers `racha_dias` update |
| `src/hooks/useMisiones.ts` | Add trivia completion as mission-completable action |
| `src/pages/MiCampoHoy.tsx` | Add daily trivia entry point (card on main screen) |
| `src/pages/PerfilHub.tsx` | Add trivia statistics section |

### Database Schema

```sql
-- Daily trivia question pool
CREATE TABLE trivia_preguntas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  categoria TEXT NOT NULL CHECK (categoria IN ('cultivos', 'plagas', 'suelos', 'clima', 'tecnicas')),
  dificultad SMALLINT NOT NULL CHECK (dificultad BETWEEN 1 AND 3),
  pregunta TEXT NOT NULL,
  opciones JSONB NOT NULL,          -- ["option A", "option B", "option C", "option D"]
  respuesta_correcta SMALLINT NOT NULL CHECK (respuesta_correcta BETWEEN 0 AND 3),
  explicacion TEXT NOT NULL,
  dato_curioso TEXT,
  fuente TEXT,
  region TEXT,
  temporada TEXT CHECK (temporada IN ('primavera', 'verano', 'otono', 'invierno', NULL)),
  tags TEXT[] DEFAULT '{}',
  activa BOOLEAN DEFAULT true,
  last_used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Index for daily selection query
CREATE INDEX idx_trivia_cat_diff ON trivia_preguntas(categoria, dificultad) WHERE activa = true;

-- User's daily trivia results
CREATE TABLE trivia_resultados (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL REFERENCES auth.users(id),
  dia_numero INTEGER NOT NULL,        -- Day number (days since epoch, same for all users)
  preguntas_ids UUID[] NOT NULL,      -- Array of 5 question IDs used
  respuestas SMALLINT[] NOT NULL,     -- Array of 5 user answers (-1 = timeout)
  correctas BOOLEAN[] NOT NULL,       -- Array of 5 correct/incorrect flags
  tiempos_ms INTEGER[] NOT NULL,      -- Array of 5 response times in milliseconds
  puntuacion SMALLINT NOT NULL,       -- 0-5 correct count
  modo_experto BOOLEAN DEFAULT false,
  xp_ganado INTEGER NOT NULL,
  monedas_ganadas INTEGER NOT NULL,
  trivia_racha INTEGER NOT NULL,      -- Trivia sub-streak at time of completion
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(usuario_id, dia_numero)      -- One attempt per user per day
);

-- Index for streak and stats queries
CREATE INDEX idx_trivia_user_dia ON trivia_resultados(usuario_id, dia_numero DESC);

-- RLS policies
ALTER TABLE trivia_preguntas ENABLE ROW LEVEL SECURITY;
ALTER TABLE trivia_resultados ENABLE ROW LEVEL SECURITY;

-- Questions are readable by all authenticated users
CREATE POLICY "trivia_preguntas_read" ON trivia_preguntas
  FOR SELECT TO authenticated USING (true);

-- Results are only readable/writable by the owning user
CREATE POLICY "trivia_resultados_own" ON trivia_resultados
  FOR ALL TO authenticated USING (auth.uid() = usuario_id);
```

### Component Architecture

```
TriviaAgricola.tsx
├── TriviaIntroScreen        (day number, streak, difficulty indicator, start button)
│   └── ModoExpertoToggle    (opt-in toggle with tooltip explaining constraints)
├── TriviaQuestionCard       (question text, 4 option buttons, timer bar, category pill)
│   ├── TimerBar             (15s / 10s countdown, color transitions green>yellow>red)
│   └── AnswerFeedback       (correct/incorrect animation, explanation text)
├── TriviaResultsScreen      (score, XP earned, grid, share button, stats link)
│   ├── ShareGridPreview     (visual preview of the emoji grid)
│   ├── ShareButton          (triggers native share with pre-built text)
│   └── PerfectScoreCelebration  (confetti + bonus animation for 5/5)
└── TriviaStatsScreen        (distribution chart, category accuracy, history, records)
```

### Daily Question Computation (Edge Function)

The `generate-daily-trivia` edge function runs at midnight UTC-6 (Mexico Central Time):

1. Compute `dia_numero = floor(now() / 86400000)` (days since Unix epoch)
2. Use `dia_numero` as seed for deterministic random
3. For each of 5 categories, select 1 question (filtering by `activa = true`, `last_used_at` older than 90 days or null)
4. Update `last_used_at` on selected questions
5. Cache the 5 question IDs in a `trivia_diaria` table (keyed by `dia_numero`)
6. Client fetches today's questions from this cache

This ensures the selection happens once per day server-side, even though the algorithm is deterministic and could run client-side. Server-side selection allows the `last_used_at` exclusion to work correctly across all users.

---

## SUMMARY: TRIVIA AGRICOLA IN ONE PAGE

**What:** 5 agricultural multiple-choice questions per day, one from each category (Crops, Pests, Soil, Climate, Techniques). Same questions for all users. 15-second timer per question. Color-coded emoji result grid shareable on WhatsApp.

**Why:** Wordle proved that a daily, constrained, shareable challenge drives organic viral growth and daily retention. Combined with agricultural education, it transforms passive knowledge into active recall while creating social conversation in farming communities.

**How it fits SmartGrow:**
- XP/coin rewards integrate with existing `xpConfig.ts` (already defined: 15 XP + 3 coins per correct answer)
- `minijuego_trivia` type already declared in `gamificacion.ts`
- MiniGameModal already has a title slot for "Trivia del Campo"
- Trivia completion counts toward daily missions and main app streak
- Category accuracy data feeds the learning path in Explorar/Academy
- Personalized Wednesday questions connect to real sensor/satellite data
- Stats screen integrates with PerfilHub (Guardian's Journal)

**The Wordle principles preserved:**
- One chance per day (scarcity)
- Same puzzle for all users (social synchronization)
- Shareable grid without spoilers (viral mechanic)
- Streak tracking (loss aversion)
- No paywall (trust and respect)
- Hard Mode opt-in (advanced challenge)
- Statistics as identity mirror (investment)

**Build priority:** Phase 2.1 in Master Plan. Estimated complexity: Medium. Highest-priority new mini-game. Should be the first new game built after the Phase 1 onboarding work.
