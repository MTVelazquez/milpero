# SmartGrow Ethics Audit Report

> Agent: X8 -- Ethics Auditor
> Date: 2026-03-31
> Scope: All gamification mechanics documented in `MASTER_PLAN.md`, `REGISTRY_PAGES.md`, `CONTENT_NARRATIVA.md`, and source code (`plantaEmotionEngine.ts`, `xpConfig.ts`)
> Framework: Ethical gamification principles applied to vulnerable agricultural populations in rural Mexico

---

## Table of Contents

1. [Dark Pattern Analysis](#1-dark-pattern-analysis)
2. [Vulnerable User Protection](#2-vulnerable-user-protection)
3. [Data Ethics](#3-data-ethics)
4. [Agricultural Safety](#4-agricultural-safety)
5. [Findings Summary Table](#5-findings-summary-table)
6. [Ethical Gamification Manifesto](#6-ethical-gamification-manifesto)

---

## 1. DARK PATTERN ANALYSIS

### 1.1 Streak System

**Mechanic**: Consecutive days of activity. Flame icon grows at 7, 30, 100 days. Streak freeze available (1 free per week, more purchasable with coins).

**Verdict**: WARNING

**Concerns**:
- The streak is the backbone of the retention stack. The Master Plan explicitly states: "Streak makes you open the app daily" and users with 7+ day streaks are "3.6x more likely to stay." This is effective -- but effectiveness and ethics are different questions.
- A farmer who is sick, injured, dealing with a family emergency, or simply in a region that lost connectivity for 48 hours will lose their streak. The plan offers 1 free streak freeze per week, which is a positive mitigation. However, additional freezes cost coins, which means farmers under financial or time stress are penalized more.
- The 7-day onboarding (Section 5 of Master Plan) frames Day 7 as a make-or-break moment: "93% of guardians who reach this point continue for a full season." This statistic, if shown to users, creates social pressure to maintain the streak at all costs.
- The Stage 4 notification ("Tu racha de {days} dias esta en peligro. Si no entras hoy, se pierde.") directly weaponizes loss aversion against a user who may have legitimate reasons for absence.

**Proposed Fixes**:
1. CRITICAL: Implement an automatic "Pause Mode" that detects 48+ hours of zero connectivity (no network pings) and automatically freezes the streak with a message: "We noticed you were offline. Your streak is safe." Rural Mexico has documented connectivity gaps.
2. CRITICAL: Provide 2 free streak freezes per week instead of 1. Farmers deal with weather emergencies, market days, and family obligations that a language learner does not.
3. WARNING: Never show the "93% of guardians" statistic to users. Internal metrics should remain internal.
4. SUGGESTION: Add a "Sick Day" button in settings that pauses all streak and mission timers for 1-7 days without requiring coins. No questions asked.

---

### 1.2 Hearts / Lives System

**Mechanic**: 5 Guardian Hearts. Making mistakes in challenges costs a heart. Hearts regenerate over time. Introduced on Day 5 of onboarding.

**Verdict**: CRITICAL

**Concerns**:
- The Alerts page (`/alerts`) is described as "Alert management + mini-game launcher. Defend the field mechanic." If hearts are required to interact with alerts, and a farmer runs out of hearts, they could be locked out of CRITICAL farm alerts (pest detection, irrigation failures, NDVI anomalies).
- The `plantaEmotionEngine.ts` shows that when `corazones === 0`, the PlantaGuardiana becomes "triste" (sad), and speaks: "Me siento debil... resuelve alertas." This creates a guilt loop: the user lost hearts, so the plant is sad, which emotionally pressures the user, but the user cannot resolve alerts without hearts. This is a textbook dark pattern.
- The `CONTENT_NARRATIVA.md` inactivity message "Me siento marchita... sin corazones y sin ti, es muy dificil" explicitly ties the plant's suffering to the hearts mechanic AND the user's absence simultaneously. Double guilt.
- Hearts regenerate over time, but farmers operate on agricultural time, not game time. A pest outbreak does not wait for heart regeneration.

**Proposed Fixes**:
1. CRITICAL: Hearts must NEVER gate access to real agricultural alerts. Alerts (`/alerts` page) must be fully accessible regardless of heart count. Hearts should only apply to educational mini-games and trivia -- never to real-time field data.
2. CRITICAL: Change the PlantaGuardiana's zero-hearts message from "Me siento debil... resuelve alertas" to something that does not link the plant's emotional state to a resource scarcity the user cannot immediately solve. For example: "Estamos aprendiendo juntos. Tus corazones se recuperan pronto."
3. CRITICAL: Remove the narrative line "Me siento marchita... sin corazones y sin ti, es muy dificil." Tying emotional guilt to both hearts AND absence is manipulative double-binding.
4. WARNING: Display a clear message when hearts are low: "Your alerts and field data are always available. Hearts only affect practice games."

---

### 1.3 Leaderboard / Leagues

**Mechanic**: 30 farmers in a cohort. Weekly XP ranking. Top 10 promote, bottom 5 demote. 10 tiers from Semilla to Leyenda. Activity-based matchmaking.

**Verdict**: WARNING

**Concerns**:
- The promotion/demotion mechanic (top 10 promote, bottom 5 demote) creates a zero-sum dynamic. In agricultural communities, farmers frequently rely on each other for knowledge sharing, equipment lending, seed exchanges, and collective water management. A competitive leaderboard could erode the collaborative social fabric that makes smallholder farming viable.
- The Master Plan references "end-of-week surges" as a positive retention signal. But for farmers, an "end-of-week surge" means spending time on the app instead of on their actual fields during a critical period.
- Demotion triggers loss aversion. A farmer who was in "Hoja" tier and drops to "Tallo" may feel shame or frustration. In tight-knit rural communities where neighbors know each other, leaderboard rank could become social currency that damages relationships.
- The plan acknowledges the need for "activity-based matchmaking" (Phase 3.1), which is a good mitigation -- but it is scheduled for Weeks 6-7, meaning the initial launch will have unmatched cohorts where a farmer with sensors and connectivity competes against one without.

**Proposed Fixes**:
1. WARNING: Add a cooperative mode alongside the competitive mode. Weekly cooperative challenges ("Your region must collectively identify 1,000 pests") already exist in the plan (Phase 3.2) but are scheduled AFTER the competitive leaderboard. Reverse this order -- launch cooperative first, competitive second.
2. WARNING: Make demotion invisible or opt-in. Show promotion celebrations but do not notify users when they drop a tier. Duolingo can afford demotion anxiety because the stakes are abstract; for farmers whose identity is tied to their competence, demotion is personal.
3. SUGGESTION: Rename leaderboard tiers to avoid hierarchy language. "Semilla" to "Leyenda" implies a value judgment. Consider framing tiers as seasonal cycles (Siembra, Germinacion, Crecimiento, Floracion, Cosecha) where all stages are equally necessary.
4. SUGGESTION: Add a "Neighborly" badge category that rewards collaboration: sharing alerts with neighbors, commenting on community posts, participating in cooperative challenges. Make collaboration as visible as competition.

---

### 1.4 FOMO Mechanics

**Mechanic**: Limited-time seasonal challenges, Weekend Mystery Briefing ("Saturday morning briefing contains an unexpected element"), Variable Discovery (1 in 5 checks reveals bonus), daily spin wheel (RuletaDiaria), daily Wordle-style quiz.

**Verdict**: WARNING

**Concerns**:
- The Variable Discovery system (1 in 5 routine checks reveals an educational insight or bonus reward) is described as leveraging "variable ratio reinforcement -- the highest-engagement schedule (Skinner)." The Master Plan explicitly names it as creating "dopamine spikes at anticipation, not receipt." This is the same mechanism that makes slot machines addictive. Applied to farmers checking their field data, it turns a practical agricultural tool into a slot machine wrapper.
- Seasonal challenges with "exclusive badges" create artificial scarcity. A farmer who misses planting season challenges because they were dealing with a drought gets no second chance.
- The Weekend Mystery Briefing is designed to "create anticipation for Saturdays." Saturdays in rural Mexico are often market days (tianguis) -- the busiest and most economically important day of the week for many farmers. Creating app anticipation on this specific day is poorly timed.
- The daily Trivia Agricola (Wordle-style) resets daily. Missing a day means missing content that "all users" shared. This creates social exclusion for farmers with intermittent connectivity.

**Proposed Fixes**:
1. WARNING: Make seasonal challenge badges earnable in the NEXT season cycle too, at reduced XP. "You missed the Planting Season 2026 challenge? Complete it in Planting Season 2027 for the badge." No content should be permanently exclusive.
2. WARNING: Change the Weekend Mystery Briefing to a flexible "Weekly Discovery" that triggers on the user's LEAST busy day (detected by usage patterns), not a fixed Saturday.
3. SUGGESTION: For the Variable Discovery system, ensure the "bonus" content is always educational or agriculturally useful -- never purely cosmetic or competitive. The variable reward should teach something, not just trigger dopamine.
4. SUGGESTION: Allow Trivia Agricola answers to be submitted within a 48-hour window instead of a single day, accommodating connectivity gaps.

---

### 1.5 Loss Aversion -- PlantaGuardiana Wilting

**Mechanic**: PlantaGuardiana's emotion changes based on engagement. When the user is inactive, the plant becomes sad, worried, and eventually "marchita" (wilted). The plant speaks in first person expressing loneliness and suffering.

**Verdict**: CRITICAL

**Concerns**:
- The PlantaGuardiana is described as "the emotional mirror of the user's real-world farming behavior" and compared to a Tamagotchi. But Tamagotchis were toys. SmartGrow targets working farmers, including older adults with low digital literacy who may develop genuine emotional attachment to the virtual plant without fully understanding the manipulation mechanic.
- The `plantaEmotionEngine.ts` maps `corazones === 0` directly to the "triste" (sad) state. The plant's happiness is literally coded to depend on a game resource, not on the farmer's actual field health. A farmer with a thriving real field but zero hearts sees a sad virtual plant. This is a false emotional signal.
- The CONTENT_NARRATIVA.md inactivity messages escalate guilt:
  - "Guardian, te necesito. No puedo sola. Ven a ayudarme."
  - "{nombrePlanta} esta aferrandose a tu racha: 'No dejes que se pierda todo lo que construimos.'"
  - "Tu planta se esta marchitando... Todavia puedes volver."
  - "{nombrePlanta} ya no se mueve mucho. Te esta esperando, pero cada dia le cuesta mas."
- These messages anthropomorphize the plant to create a dependent relationship. The plant "cannot survive alone," "is holding on," and is "waiting for you." For a 55-year-old farmer who named their plant after a grandchild, this is not a game mechanic -- it is emotional manipulation.
- The Master Plan describes this as following the "Forest app principle of metaphor alignment." But Forest's tree dies when you USE your phone (discouraging distraction). SmartGrow's plant dies when you do NOT use the phone (encouraging screen time). The metaphor is inverted: Forest aligns with the user's goal; SmartGrow opposes it.

**Proposed Fixes**:
1. CRITICAL: The plant should NEVER visually degrade below a "neutral" state due to inactivity alone. Wilting should only occur if the user's REAL field has problems (active unresolved alerts). This aligns the metaphor: plant health = field health, not plant health = app engagement.
2. CRITICAL: Remove all first-person guilt language from the plant. Replace "No puedo sola" and "Te necesito" with neutral observations: "Tu campo tiene {n} alertas pendientes" or "Cuando quieras, aqui esta tu reporte." The plant should inform, not guilt-trip.
3. CRITICAL: Add a setting: "PlantaGuardiana personality: Amigable / Informativa / Silenciosa." Let users choose how emotionally expressive the plant is. Default to "Informativa" for new users over 50.
4. WARNING: Decouple the plant's visual state from the hearts counter. A zero-hearts state should show the plant in "resting" mode, not "sad" mode. Reserve sadness for actual agricultural problems.

---

### 1.6 Notification Escalation (5-Stage System)

**Mechanic**: 5 stages of notifications that escalate in emotional intensity as the user becomes inactive. Stage 3+ uses the PlantaGuardiana as the speaker. Stage 5 uses wilting/abandonment language after 72+ hours.

**Verdict**: CRITICAL

**Concerns**:
- Stage 3 (24 hours inactive): "{nombrePlanta} te extrana. 'Guardian, mi tierra se siente sola sin ti.'" -- The plant claims loneliness after ONE DAY. A farmer who took a single day off to attend a wedding, go to the doctor, or travel to town for supplies is told their virtual plant is lonely.
- Stage 4 (48 hours): "{days} dias de esfuerzo a punto de perderse. Abre la app 1 minuto y salva tu racha." -- This explicitly says "open the app for 1 minute," revealing that the notification is not about agriculture but about engagement metrics. A farmer reading this understands they are being asked to perform a hollow action.
- Stage 5 (72 hours): "Vamos a dejar de mandarte mensajes. Pero tu campo y {nombrePlanta} siempre van a estar aqui cuando quieras volver." -- This is the "breakup message" pattern. It mimics the language of a relationship ending. For vulnerable users, this can create genuine distress.
- The Master Plan states: "Loss-framed messages outperform gain-framed by 2x." The system is explicitly designed to use loss framing because it is more effective at manipulation, not because it is better for the user.
- The CONTENT_NARRATIVA.md notes Stage 5 should use "tono de perdida, no de culpa." The intention is good, but the actual copy ("Tu planta se esta marchitando") IS guilt, regardless of the stated intention. Loss and guilt are indistinguishable to the recipient.

**Proposed Fixes**:
1. CRITICAL: Stage 3 should trigger at 48 hours, not 24 hours. One day of inactivity is NORMAL for a farmer. Move the entire escalation timeline: Stage 3 at 48h, Stage 4 at 96h, Stage 5 at 168h (1 week).
2. CRITICAL: Replace all anthropomorphic plant speech in notifications with field-data-based messages. Instead of "{nombrePlanta} te extrana," send "Tu campo tiene 2 nuevas alertas desde tu ultima visita." Real information, not emotional manipulation.
3. CRITICAL: Add a hard cap: maximum 1 notification per day per stage. The current plan has 5 variations per stage but no frequency limit. A farmer should never receive more than 1 re-engagement notification in 24 hours.
4. CRITICAL: Stage 5 must offer a clear opt-out: "Deseas pausar las notificaciones?" with a one-tap button in the notification itself. Do not make the user open the app to stop notifications.
5. WARNING: Remove the "breakup message" variant ("Vamos a dejar de mandarte mensajes"). This is a manipulation tactic borrowed from email marketing. Simply stop sending notifications after Stage 5 without performative farewell.

---

### 1.7 Daily Login Rewards / RuletaDiaria

**Mechanic**: Daily spin wheel with variable rewards (25-100 XP, 10-50 coins, +1 heart, 24h shield). XP for `login_diario`: 5 XP.

**Verdict**: WARNING

**Concerns**:
- The daily spin wheel is a literal slot machine mechanic. The variable reward pool (`RULETA_PREMIOS` in `xpConfig.ts`) has 8 outcomes with different values, creating the same intermittent reinforcement schedule as a casino game.
- The 5 XP for daily login rewards engagement with no agricultural value. It trains users to open the app even when they have nothing to check.
- Combined with the streak system, a farmer feels obligated to log in daily to: (1) maintain streak, (2) spin the wheel, (3) complete 3 daily missions, (4) keep the plant happy. Each mechanic alone is manageable; stacked together, they create a coercive obligation loop.

**Proposed Fixes**:
1. WARNING: Replace the spin wheel with a "Daily Field Report" that delivers a guaranteed useful insight (weather forecast, crop tip, alert summary) alongside a small reward. The reward is the information; the XP is secondary.
2. WARNING: Remove the `login_diario` 5 XP or tie it to a meaningful action (viewing the morning briefing counts as login, not just opening the app).
3. SUGGESTION: If the spin wheel is kept, show all possible outcomes and their probabilities upfront. Transparency about randomness distinguishes a reward from a gamble.

---

### 1.8 Coin Economy

**Mechanic**: Coins earned from mini-games (3-15 per game) and missions (5 per mission). Spent on streak freezes, XP boosts, PlantaGuardiana cosmetics, rare seeds. The Tienda sells functional items alongside cosmetics.

**Verdict**: WARNING

**Concerns**:
- The Master Plan says the Tienda should sell "functional items: streak freezes, XP boosts, rare seeds" and "ensure nothing pay-to-win. Never gate utility behind purchase." This is the right principle, but it contradicts itself: streak freezes ARE utility. If the primary way to earn coins is mini-games, and the primary use of coins is streak protection, then the economy creates a treadmill: play games to earn coins to protect your streak to maintain your rank to stay motivated to play games.
- The `BIZ_REVENUE.md` file (found during search) mentions "gema spending" and "$50-$100 MXN/month in gema spend on top of subscription." If gemas (premium currency) can buy streak freezes, then streak protection becomes pay-to-win for wealthier farmers.
- XP boosts purchasable with coins create a two-tier system: farmers who play more mini-games earn more coins, buy more XP boosts, level up faster, rank higher on leaderboards. This compounds advantage and penalizes farmers who use the app primarily for its agricultural utility rather than its game features.

**Proposed Fixes**:
1. WARNING: Streak freezes should be free (2 per week, as recommended in Section 1.1). Remove them from the coin economy entirely. Streak protection should not be a commodity.
2. WARNING: XP boosts should not exist, or should only apply to educational content (mini-games, trivia), not to agricultural actions (resolving alerts, visiting parcels). Boosting XP for "resolver_alerta" means a paying user gets more credit for the same real action.
3. SUGGESTION: If premium currency (gemas) exists, it must NEVER buy anything that affects leaderboard ranking. Cosmetics only. This is a hard line.
4. SUGGESTION: Publish the full coin economy (earn rates, prices) transparently in the app. Hidden economies breed distrust.

---

## 2. VULNERABLE USER PROTECTION

### 2.1 Older Users (50+) with Low Digital Literacy

**Severity**: CRITICAL

**Concerns**:
- The gamification system assumes familiarity with game conventions (hearts, XP, streaks, leaderboards, spin wheels). A 55-year-old farmer in Jalisco who has never played Duolingo or Candy Crush will not intuitively understand what "5 Guardian Hearts" means or why a number goes up when they tap things.
- The onboarding introduces hearts on Day 5 with: "You now have 5 Guardian Hearts. They protect your learning." This explanation is abstract. What does "protect your learning" mean concretely?
- The PlantaGuardiana speaks in emotional, personified language. Older users with limited digital experience may not distinguish between "my real field has a problem" and "my virtual plant is sad." This confusion could cause real anxiety.
- The 5-level system (Novato through Maestro) and 10-tier league system (Semilla through Leyenda) create 50 possible combinations of status. This is cognitively overwhelming for users who struggle with smartphone basics.

**Proposed Fixes**:
1. CRITICAL: Add a "Modo Agricultor" (Farmer Mode) toggle in onboarding. This mode: hides hearts, hides leaderboards, hides the coin economy, keeps the PlantaGuardiana as a simple status indicator (healthy/warning/alert), reduces notifications to Stage 1 and Stage 2 only (informational, never emotional). Users can switch to full game mode later.
2. CRITICAL: All game concepts must be explained with agricultural metaphors on first encounter. Hearts: "Tienes 5 oportunidades para practicar. Si te equivocas, usas una. Se recuperan como la lluvia -- con el tiempo." Not "they protect your learning."
3. WARNING: Use larger touch targets (minimum 52px, currently specced at 44px minimum) for users over 50. The current 44px minimum is adequate for younger users but marginal for older hands.
4. WARNING: Provide a phone-based onboarding option: a WhatsApp number where a human (or AI) can explain the app in conversational Spanish. Many older farmers learn better through dialogue than through UI tutorials.

### 2.2 Farmers Under Financial Stress

**Severity**: WARNING

**Concerns**:
- The Tienda (shop) and premium currency system could exploit farmers who are already financially stressed. The BIZ_REVENUE.md targets "$50-$100 MXN/month in gema spend on top of subscription." For a subsistence farmer, $100 MXN is a significant amount.
- Subscription pricing is offered at a "discount for first 3 months: $199/mo instead of $299/mo." This is a standard acquisition tactic, but the price increase from $199 to $299 after 3 months could catch financially stressed users off guard.
- The coin economy creates perceived value in virtual items (streak freezes, cosmetics). Farmers who have invested weeks of effort into their streak may feel compelled to spend real money on streak protection when free freezes run out.

**Proposed Fixes**:
1. WARNING: Implement a spending cap notification: "Has gastado $X este mes en SmartGrow. Quieres establecer un limite?" Triggered after any purchase.
2. WARNING: Make the subscription price change from $199 to $299 extremely visible: a countdown banner in-app for the 2 weeks before the change, not just a small-print clause.
3. SUGGESTION: Offer a "community plan" where a cooperative or ejido can share a single subscription across multiple farmers at a group rate. This aligns with how rural Mexican agriculture actually works.
4. SUGGESTION: Ensure the free tier provides 100% of agricultural utility (alerts, field data, AI recommendations). Gamification features can be premium; safety-critical features cannot.

### 2.3 Users in Areas with Poor Connectivity

**Severity**: CRITICAL

**Concerns**:
- The Master Plan acknowledges this issue (Phase 5: Offline-first caching, WhatsApp/SMS fallback) but schedules it for Weeks 11-12 -- the LAST phase. This means the app will launch without connectivity resilience, and the streak/hearts/missions systems will punish users who lose signal.
- A farmer in rural Oaxaca with intermittent 2G connectivity will: lose their streak because they could not log in, miss daily missions that expire at midnight, see their PlantaGuardiana become sad/wilted, receive Stage 3-5 guilt notifications when they regain connectivity, and potentially miss REAL agricultural alerts.
- The entire gamification stack assumes daily online access. This is not the reality for a significant portion of the target market.

**Proposed Fixes**:
1. CRITICAL: Move offline-first caching (Phase 5.1) to Phase 0. It is not a "resilience" feature -- it is a basic requirement for the target market. The app should not launch without it.
2. CRITICAL: Implement automatic streak preservation during detected connectivity gaps (see Section 1.1, Fix 1).
3. CRITICAL: Daily missions must not expire if the user was offline. Queue them and present them when the user reconnects.
4. WARNING: The WhatsApp/SMS critical alert system (Phase 5.2, 5.3) must also be moved to Phase 1. If a pest alert fires while the farmer has no data connection, the alert must still reach them.

### 2.4 Users Making Real Farming Decisions Based on Gamified Feedback

**Severity**: CRITICAL

**Concerns**:
- The mini-game "Diagnostico de Cultivo" (Crop Doctor) teaches visual diagnosis of crop problems. A farmer who "levels up" in this mini-game might overestimate their diagnostic ability and skip consulting an actual agronomist.
- The AI assistant (CampoAI at `/campo-ai`) provides recommendations. The Master Plan does not mention any disclaimer that AI recommendations are suggestions, not professional advice.
- The Savings Tracker (Phase 4.2) claims: "This month you saved approximately 3,200 liters of water by following irrigation recommendations." If the irrigation recommendation was wrong and the farmer followed it because the app said so, the app bears partial responsibility for crop damage.
- The Morning Briefing includes "one recommended action." If that action is "irrigate today" and the farmer irrigates based on the app but conditions were actually wrong for irrigation, the gamification system rewarded an action that damaged their crops.

**Proposed Fixes**:
1. CRITICAL: Every AI recommendation must display: "Sugerencia de SmartGrow. Consulta con tu tecnico agricola antes de tomar decisiones importantes." This must be non-dismissable and visually prominent.
2. CRITICAL: The Savings Tracker must use language like "estimado" and include a disclaimer: "Este calculo es aproximado y no sustituye un analisis profesional."
3. CRITICAL: Mini-game score should NEVER be presented as a competency certification. Add a disclaimer: "Este juego es educativo. Para diagnosticar problemas reales en tu campo, consulta a un especialista."
4. WARNING: The Morning Briefing's "recommended action" should distinguish between low-risk actions ("Review your alerts") and high-risk actions ("Consider irrigating"). High-risk actions must include: "Verifica las condiciones de tu campo antes de actuar."

---

## 3. DATA ETHICS

### 3.1 What Data Is Collected

Based on the database schema (7+ gamification tables with RLS), hooks, and edge functions:

| Data Category | Examples | Sensitivity |
|---------------|----------|-------------|
| Field data | Parcel locations, NDVI maps, soil moisture, crop types | HIGH -- reveals farm operations |
| Behavioral data | Login times, streak length, mission completion, mini-game scores, notification responses | MEDIUM -- reveals daily habits |
| Financial data | Subscription status, in-app purchases, (planned) cost tracking via Finances page | HIGH -- reveals economic status |
| AI interaction data | CampoAI conversations, queries, recommendations followed | HIGH -- reveals decision-making |
| Social data | Leaderboard position, league tier, achievements, shared reports | LOW-MEDIUM |
| Location data | Parcel GPS coordinates, "farmers near you" social proof | HIGH -- precise location |
| Device data | Connectivity status, notification preferences, device type | LOW |

### 3.2 Transparency Concerns

**Severity**: WARNING

- The Privacy page (`/privacy`) exists and is classified as KEEP. However, there is no evidence in the codebase that it explains gamification-specific data collection (behavioral tracking, engagement scoring, notification escalation triggers).
- The notification escalation system implicitly tracks inactivity duration (24h, 48h, 72h thresholds). Users are likely unaware that their absence is being measured and categorized.
- The leaderboard system tracks relative performance. Users may not understand that their farming activity is being compared to 29 other farmers.
- The Variable Discovery system (1 in 5 checks reveals bonus content) tracks which checks a user performs and selectively withholds or delivers rewards. This is a form of behavioral experimentation that should be disclosed.

**Proposed Fixes**:
1. WARNING: Add a "Que datos recopilamos" section to the Privacy page that explains in plain Spanish (not legal jargon) what behavioral data the gamification system tracks.
2. WARNING: Add a data dashboard in Settings where users can see what SmartGrow knows about them: streak history, engagement score, league placement history, notification escalation stage.
3. SUGGESTION: Implement a "data export" feature so farmers own their field data (NDVI history, alert logs, crop records) and can take it to another platform.

### 3.3 Could Farmer Data Be Used Against Them?

**Severity**: CRITICAL

**Concerns**:
- SmartGrow collects precise parcel location, crop health (NDVI), irrigation patterns, pest alerts, financial data, and AI-recommended actions. This dataset is extremely valuable to:
  - **Insurance companies**: A farmer's alert response time, streak breaks (indicating neglect), and NDVI decline patterns could be used to deny crop insurance claims ("the data shows you didn't irrigate for 3 days during the dry period").
  - **Lenders/banks**: Engagement data could be used as a proxy for farmer reliability. A farmer with a broken streak might be scored as "less reliable" for agricultural loans.
  - **Land buyers/speculators**: Parcel location + NDVI data reveals which land is productive and which is struggling.
  - **Government agencies**: Compliance data (did the farmer follow water usage recommendations?) could be used for subsidy eligibility.
- The current codebase has RLS (Row Level Security) policies on all tables, which protects user-to-user data access. But there is no documented policy preventing SmartGrow (the company) from sharing aggregated or individual data with third parties.

**Proposed Fixes**:
1. CRITICAL: Implement a legally binding data pledge: "SmartGrow nunca compartira datos individuales de parcela, cultivo, o actividad con aseguradoras, bancos, compradores de tierra, o agencias gubernamentales sin consentimiento explicito y por escrito del agricultor."
2. CRITICAL: Anonymize all data used for leaderboards and social features. Neighbors should see league rankings but not each other's NDVI data, alert history, or financial information.
3. CRITICAL: If SmartGrow ever considers selling data or providing it to partners, implement a SEPARATE opt-in consent flow (not buried in terms of service). Mexico's LFPDPPP (Ley Federal de Proteccion de Datos Personales en Posesion de los Particulares) requires explicit consent for data sharing with third parties.
4. WARNING: Implement data retention limits. Gamification behavioral data (login times, notification responses) should be deleted after 12 months. Field data (NDVI, alerts) should be retained only as long as the user has an active account.

### 3.4 Mexican Data Protection Compliance (LFPDPPP)

**Severity**: WARNING

**Concerns**:
- Mexico's LFPDPPP requires: a privacy notice (aviso de privacidad) before data collection, explicit consent for sensitive data, the right to access/rectify/cancel/oppose data processing (ARCO rights), and notification of data breaches.
- The app collects location data (parcels), financial data (planned Finances page, in-app purchases), and health-adjacent data (engagement patterns that could reveal mental health states through inactivity patterns). Some of this may qualify as sensitive data under LFPDPPP.
- There is no evidence in the codebase of an ARCO rights mechanism (how does a farmer request deletion of their data?).

**Proposed Fixes**:
1. WARNING: Implement ARCO rights in Settings: "Solicitar acceso a mis datos," "Solicitar eliminacion de mi cuenta y datos," "Revocar consentimiento para notificaciones." These must be functional, not just links to an email address.
2. WARNING: The aviso de privacidad must be presented BEFORE account creation (during onboarding Day 0), not just available at `/privacy`.
3. SUGGESTION: Appoint a "Responsable de datos" (data controller) and display their contact information in the app. Required by LFPDPPP for businesses processing personal data.

---

## 4. AGRICULTURAL SAFETY

### 4.1 Rushing Agricultural Actions for XP

**Severity**: WARNING

**Concerns**:
- `resolver_alerta` grants 15 XP. `completar_tarea` grants 20 XP. If a farmer is 10 XP away from leveling up, they may rush to resolve an alert (mark it as handled) without actually addressing the underlying issue.
- The 3 daily missions system creates time pressure (missions reset at midnight). A farmer might irrigate at 11 PM to complete a mission rather than irrigating at the optimal agricultural time the next morning.
- The Master Plan's "near-miss feedback" (Phase 2.5: "You scored 85. Bonus unlocks at 90! So close!") encourages retrying immediately. In mini-games this is fine, but if applied to real agricultural tasks, it could encourage over-action (fertilizing again when once was sufficient).

**Proposed Fixes**:
1. WARNING: Add a confirmation step for alert resolution: "Has resuelto esta alerta en tu campo? Marcarla como resuelta sin atenderla puede afectar la salud de tus cultivos." Do not make it a single-tap XP action.
2. WARNING: Daily missions should not include time-sensitive agricultural actions. "Check your alerts" is fine. "Irrigate today" is dangerous as a daily mission because it might not be the right day to irrigate.
3. SUGGESTION: XP for agricultural actions should be delayed by 24 hours with a confirmation: "Ayer marcaste una alerta como resuelta. Se resolvio el problema? Si / No." This prevents drive-by XP farming.

### 4.2 Competitive Pressure Overriding Agricultural Timing

**Severity**: WARNING

**Concerns**:
- League rankings are based on weekly XP. A farmer who irrigates optimally (perhaps only 2-3 times per week) earns less XP than a farmer who checks every alert, plays every mini-game, and completes every mission daily. The leaderboard rewards app engagement, not agricultural competence.
- The weekly challenge example ("Respond to all alerts within 2 hours this week") rewards speed over correctness. Some alerts require investigation before response. A farmer rushing to respond within 2 hours to maintain their challenge progress may make hasty decisions.
- Seasonal competitions "with real agricultural relevance" are mentioned but not defined. If a planting-season competition rewards most-parcels-planted, it could incentivize planting more than is sustainable.

**Proposed Fixes**:
1. WARNING: Leaderboard XP should weight agricultural outcomes MORE than engagement actions. Resolving an alert that leads to improved NDVI in the following week should be worth 5x more than playing a mini-game. Reward results, not activity.
2. WARNING: Remove time-based challenge conditions ("respond within 2 hours"). Replace with quality-based conditions: "Respond to all alerts this week" (no time pressure).
3. SUGGESTION: Create an "Agricultural Wisdom" score that is separate from XP. This score reflects real outcomes (NDVI trends, successful alert resolution, seasonal yield estimates). Display it alongside the XP leaderboard so farmers can see who is actually farming well, not just who is gaming well.

### 4.3 AI Recommendations Not Labeled as Suggestions

**Severity**: CRITICAL

**Concerns**:
- The Morning Briefing includes "one recommended action." The Master Plan describes this as a push notification: "Good morning, Guardian. Your field report is ready." The notification leads to a screen showing weather, field health, and a recommended action.
- The CampoAI assistant provides conversational agricultural advice. There is no documented disclaimer system.
- The "Diagnostico de Cultivo" mini-game trains pattern recognition for crop diseases. A farmer who "masters" this game in-app may believe they can diagnose real diseases, skipping lab tests or expert consultation.
- The Savings Tracker quantifies financial impact: "You saved 3,200 liters of water (MX$480)." These numbers, if inaccurate, could influence real financial decisions (e.g., a farmer uses the "savings" as justification for another expenditure).

**Proposed Fixes**:
1. CRITICAL: Implement a universal disclaimer component that appears on every AI-generated recommendation, every Morning Briefing action, and every Savings Tracker estimate. Text: "Estimacion automatica. No sustituye el consejo de un tecnico agricola profesional."
2. CRITICAL: CampoAI must prefix every response with its confidence level: "Alta confianza / Media confianza / Baja confianza." Low-confidence recommendations must include: "Te recomendamos consultar con un experto."
3. WARNING: Mini-game completion screens should never say "Eres experto en diagnostico" or similar competency claims. Use: "Estas aprendiendo. Sigue practicando y consultando con profesionales."

---

## 5. FINDINGS SUMMARY TABLE

| # | Severity | Mechanic | Concern | Section |
|---|----------|----------|---------|---------|
| 1 | CRITICAL | Hearts/Lives | Hearts could gate access to real agricultural alerts | 1.2 |
| 2 | CRITICAL | PlantaGuardiana wilting | Guilt-trip messaging targets vulnerable users; plant sadness tied to game resource, not field health | 1.5 |
| 3 | CRITICAL | Notification escalation | 24h trigger too aggressive; anthropomorphic guilt; no easy opt-out at Stage 5 | 1.6 |
| 4 | CRITICAL | Connectivity gap | Offline-first scheduled last; entire gamification stack punishes connectivity loss | 2.3 |
| 5 | CRITICAL | AI recommendations | No disclaimers on Morning Briefing actions, CampoAI, Savings Tracker, or mini-game "competency" | 4.3 |
| 6 | CRITICAL | Farmer data exploitation | Parcel, NDVI, behavioral, financial data could be used by insurers/lenders against farmers | 3.3 |
| 7 | CRITICAL | Decision-making safety | Users may make real farming decisions based on gamified feedback without understanding limitations | 2.4 |
| 8 | CRITICAL | Low digital literacy | 50+ users may not distinguish game mechanics from real agricultural signals | 2.1 |
| 9 | WARNING | Streak system | Punishes legitimate absence; insufficient free freezes for agricultural realities | 1.1 |
| 10 | WARNING | Leaderboard/Leagues | Competition may erode agricultural collaboration; demotion anxiety in tight-knit communities | 1.3 |
| 11 | WARNING | FOMO mechanics | Exclusive seasonal content, Saturday timing, variable rewards as slot-machine psychology | 1.4 |
| 12 | WARNING | Daily login / RuletaDiaria | Spin wheel is literal slot machine; login XP rewards empty engagement | 1.7 |
| 13 | WARNING | Coin economy | Streak freezes as commodity; XP boosts create two-tier system; premium currency risks | 1.8 |
| 14 | WARNING | Financial exploitation | Premium currency targets $50-100 MXN/month from potentially subsistence farmers | 2.2 |
| 15 | WARNING | Data transparency | No behavioral data disclosure; no ARCO rights mechanism; LFPDPPP gaps | 3.2, 3.4 |
| 16 | WARNING | Rushing for XP | Single-tap alert resolution; midnight mission deadlines; near-miss on real tasks | 4.1 |
| 17 | WARNING | Competitive vs agricultural timing | Leaderboard rewards engagement over outcomes; timed challenges encourage haste | 4.2 |

**Total findings: 8 CRITICAL, 9 WARNING**

---

## 6. ETHICAL GAMIFICATION MANIFESTO

### The 12 Commandments of Ethical Gamification in Agriculture

These commandments govern SmartGrow's design decisions. When any mechanic proposal conflicts with a commandment, the commandment wins.

---

**I. The Field Comes First.**
No game mechanic shall ever delay, obstruct, or disincentivize a farmer from taking real agricultural action. If a farmer must choose between the app and their field, the app must make the choice obvious: go to your field. Alerts, field data, and AI recommendations must be accessible regardless of hearts, streaks, coins, or level.

**II. The Farmer Is Not the Product.**
Individual farmer data -- parcel location, crop health, engagement patterns, financial records, AI interactions -- shall never be sold, shared, or made accessible to insurance companies, lenders, land speculators, or government agencies without the farmer's explicit, informed, written consent. Aggregated anonymized data may be used for product improvement only.

**III. Absence Is Not Failure.**
A farmer who does not open the app for three days may be sick, traveling, harvesting, celebrating a quinceañera, or dealing with a family crisis. The app shall never punish, guilt, or emotionally penalize absence. Streak freezes must be generous. Notifications must inform, not shame. The PlantaGuardiana shall never "suffer" from inactivity alone.

**IV. The Virtual Plant Reflects the Real Field.**
The PlantaGuardiana's emotional and visual state shall be driven by real agricultural data (alerts, NDVI, field health), not by engagement metrics (hearts, login frequency, streaks). A farmer with a thriving field and zero hearts must see a thriving plant. The metaphor must be honest.

**V. Connectivity Is a Privilege, Not a Given.**
Every feature must degrade gracefully without internet. Streaks must auto-freeze during connectivity gaps. Missions must queue offline. Critical alerts must reach farmers through SMS or WhatsApp when data is unavailable. No farmer shall be punished for infrastructure beyond their control.

**VI. Education, Not Addiction.**
Variable reward systems (spin wheels, discovery mechanics, bonus drops) shall always deliver educational or agriculturally useful content alongside any reward. The goal is a farmer who knows more about agriculture at the end of the month, not a farmer who compulsively checks the app. Session design shall encourage "just enough," not "just one more."

**VII. Competition Shall Not Destroy Collaboration.**
Leaderboards and leagues exist to motivate, not to divide. Cooperative mechanics (regional challenges, shared achievements, mentor systems) shall always be more prominent and more rewarded than individual competition. Demotion shall be invisible or opt-in. No farmer's standing in their community shall be diminished by a game ranking.

**VIII. Suggestions, Never Instructions.**
Every AI recommendation, morning briefing action, savings estimate, and mini-game competency signal must be clearly labeled as a suggestion. SmartGrow does not replace agronomists, soil labs, or the farmer's own decades of experience. The app's tone shall be: "Here is what we see. Here is what you might consider. The decision is always yours."

**IX. No One Pays for Safety.**
Agricultural alerts, field data, sensor readings, and critical notifications shall never be gated behind a subscription, premium currency, or in-app purchase. A farmer on the free tier must receive the same pest alert at the same speed as a farmer on the highest plan. Gamification and cosmetics can be monetized; safety cannot.

**X. Respect the Elder.**
A significant portion of the target users are 50+ years old with limited digital literacy. Every game mechanic must have a plain-language explanation using agricultural metaphors. A "Farmer Mode" must exist that strips gamification to its informational core. Touch targets must accommodate older hands. Emotional manipulation through anthropomorphized plants must be opt-in, not default.

**XI. Transparent by Design.**
The farmer must be able to see what data SmartGrow collects, how engagement is scored, how notifications are triggered, and how the coin economy works. No hidden mechanics. No dark patterns defended by "the user agreed to terms of service." If a system cannot be explained in two sentences of plain Spanish, it is too complex or too manipulative.

**XII. Agricultural Time, Not App Time.**
Farming operates on the rhythm of seasons, weather, and biology -- not on midnight mission resets, 24-hour notification triggers, or weekly league deadlines. Game timers shall respect agricultural reality: missions should align with crop cycles, not arbitrary clocks. A farmer who irrigates at the right time for their crop should earn more recognition than a farmer who irrigates at the right time for a daily mission.

---

*This report was produced by Agent X8 (Ethics Auditor) on 2026-03-31. It should be reviewed alongside `MASTER_PLAN.md` and updated whenever gamification mechanics are added or modified. Ethics is not a one-time audit -- it is a continuous practice.*
