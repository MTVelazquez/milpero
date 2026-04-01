# E3 -- Candy Crush Expert Analysis for SmartGrow

> Candy Crush Saga is the most commercially successful casual mobile game in history, generating over $20 billion lifetime revenue. Its retention and monetization mechanics are studied in every game design program worldwide. This document dissects nine core Candy Crush systems and provides concrete agricultural adaptations for SmartGrow's "Guardian del Campo" narrative.
>
> Expert: E3 -- Candy Crush Specialist
> Date: 2026-03-30
> Context: SmartGrow Master Plan (React + Vite + Supabase agricultural gamification platform)

---

## Table of Contents

1. [Near-Miss Mechanics](#1-near-miss-mechanics)
2. [Cascade / Chain Reactions](#2-cascade--chain-reactions)
3. [Level Map](#3-level-map)
4. [Boosters](#4-boosters)
5. [Lives System](#5-lives-system)
6. [Daily Rewards](#6-daily-rewards)
7. [Social Pressure](#7-social-pressure)
8. [Difficulty Curves](#8-difficulty-curves)
9. [Event Levels](#9-event-levels)
10. [Integration Matrix](#10-integration-matrix)
11. [Implementation Roadmap](#11-implementation-roadmap)

---

## 1. NEAR-MISS MECHANICS

### How Candy Crush Does It

When a player fails a level with only 1-2 moves remaining, the game displays a "SO CLOSE!" screen showing exactly how near they were to winning. The board often freezes mid-cascade to show that one more move would have cleared the objective. Key details:

- **Calculated failure thresholds**: The game detects when a player was within 1-3 moves of clearing the level and triggers the near-miss screen instead of a generic "Level Failed" screen.
- **Visual specificity**: It highlights the exact candies that would have been cleared, making the "what if" tangible.
- **Immediate retry prompt**: The "SO CLOSE!" screen flows directly into a retry button (or a booster purchase offer), minimizing the emotional gap between frustration and action.
- **Psychological mechanism**: Near-misses activate the same dopamine pathways as actual wins (Clark et al., 2009). The brain encodes "almost winning" as partial success, not failure. This drives retry rates 2-3x higher than standard failure screens.

### Agricultural Adaptation for SmartGrow

**"CASI LO LOGRAS, Guardian!"** -- Apply near-miss feedback to mini-games and missions.

**Mini-game near-misses:**
- In Riego Rapido: "You were 1 drop away from a perfect score! Your field was 95% hydrated." Show the irrigation meter at 95% with a pulsing animation on the remaining 5%.
- In Plaga o Amigo: "You identified 9 out of 10 insects correctly -- just one ladybug slipped past you!" Show the single missed insect with a playful animation.
- In Trivia Agricola: "4 out of 5 correct! One more and you would have earned a PERFECT badge." Show the missed question with the correct answer highlighted.
- In Diagnostico de Cultivo: "Your diagnosis was 90% accurate -- the leaf spot pattern was tricky. Try again to nail it."

**Mission near-misses:**
- Daily missions at 2/3 complete at 10 PM: Push notification -- "Guardian, you completed 2 of 3 missions today. Just one more and you earn the bonus chest. You have 2 hours left."
- Weekly challenge at 85%+: "Your region identified 425 out of 500 pests this week. You are SO close to the collective goal!"

**Implementation details:**
- Define near-miss thresholds per mini-game: score >= 80% of target but < 100%.
- Near-miss screen replaces generic failure screen. Use the same celebration animation framework as `LevelUpCelebration.tsx` but with amber/orange tones instead of green.
- Track near-miss-to-retry conversion rate. Target: 60%+ retry rate on near-miss screens vs. ~25% on standard failure.

### Priority: **P1** -- High impact, moderate effort. Requires per-game threshold logic and a new "NearMissScreen" component. Can be built alongside existing mini-game improvements.

---

## 2. CASCADE / CHAIN REACTIONS

### How Candy Crush Does It

Cascades are the emotional peak of Candy Crush. When a player makes a match, candies above fall to fill the gap -- and those falling candies can accidentally create new matches, which create more falls, which create more matches. Key details:

- **Unearned rewards feel like luck**: The player made ONE move but got 4-5 chain reactions. The points multiply exponentially (2x, 3x, 4x per chain link). The screen explodes with color and sound.
- **"Tasty!", "Divine!", "Sugar Crush!"**: Escalating text callouts during chains reinforce that something extraordinary is happening.
- **End-of-level Sugar Crush**: When you clear the final objective, ALL remaining special candies detonate in sequence, creating one massive cascade. This turns every win into a spectacle.
- **Psychological mechanism**: Cascades deliver variable-ratio reinforcement (the strongest engagement schedule). The player cannot predict when a move will trigger a chain. This unpredictability creates the same dopamine pattern as slot machines but in a skill-adjacent context.
- **Design implication**: Cascades make simple games feel deep. A 3-year-old can trigger a cascade by accident. An expert can set them up intentionally. Both feel rewarded.

### Agricultural Adaptation for SmartGrow

**"Combo Reactions" -- Unexpected bonus rewards from chained good farming behaviors.**

**Combo chains in the app's core loop:**
- **Action combo**: Farmer checks sensor data (XP +10) -> notices alert -> responds to alert (XP +20) -> alert resolution triggers mini-game -> completes mini-game (XP +60) -> game score triggers bonus chest. Total: 90 XP + bonus chest from what started as a routine check. Display a running combo counter: "COMBO x4!"
- **Knowledge combo**: Farmer completes Trivia Agricola -> gets 5/5 perfect -> perfect score triggers a "Knowledge Cascade": unlock a bonus educational fact + rare cosmetic seed + XP multiplier for the next hour. Escalating callouts: "Correcto!", "Brillante!", "MAESTRO AGRICOLA!"
- **Streak combo**: Day 7 streak + league promotion in the same week + all daily missions completed = "Guardian Cascade" -- a special celebration animation where PlantaGuardiana blooms, coins rain, and a rare achievement unlocks.

**Mini-game cascades (within games):**
- In Riego Rapido: Correctly timed irrigation on 3 consecutive zones triggers a "Cascade de Agua" -- the remaining zones auto-fill with a satisfying water flow animation. Bonus XP x2.
- In Plaga o Amigo: Correctly identifying 5 insects in a row triggers "Racha de Experto" -- the next 3 insects are worth double points. Visual: green glow intensifies with each correct swipe.
- In Trivia Agricola: 3 correct answers in a row = "Cadena de Sabiduria" -- the 4th question is worth triple points. Screen pulses gold.

**Escalating text callouts (Spanish, matching the app's narrative voice):**
- Chain x2: "Bien hecho!"
- Chain x3: "Impresionante!"
- Chain x4: "COSECHA PERFECTA!"
- Chain x5+: "GUARDIAN LEGENDARIO!"

**Implementation details:**
- Create a `ComboTracker` utility in `src/lib/comboTracker.ts` that monitors sequential positive actions within a session.
- Combo timer: actions within 60 seconds of each other count toward the chain. Timer resets after 60 seconds of inactivity.
- Visual: reuse the existing celebration animation framework. Add a persistent combo counter badge on the GameHUD during active chains.
- Sound/haptic: escalating vibration pattern on mobile (100ms, 150ms, 200ms, 300ms) per chain level.

### Priority: **P1** -- Core engagement multiplier. The combo system makes routine actions feel exciting. Builds on existing XP event system (`window.dispatchEvent('sg:xp')`). Must be carefully designed to avoid race conditions noted in the Master Plan's diagnosis.

---

## 3. LEVEL MAP

### How Candy Crush Does It

The level map is Candy Crush's progression backbone. Key details:

- **Visual journey**: A winding path through themed "worlds" (Candy Town, Lemonade Lake, Chocolate Mountains). Each world has ~15 levels with a distinct visual theme.
- **Unlocking gates**: Every 15-20 levels, a gate blocks progress. Originally gates required friend invites to open (social mechanic). Now they use a 24-hour timer or payment.
- **Star ratings**: Each level can be completed with 1, 2, or 3 stars. Completionists return to perfect earlier levels.
- **Current position marker**: Your character stands on the map at your current level. You can see how far you have come and how far you can go.
- **Friends' positions visible**: Your friends appear on the map at their current levels. If a friend is 50 levels ahead, you can see their avatar far down the path.
- **Psychological mechanism**: The map externalizes progress. Abstract numbers ("Level 247") become a physical journey. The endowed progress effect (Nunes & Dreze, 2006) makes users feel they have already started the journey and cannot abandon it. The visual of unplayed levels ahead creates goal gradient acceleration.

### Agricultural Adaptation for SmartGrow

**"Camino del Guardian" -- The Guardian's Path through agricultural mastery.**

This maps directly to the Master Plan's proposal to redesign `Explorar.tsx` as a learning path. The Candy Crush level map provides the specific visual and mechanical model.

**Path structure (5 "Worlds" = agricultural domains):**

| World | Theme | Levels | Visual |
|-------|-------|--------|--------|
| 1. Tierra (Soil) | Soil preparation, composition, pH | 12-15 nodes | Brown earth tones, worms, roots |
| 2. Agua (Water) | Irrigation, humidity, water management | 12-15 nodes | Blue tones, water drops, rivers |
| 3. Plagas (Pests) | Pest identification, IPM, beneficial insects | 12-15 nodes | Green/red tones, insects, leaves |
| 4. Nutricion (Nutrition) | Fertilization, nutrient deficiency, soil health | 12-15 nodes | Purple/gold tones, minerals, chemistry |
| 5. Cosecha (Harvest) | Timing, quality assessment, post-harvest | 12-15 nodes | Gold/amber tones, ripe crops, baskets |

**Each node is one of:**
- A mini-game challenge (Riego Rapido, Plaga o Amigo, etc.)
- A Trivia Agricola question set (5 questions on the topic)
- A knowledge card (swipeable educational content -- read-to-complete)
- A boss level (a harder challenge combining skills from the current world)

**Gate mechanic (adapted -- no paywall):**
- Between worlds, a "Season Gate" requires the farmer to have a minimum streak (e.g., 7 days for World 2, 14 days for World 3). This ensures real engagement, not speed-running.
- Alternative: gates require completing a certain number of real-world actions (e.g., "Respond to 5 real alerts to unlock World 3: Plagas").

**Star rating (1-3 stars per node):**
- 1 star: Completed
- 2 stars: Completed with 80%+ score
- 3 stars: Completed with 100% score (perfect)
- Farmers can replay nodes to improve their star rating. Each replay earns reduced XP (50% of original) to prevent farming but still reward improvement.

**Map visuals:**
- Winding vertical path, scrollable, with the farmer's avatar (or PlantaGuardiana) standing at the current node.
- Completed nodes glow green with earned stars. Locked nodes are gray/foggy.
- Each world has a distinct color palette from the design system (using the brand colors from MASTER_PLAN Section 7).
- Friends' PlantaGuardianas appear at their positions on the shared map.

**Integration with existing architecture:**
- This replaces the current vague `Explorar.tsx` page.
- Each node's content is a mini-game component from `src/components/minijuegos/` or a new `KnowledgeCard` component.
- Progress is stored in the `progresion_usuario` table with a new `path_progress` JSONB column.
- Unlocking a new world triggers `LevelUpCelebration.tsx` with world-specific theming.

### Priority: **P1** -- The Master Plan already identifies redesigning Explorar as a learning path as P1. The Candy Crush level map provides the specific visual model. This is the single most important feature for transforming education from passive to active.

---

## 4. BOOSTERS

### How Candy Crush Does It

Boosters are limited-use power-ups that provide a strategic advantage on a specific level. Key details:

- **Types**: Lollipop Hammer (destroy any single candy), Color Bomb (clear all of one color), Extra Moves (+5 moves), Free Switch (swap any two candies). Each solves a different problem.
- **Earning**: Boosters are earned sparingly through gameplay: completing hard levels, daily rewards, special events, achievements. This ensures every player has some.
- **Buying**: Boosters can also be purchased with gold bars (premium currency). This is Candy Crush's primary monetization lever.
- **Selection before level**: Before starting a hard level, the game shows your available boosters and suggests using one. The friction of "using up a scarce resource" makes the decision feel weighty.
- **Psychological mechanism**: Boosters exploit the endowment effect (people overvalue what they own) and loss aversion (using a booster "costs" you something). Players hoard boosters for "really hard" levels, increasing emotional investment. When they finally use one and succeed, the relief amplifies the reward signal.
- **Key insight**: Boosters do NOT play the game for you. They give a slight edge. The player still needs skill. This preserves the sense of earned accomplishment.

### Agricultural Adaptation for SmartGrow

**"Herramientas del Guardian" -- Limited-use tools that give an edge, not a free pass.**

**Booster types for SmartGrow:**

| Booster | Effect | Earning Method | Shop Price (Coins) |
|---------|--------|---------------|-------------------|
| **Escudo de Racha** (Streak Shield) | Protects streak for 1 missed day | 1 free per week, earn from weekly challenges | 200 coins |
| **Impulso de XP** (XP Boost) | 2x XP for 1 hour | Earn from 3-star mini-game completions, daily spin | 150 coins |
| **Pista del Experto** (Expert Hint) | Reveals the correct answer on 1 Trivia question | Earn from cascade combos, achievement unlocks | 100 coins |
| **Segunda Oportunidad** (Second Chance) | Retry a failed mini-game without losing a heart | Earn from weekly challenge completion | 250 coins |
| **Lluvia de Monedas** (Coin Rain) | 2x coins for the next 3 activities | Monthly milestones, rare daily spin reward | 300 coins |
| **Vista Satelital** (Satellite View) | Unlock a bonus NDVI insight for your field | Earn at Day 14, Day 30 milestones | 500 coins |

**Design principles (from Candy Crush analysis):**
- Boosters are NEVER required. Every mini-game, mission, and challenge is completable without boosters.
- Boosters are scarce enough to feel valuable but common enough that players have 2-3 at any time.
- Before a hard mini-game, show available boosters: "This challenge is rated Difficult. Would you like to use an Expert Hint?" The pre-selection screen builds anticipation.
- Track booster usage analytics: if more than 40% of players use a booster on a specific challenge, that challenge may be too hard (see Section 8: Difficulty Curves).

**Integration with existing Tienda (`src/pages/Tienda.tsx`):**
- The Master Plan already identifies that the Tienda needs functional items alongside cosmetics. Boosters ARE the functional items.
- Create a new inventory section in the Tienda: "Herramientas" (separate from "Cosmeticos").
- Store booster inventory in `economia_usuario` with a JSONB `boosters` column: `{"streak_shield": 2, "xp_boost": 1, "expert_hint": 3, ...}`.
- Pre-game booster selection screen as a new component: `BoosterSelector.tsx`.

**Monetization note:** SmartGrow's Master Plan does not describe a premium currency. If one is introduced later, boosters would be the primary monetization vector (following Candy Crush's model). For now, all boosters are earnable through gameplay only.

### Priority: **P2** -- Important for engagement depth but requires the mini-game ecosystem and shop to be stable first. Build after the level map (Section 3) and combo system (Section 2) are in place. The Streak Shield specifically is **P1** (already identified in the Master Plan).

---

## 5. LIVES SYSTEM

### How Candy Crush Does It

The lives system is Candy Crush's session pacing mechanic. Key details:

- **5 lives maximum**. Failing a level costs 1 life.
- **Regeneration**: 1 life every 30 minutes. Full refill from zero = 2.5 hours.
- **Friend lives**: You can ask Facebook friends to send you a life. This drove Candy Crush's viral growth -- every life request was a re-engagement notification to a lapsed player.
- **Unlimited lives (premium)**: Purchasable for a time window (e.g., 2 hours of unlimited lives). Creates urgency to play intensely during the window.
- **Psychological mechanism**: Lives create artificial scarcity that paradoxically increases desire. When you run out of lives, you WANT to play more (reactance theory). The 30-minute timer creates appointment mechanics -- "I'll come back when my lives refill." The social request mechanic turns a frustration (no lives) into a social action (ask friends), converting negative emotion into viral distribution.
- **Critical insight**: Lives are NOT punishment. They are pacing. Without lives, players binge for 2 hours and burn out. With lives, they play 15 minutes, leave, think about the game for 30 minutes, and return. The game occupies more MIND-SHARE per minute of actual play.

### Agricultural Adaptation for SmartGrow

**SmartGrow already has a hearts system** (5 hearts, documented in `xpConfig.ts` and the Master Plan). The Candy Crush analysis reveals how to optimize it.

**Current state**: Hearts exist but the Master Plan notes they are introduced on Day 5 of onboarding and are primarily tied to mini-game challenges.

**Optimization based on Candy Crush insights:**

1. **Hearts only cost in mini-games and Trivia, NEVER in core farming tasks.** A farmer should NEVER be blocked from checking their field, responding to alerts, or reading sensor data because they ran out of hearts. Hearts gate entertainment/education features, not utility.

2. **Regeneration tuning**:
   - Candy Crush: 30 min per heart (calibrated for entertainment).
   - SmartGrow recommendation: **20 minutes per heart** (faster, because the app has a utility function that should not be gated too aggressively). Full refill from zero = 1 hour 40 minutes.
   - Justification: Agricultural users have narrow engagement windows (morning and evening checks). A 2.5-hour refill means a farmer who plays mini-games during their morning check might not have hearts for their evening check. 1h40m fits the morning-to-evening window better.

3. **Social lives mechanic (adapted for rural Mexico):**
   - Candy Crush used Facebook. SmartGrow should use **WhatsApp** -- the dominant messaging platform in rural Mexico.
   - "Share a heart with a fellow Guardian" -- one-tap WhatsApp message with a deep link. The receiving farmer opens the link, gets a free heart, and sees the sender's PlantaGuardiana.
   - Each farmer can send up to 3 hearts per day to friends. Each sent heart also gives the SENDER 5 coins (reciprocity incentive).
   - This is a viral growth mechanic disguised as a social generosity feature.

4. **"Heart insurance" via real farming actions:**
   - Completing a real-world farming task (responding to a genuine alert, logging an observation) restores 1 heart. This creates a feedback loop: run out of hearts playing games -> go check your actual field -> earn a heart back -> return to games.
   - This elegantly bridges the game/utility divide that the Master Plan identifies as SmartGrow's identity crisis.

5. **Full heart refill events:**
   - When a farmer reaches a new level: full heart refill + celebration.
   - When a farmer completes all 3 daily missions: +1 bonus heart (can exceed 5, up to max 7).
   - Weekly challenge completion: full heart refill.

**Implementation details:**
- Hearts are already in the type system (`src/types/gamificacion.ts`) and XP config (`src/lib/xpConfig.ts`).
- Add regeneration timer logic to `useProgresion.ts` (currently underutilized per Master Plan diagnosis).
- WhatsApp sharing: use the existing `send-whatsapp-alert` edge function infrastructure (noted in Master Plan as needing integration).
- "Heart insurance" from real tasks: hook into the alert resolution flow in `src/pages/Alerts.tsx`.

### Priority: **P1** -- The hearts system already exists but is underutilized. The optimizations above (regeneration tuning, WhatsApp sharing, heart-from-farming loop) are low-effort, high-impact improvements. The WhatsApp viral loop specifically could be a significant growth driver.

---

## 6. DAILY REWARDS

### How Candy Crush Does It

Candy Crush uses multiple daily reward systems. Key details:

- **Daily Booster Wheel**: A spin-the-wheel mechanic available once per day. Prizes range from small (500 points) to large (rare boosters). The wheel is visually rigged -- the pointer ALMOST lands on the rare prize frequently (near-miss mechanic applied to rewards).
- **Daily Challenge**: A specific level designated as today's challenge. Completing it earns a special reward not available elsewhere. Same challenge for all players (social discussion potential).
- **Streak calendar**: Consecutive daily logins fill a calendar. Each day's reward escalates. Day 7 is always the best reward. Missing a day resets the calendar.
- **Time-gated content**: Certain rewards or events only appear at specific times of day, creating appointment mechanics.
- **Psychological mechanism**: Daily rewards exploit the "sunk cost" escalation pattern. By Day 5 of a streak calendar, the player has "invested" 5 days toward the Day 7 reward. Quitting now "wastes" those 5 days. The escalating reward curve (small -> medium -> large) creates goal gradient acceleration as Day 7 approaches.

### Agricultural Adaptation for SmartGrow

SmartGrow already has a `RuletaDiaria` (Daily Spin Wheel) component. The Candy Crush analysis reveals additional daily reward layers to implement.

**Layer 1: Optimized Ruleta Diaria (already exists, needs tuning)**

Tune the spin wheel based on Candy Crush's near-miss design:
- The wheel should FREQUENTLY land 1 slot away from the best prize. This creates "SO CLOSE!" moments that drive next-day returns.
- Prize tiers:
  - Common (40% chance): 10-25 coins
  - Uncommon (30% chance): 50 coins or 1 Expert Hint
  - Rare (20% chance): 100 coins or 1 XP Boost
  - Epic (8% chance): 200 coins or 1 Streak Shield
  - Legendary (2% chance): 500 coins + rare cosmetic seed
- Visual: slow the wheel animation dramatically as it approaches a rare prize, then ticks past it to a common prize. 1 in 4 spins should trigger this near-miss animation. On the 1 in 12 spins that actually land on rare+, the celebration should be explosive.

**Layer 2: Streak Calendar (new -- builds on existing streak system)**

A 7-day visual calendar that fills as the farmer maintains their streak:
- Day 1: 10 coins
- Day 2: 20 coins
- Day 3: 1 Expert Hint
- Day 4: 50 coins
- Day 5: 1 XP Boost (2x for 1 hour)
- Day 6: 100 coins
- Day 7: Bonus Chest (150 coins + 1 Streak Shield + 1 random rare cosmetic)

The calendar resets if the streak breaks (unless a Streak Shield is used). Display the calendar prominently on MiCampoHoy so the farmer sees their progress toward Day 7 every time they open the app.

**Layer 3: Daily Agricultural Challenge (new -- ties to Trivia Agricola)**

One special challenge per day, same for all farmers:
- Could be a harder Trivia question set (7 questions instead of 5).
- Could be a mini-game with a specific target score ("Score 90%+ on today's Riego Rapido challenge").
- Reward: exclusive daily badge + 50 bonus coins.
- Shareable result grid (Wordle model) via WhatsApp.
- Creates social discussion: "Did you get today's challenge?" -- this is how Wordle became a cultural phenomenon.

**Layer 4: Time-Gated Bonuses (new)**

Agricultural time gates tied to real farming rhythms:
- **Morning Patrol Bonus** (5:00 AM - 9:00 AM): First check of the day during this window earns 1.5x XP. Encourages the morning habit anchor from the Master Plan.
- **Sunset Review Bonus** (5:00 PM - 8:00 PM): Checking field status in the evening earns bonus coins. Encourages twice-daily engagement.
- **Midnight Mission Reset**: Daily missions reset at midnight with a "New missions available!" notification. The Master Plan already specifies midnight reset.

**Implementation details:**
- `RuletaDiaria.tsx` exists -- add near-miss animation logic and rebalanced prize weights.
- New component: `StreakCalendar.tsx` -- 7-day visual grid, displayed on MiCampoHoy.
- Daily Challenge: extend the Trivia Agricola system with a "Challenge Mode" flag.
- Time-gated bonuses: add time-check logic to `useProgresion.ts` XP calculation.

### Priority: **P1** for Streak Calendar and Morning Patrol Bonus (directly support the 7-day hook and morning habit). **P2** for Ruleta tuning and Daily Challenge. **P3** for Sunset Review Bonus.

---

## 7. SOCIAL PRESSURE

### How Candy Crush Does It

Social mechanics are woven into every layer of Candy Crush. Key details:

- **Friends on the map**: Your friends' avatars appear at their current levels on the shared level map. If a friend is 50 levels ahead, their avatar is a constant visual reminder of how far you could go.
- **Passing a friend**: When you surpass a friend's level, a special animation plays: your character runs past theirs on the map. This is one of the most satisfying moments in the game.
- **Leaderboard**: Weekly score comparison among friends. Simple ranking with names and scores.
- **Life requests**: Asking friends for lives (discussed in Section 5). Every request is a push notification to a potentially lapsed player.
- **Gifting**: Sending free gifts (lives, boosters) to friends. The act of giving creates reciprocity obligation.
- **Challenge requests**: "Beat my score on Level 147!" Direct competitive challenges between friends.
- **Psychological mechanism**: Social comparison theory (Festinger, 1954) -- humans evaluate themselves by comparing to similar others. Seeing a friend ahead creates upward social comparison (aspiration). Seeing a friend behind creates downward social comparison (pride + fear of falling behind). Both motivate action. The "passing a friend" animation converts abstract competition into a visceral emotional moment.

### Agricultural Adaptation for SmartGrow

**SmartGrow already has a Leaderboard.** The Candy Crush analysis reveals deeper social layers.

**Layer 1: Friends on the Guardian's Path (Level Map integration)**

- On the Camino del Guardian (Section 3), show other farmers' PlantaGuardianas at their current positions.
- When a farmer passes a friend's position, trigger a "ADELANTASTE A [Friend]!" celebration animation. PlantaGuardiana does a victory dance.
- This requires the path to be a shared visual space, not just a personal progression. Store path positions in the leaderboard table.

**Layer 2: Regional Farming Cohorts**

Candy Crush uses Facebook friends. SmartGrow should use **geographic proximity** (much more meaningful for farmers):
- Auto-assign farmers to cohorts of 20-30 based on region (municipio, estado, or custom agricultural zone).
- Regional cohort sees each other on the leaderboard AND on the path.
- "3 guardians in your region also completed their patrol today" (already in Master Plan Day 4 onboarding).
- Regional collective challenges: "Your region must collectively respond to 100 alerts this week." Progress bar visible to all members.

**Layer 3: "Passing" Celebrations**

Direct adaptation of Candy Crush's most satisfying social mechanic:
- When a farmer's weekly XP surpasses another farmer in their league: "You just passed [Farmer Name] in the Guardian League! Keep going!"
- When a farmer's streak surpasses a friend's: "Your streak (14 days) just surpassed [Friend]'s (12 days)!"
- Push notification to both players: the passer gets celebration, the passed gets motivation ("Guardian, [Friend] just surpassed your streak. Will you reclaim your position?").

**Layer 4: WhatsApp Sharing Moments**

Every shareable moment should have a one-tap WhatsApp share button:
- Trivia Agricola daily result grid (Wordle-style colored squares)
- Weekly league ranking card ("I finished #3 in Liga Cosecha this week!")
- Achievement unlock cards
- Monthly Harvest Report summary
- "Passing a friend" celebration screenshot
- Streak milestone cards (7 days, 30 days, 100 days)

Format: auto-generated image card with SmartGrow branding + deep link. The recipient sees the card and a "Join SmartGrow" link. This is organic viral distribution.

**Layer 5: Mentor Visibility**

The Master Plan mentions Mentor Mode (P3). Candy Crush's social insight adds specificity:
- Advanced farmers appear as "Guardian Mentors" on newer farmers' paths -- a visible aspiration target.
- Mentors can send encouragement messages ("You are doing great on World 2!") that appear as PlantaGuardiana speech bubbles.
- Mentors earn XP and exclusive badges for mentoring activity.

**Implementation details:**
- Extend `useTablaClasificacion` hook to support regional cohorts (currently appears to be league-based).
- Add "passing" detection logic: compare current XP ranking against previous day's ranking. If position improved past a specific farmer, trigger celebration.
- WhatsApp sharing: generate OG-image cards server-side (edge function) or client-side (canvas/SVG). Include deep links.
- Store social graph in a new `social_connections` table or leverage existing leaderboard cohort data.

### Priority: **P2** for regional cohorts and WhatsApp sharing (high viral growth potential). **P2** for passing celebrations (high emotional impact, moderate implementation). **P3** for mentor visibility (requires Mentor Mode infrastructure).

---

## 8. DIFFICULTY CURVES

### How Candy Crush Does It

Candy Crush's difficulty curve is its most sophisticated design element. Key details:

- **Easy-Hard-Easy pattern**: Levels follow a sawtooth wave. After a hard level, the next 2-3 levels are notably easier. This prevents frustration spirals where players fail repeatedly and quit.
- **Hard levels are strategic**: King (the developer) places hard levels at specific intervals to drive booster purchases. Level 35, 65, 97, 130 are historically notorious "blocker" levels designed to have <20% first-attempt pass rates.
- **Progressive complexity introduction**: New candy types and mechanics are introduced gradually. Each new mechanic gets 3-5 easy levels to learn it, then 1-2 hard levels to test mastery, then the mechanic becomes part of the standard mix.
- **"Rescue" mechanics**: If a player fails the same level 3+ times, the game may secretly adjust difficulty (reduce the target score, add more favorable candy distributions). This is called "dynamic difficulty adjustment" or DDA.
- **Pass rate targeting**: King targets an overall first-attempt pass rate of ~40-60%. Too easy (>80%) = boring. Too hard (<20%) = frustrating. The sweet spot creates challenge without despair.
- **Psychological mechanism**: Csikszentmihalyi's Flow theory -- engagement is maximized when challenge slightly exceeds skill. The sawtooth pattern ensures players oscillate between flow (matched challenge) and mastery (easy levels where they feel powerful). The hard levels create "breakthrough" moments that are deeply memorable.

### Agricultural Adaptation for SmartGrow

**Difficulty tuning for the Camino del Guardian path and mini-games.**

**Sawtooth pattern for the Learning Path:**

```
Difficulty
  |     *           *           *
  |    / \         / \         / \
  |   /   \       /   \       /   \
  |  /     \     /     \     /     \
  | /       \   /       \   /       \
  |/         \ /         \ /         \
  +--1--2--3--4--5--6--7--8--9--10--11--12-->  Nodes
     Learn  Test Easy  Learn  Test Easy  Boss
```

**Per-world structure (12-15 nodes each):**
- Nodes 1-3: Introduction. New concept taught through easy challenges. Pass rate target: 85-95%.
- Node 4: First test. Moderate difficulty. Pass rate target: 60-70%.
- Nodes 5-6: Relief. Easy levels with the learned concept. Pass rate target: 85-90%.
- Nodes 7-9: Progressive difficulty increase. New sub-concept layered on. Pass rate target: 50-70%.
- Node 10: Hard test. Combines multiple concepts. Pass rate target: 35-50%.
- Nodes 11-12: Recovery + preparation. Moderate difficulty. Pass rate target: 70-80%.
- Node 13 (Boss): World boss. Combines everything from the world. Pass rate target: 25-40%.

**Dynamic Difficulty Adjustment (DDA) for SmartGrow:**

Adapted from Candy Crush's secret difficulty reduction:
- If a farmer fails the SAME mini-game challenge 3 times in a row:
  - Reduce the target score by 10%.
  - Add an extra 5 seconds to timed challenges.
  - In Trivia: replace the hardest question with an easier one.
  - NEVER tell the farmer the difficulty was adjusted. The sense of accomplishment must feel earned.
- If a farmer consistently scores 95%+ on a difficulty level for 5 consecutive challenges:
  - Increase difficulty: harder questions, tighter time limits, higher target scores.
  - This prevents boredom for advanced farmers.

**Difficulty parameters per mini-game:**

| Game | Easy | Medium | Hard |
|------|------|--------|------|
| **Riego Rapido** | 45 sec, 3 zones, generous timing | 35 sec, 5 zones, moderate timing | 25 sec, 7 zones, tight timing |
| **Plaga o Amigo** | 10 insects, 5 sec each, common species | 15 insects, 3.5 sec each, mixed species | 20 insects, 2.5 sec each, rare look-alikes |
| **Trivia Agricola** | 5 questions, 20 sec each, basic topics | 5 questions, 15 sec each, intermediate topics | 7 questions, 12 sec each, advanced topics |
| **Diagnostico** | 3 symptoms, clear visual cues | 5 symptoms, subtle visual cues | 7 symptoms, overlapping conditions |

**Implementation details:**
- Store per-user difficulty state in a `difficulty_profile` JSONB column on `progresion_usuario`.
- Track: consecutive failures per game, consecutive high scores, overall pass rate.
- DDA logic in a new `src/lib/difficultyEngine.ts` utility.
- Difficulty adjustments are server-side (edge function) to prevent client manipulation.
- Analytics dashboard (admin only): track pass rates per node to identify nodes that are too hard or too easy.

### Priority: **P2** -- Critical for long-term retention but requires the learning path (Section 3) to exist first. DDA specifically is **P1** for existing mini-games -- simple to implement and immediately reduces frustration-driven churn.

---

## 9. EVENT LEVELS

### How Candy Crush Does It

Time-limited events are Candy Crush's re-engagement engine. Key details:

- **Seasonal events**: Halloween, Christmas, Valentine's Day, Easter. Each has exclusive levels (15-20 levels), exclusive visual themes, and exclusive rewards (themed boosters, profile frames, badges).
- **Weekly tournaments**: Time-limited competitive events where players compete for rankings and exclusive prizes.
- **Event duration**: Typically 7-14 days. Short enough to create urgency, long enough to be completable without obsessive play.
- **Exclusive rewards**: Event rewards are ONLY available during the event. "If you don't play this week, you will NEVER get the Halloween Crown." This creates FOMO (fear of missing out).
- **Re-engagement hook**: Events are the primary mechanism for bringing back lapsed players. Push notification: "A special Halloween event has started! Play now for exclusive rewards." Even players who quit months ago return for limited events.
- **Event difficulty**: Typically easier than main game levels. The goal is participation, not frustration. 70-80% first-attempt pass rate.
- **Psychological mechanism**: Scarcity (CD6 in Octalysis). Time-limited availability makes rewards disproportionately valued. The endowment effect means players who earned an exclusive event badge value it far more than a standard badge of equal gameplay cost. Events also create shared experiences -- "Did you finish the Halloween event?" -- that build community.

### Agricultural Adaptation for SmartGrow

**"Temporadas del Guardian" -- Agricultural events tied to REAL farming seasons.**

This is where SmartGrow has a massive advantage over Candy Crush: events can be tied to REAL agricultural events, not arbitrary holidays. This creates epic meaning (Octalysis CD1) that Candy Crush cannot replicate.

**Recurring Seasonal Events (4 per year, tied to Mexican agricultural calendar):**

| Event | Timing | Theme | Duration | Exclusive Reward |
|-------|--------|-------|----------|-----------------|
| **Temporada de Siembra** (Planting Season) | March-April | Soil preparation, seed selection, planting techniques | 14 days | "Sembrador Maestro" badge + rare PlantaGuardiana seed cosmetic |
| **Temporada de Lluvia** (Rainy Season) | June-July | Water management, flood prevention, humidity control | 14 days | "Domador de Tormentas" badge + rain-themed PlantaGuardiana accessory |
| **Temporada de Cosecha** (Harvest Season) | October-November | Harvest timing, quality assessment, post-harvest handling | 14 days | "Cosechador Dorado" badge + golden PlantaGuardiana crown |
| **Temporada de Descanso** (Rest/Planning Season) | December-January | Soil recovery, crop rotation planning, equipment maintenance | 14 days | "Estratega del Campo" badge + winter PlantaGuardiana scarf |

**Event structure (per event):**
- 10 special event missions (mix of mini-games, trivia, and real-world tasks).
- Event-specific leaderboard (separate from weekly league).
- Event-specific path (short, 10-node map with event theme).
- Progressive rewards: earn event tokens by completing missions. Token thresholds unlock rewards (100 tokens = badge, 200 tokens = cosmetic, 500 tokens = rare title).
- Community goal: "All guardians must collectively complete 10,000 event missions to unlock a regional bonus." Progress bar visible to all.

**Monthly Mini-Events (12 per year, one per month):**

| Event | Theme | Duration |
|-------|-------|----------|
| **Reto del Suelo** | Soil health focus | 5 days |
| **Semana del Agua** | Water conservation | 5 days |
| **Festival de Polinizadores** | Beneficial insects | 5 days |
| **Desafio de Nutrientes** | Fertilization mastery | 5 days |
| **Carrera de Diagnostico** | Speed diagnosis competition | 3 days |
| **Torneo de Trivia** | Tournament-style trivia bracket | 3 days |
| **Dia del Guardian** | Anniversary/milestone celebration | 1 day |
| **Noche de Estrellas** | Nighttime farming (frost prevention, etc.) | 3 days |
| **Mercado Regional** | Market timing challenge | 5 days |
| **Semana de Innovacion** | New technique learning | 5 days |
| **Desafio de Cosecha** | Harvest optimization | 3 days |
| **Retrospectiva Anual** | Year-in-review + goal setting | 5 days |

**Real-world event triggers:**
- Weather events: When a regional drought warning is issued, a "Sequia Challenge" event auto-launches. Missions focus on water conservation techniques. This makes the game respond to REALITY.
- Pest outbreaks: When a regional pest alert is issued, a "Defensa de Emergencia" event launches. Missions focus on the specific pest identified.
- Market events: When crop prices spike/drop, a "Mercado del Dia" event focuses on market timing skills.

**Exclusive rewards design:**
- Event badges display a date stamp: "Cosechador Dorado -- Oct 2026". These become collectible milestones visible on the farmer's profile.
- Event cosmetics for PlantaGuardiana are ONLY available during the event. After the event ends, they cannot be purchased. This drives FOMO-based participation.
- Event titles (e.g., "Domador de Tormentas") appear next to the farmer's name in leaderboards for one month after earning.

**Lapsed player re-engagement:**
- Push notification to inactive farmers when an event starts: "Guardian, a special Temporada de Cosecha event has begun! 10 exclusive missions await. This event ends in 14 days."
- PlantaGuardiana emotional state in the notification: plant looks excited/curious.
- The first event mission is trivially easy (95%+ pass rate) to ensure returning players get an immediate success signal.

**Implementation details:**
- New table: `eventos_temporada` (id, name, type, start_date, end_date, config JSONB, rewards JSONB).
- New table: `evento_progreso_usuario` (user_id, evento_id, tokens_earned, missions_completed, rewards_claimed).
- Event manager edge function: `manage-seasonal-event` -- creates event missions, tracks community progress, distributes rewards.
- Event UI: a temporary banner on MiCampoHoy during active events. Tapping opens the event-specific path/mission list.
- Real-world event triggers: connect to weather API and pest alert databases. When thresholds are met, auto-create emergency events.

### Priority: **P2** for seasonal events (high retention impact, requires content creation pipeline). **P3** for monthly mini-events (requires mature event system). **P1** for the real-world event trigger system (unique differentiator, directly ties game to agricultural reality, supports the "Guardian del Campo" narrative).

---

## 10. INTEGRATION MATRIX

How each Candy Crush mechanic maps to SmartGrow's existing architecture:

| Candy Crush Mechanic | SmartGrow Feature | Existing Code to Leverage | New Code Required |
|---------------------|-------------------|--------------------------|-------------------|
| Near-miss | Mini-game failure screens | `src/components/minijuegos/*`, `LevelUpCelebration.tsx` | `NearMissScreen.tsx`, threshold logic per game |
| Cascades | Combo tracker | `window.dispatchEvent('sg:xp')`, XP system | `comboTracker.ts`, combo UI overlay |
| Level map | Explorar redesign | `src/pages/Explorar.tsx`, mini-game components | `CaminoDelGuardian.tsx`, path data model |
| Boosters | Tienda functional items | `src/pages/Tienda.tsx`, `useEconomia`, `useTienda` | `BoosterSelector.tsx`, booster inventory |
| Lives | Hearts optimization | `xpConfig.ts`, `useProgresion.ts`, hearts system | Regeneration timer, WhatsApp sharing |
| Daily rewards | Streak calendar + Ruleta tuning | `RuletaDiaria.tsx`, streak system | `StreakCalendar.tsx`, time-gated bonus logic |
| Social pressure | Regional cohorts + passing | `useTablaClasificacion`, Leaderboard page | Regional grouping, WhatsApp cards, passing detection |
| Difficulty curves | DDA engine | Mini-game components, path system | `difficultyEngine.ts`, per-user difficulty profile |
| Event levels | Seasonal events | `useEventosNarrativos`, event types in schema | Event manager, event path UI, real-world triggers |

---

## 11. IMPLEMENTATION ROADMAP

### Phase 1: Quick Wins (Weeks 1-2) -- P1 items with minimal new code

| # | Feature | Effort | Impact | Dependencies |
|---|---------|--------|--------|--------------|
| 1 | Hearts regeneration timer (20 min) | 2h | HIGH | `useProgresion.ts` |
| 2 | Near-miss screens for existing mini-games | 4h | HIGH | Mini-game components |
| 3 | DDA for existing mini-games (3-failure detection) | 4h | HIGH | Mini-game components |
| 4 | Morning Patrol time-gated XP bonus | 2h | MEDIUM | `useProgresion.ts` |
| 5 | Streak Calendar on MiCampoHoy | 6h | HIGH | Streak system, MiCampoHoy |
| 6 | Combo counter for sequential actions | 6h | HIGH | XP event system |

### Phase 2: Core Systems (Weeks 3-6) -- P1 items requiring new components

| # | Feature | Effort | Impact | Dependencies |
|---|---------|--------|--------|--------------|
| 7 | Camino del Guardian (Level Map) in Explorar | 20h | VERY HIGH | Mini-games, path data model |
| 8 | Booster system + BoosterSelector | 12h | HIGH | Tienda, mini-games |
| 9 | WhatsApp heart sharing + viral links | 8h | HIGH | Hearts system, edge function |
| 10 | Real-world event triggers | 10h | VERY HIGH | Weather API, pest alert data |

### Phase 3: Social & Events (Weeks 7-10) -- P2 items

| # | Feature | Effort | Impact | Dependencies |
|---|---------|--------|--------|--------------|
| 11 | Regional farming cohorts | 12h | HIGH | Leaderboard, user location |
| 12 | "Passing" celebrations | 6h | MEDIUM | Leaderboard comparison |
| 13 | WhatsApp shareable cards | 10h | HIGH | OG-image generation |
| 14 | First seasonal event (Temporada de Siembra) | 16h | VERY HIGH | Event system, path UI |
| 15 | Ruleta near-miss animation tuning | 4h | MEDIUM | RuletaDiaria.tsx |
| 16 | Daily Agricultural Challenge | 8h | HIGH | Trivia system |

### Phase 4: Polish & Depth (Weeks 11+) -- P3 items

| # | Feature | Effort | Impact | Dependencies |
|---|---------|--------|--------|--------------|
| 17 | Monthly mini-events system | 16h | MEDIUM | Event system |
| 18 | Mentor visibility on path | 8h | MEDIUM | Mentor mode, path |
| 19 | Sunset Review time-gated bonus | 2h | LOW | Time-gate system |
| 20 | Advanced DDA (dynamic per-user curve) | 10h | MEDIUM | Analytics, difficulty engine |

---

## Key Insight: What Candy Crush Teaches That Duolingo Does Not

The Master Plan heavily references Duolingo, and rightly so -- Duolingo's retention stack is the gold standard for educational gamification. But Candy Crush adds three mechanics that Duolingo underutilizes:

1. **Visceral visual spectacle.** Duolingo's celebrations are modest (confetti, checkmark). Candy Crush's cascades, Sugar Crush finales, and level-clear explosions create MOMENTS that players remember and crave. SmartGrow should make its celebrations BIGGER -- not just a toast notification, but screen-filling animations when combos chain, when streaks hit milestones, when events are completed.

2. **Difficulty as a feature, not a bug.** Duolingo tries to keep difficulty smooth. Candy Crush deliberately creates walls that players bang against -- and the breakthrough moment is the reward. SmartGrow's boss levels on the Guardian's Path should be genuinely hard. Failure is not a problem; it is the setup for a future triumph.

3. **Scarcity drives value.** Duolingo's rewards are mostly abundant (XP is infinite, gems are plentiful). Candy Crush's boosters, lives, and event-exclusive rewards are deliberately scarce. SmartGrow should make certain rewards RARE -- event-exclusive badges, limited cosmetics, scarce boosters. When everything is abundant, nothing feels special.

The ideal SmartGrow combines Duolingo's retention stack with Candy Crush's emotional intensity. The former keeps farmers coming back. The latter makes them FEEL something when they do.
