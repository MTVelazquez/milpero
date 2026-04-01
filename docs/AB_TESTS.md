# SmartGrow A/B Testing Plan

> 5 experiments to validate the Master Plan's highest-leverage assumptions before full rollout.
>
> Created: 2026-03-31
> Sources: Master Plan, Duolingo retention research, behavioral psychology literature

---

## Methodology Notes

- All tests use a **two-cell randomized design** (50/50 split unless noted).
- Assignment is **user-level**, not session-level, to avoid contamination.
- Minimum detectable effect (MDE) targets **5 percentage points** unless otherwise stated.
- Statistical significance threshold: **p < 0.05**, two-tailed.
- All experiments respect **Supabase RLS** -- variant assignment stored in `user_metadata` or a dedicated `ab_experiments` table.
- **Ethical baseline**: no experiment may degrade a user's ability to receive critical agricultural alerts. Safety-critical features are never withheld.

---

## Experiment 1: Onboarding with vs. without PlantaGuardiana

### Hypothesis

Introducing PlantaGuardiana during the structured 7-day onboarding increases D7 retention because the emotional companion creates an anthropomorphic bond (the "Duolingo owl effect") that provides an additional daily pull beyond utility.

### Design

| | Control (A) | Variant (B) |
|---|---|---|
| **Experience** | Structured 7-day onboarding sequence (morning briefing, daily missions, progressive feature unlock) **without** PlantaGuardiana visible. XP and streak mechanics are present. | Identical onboarding sequence **with** PlantaGuardiana visible from Day 0: seed sprouts Day 3, first leaf Day 7. Emotion engine active. Plant reacts to user actions. |
| **What differs** | No companion character anywhere in the onboarding flow. The narrative voice ("Welcome, Guardian") still exists but is text-only. | PlantaGuardiana is the visual anchor: it wiggles on XP gain, wilts on missed days, blooms on Day 7. |

### Metrics

| Metric | Type | Definition |
|---|---|---|
| **D7 retention** | Primary | % of users who open the app on Day 7 after signup |
| D1 retention | Secondary | % who return on Day 1 |
| D14 retention | Secondary | % who return on Day 14 |
| Sessions per user (D0-D7) | Secondary | Average number of app sessions in first 7 days |
| Notification opt-in rate | Guardrail | % who accept push notification permission |

### Sample Size

- Baseline D7 retention estimate: 25% (conservative for a new agricultural app in Mexico).
- MDE: 5 percentage points (25% to 30%).
- Power: 80%, significance: 5%.
- **Required: ~1,500 users per arm (3,000 total).**

### Duration

- **Enrollment window**: 4 weeks (to accumulate 3,000 new signups).
- **Observation window**: 14 days after last enrollment (to capture D14 secondary metric).
- **Total calendar time**: ~6 weeks.

### Ethical Notes

- Neither variant withholds safety features. Both arms receive full alert functionality.
- PlantaGuardiana is cosmetic/emotional, not functional. Withholding it does not degrade the agricultural tool.
- If Variant B shows a statistically significant lift at an interim analysis (after 50% enrollment), consider early stopping to give all users the benefit.

---

## Experiment 2: 3 vs. 5 Daily Missions

### Hypothesis

3 daily missions produce a higher **completion rate** than 5 missions because the Zeigarnik effect (nagging feeling of incomplete tasks) is stronger when the finish line is visible. Duolingo uses 3 daily goals for this reason. However, 5 missions might drive higher total engagement (more XP, more time in app) even if fewer users complete all of them.

### Design

| | Control (A) | Variant (B) |
|---|---|---|
| **Missions** | 3 daily missions: 1 easy, 1 medium, 1 stretch. Bonus chest for completing all 3. | 5 daily missions: 2 easy, 2 medium, 1 stretch. Bonus chest for completing all 5. Intermediate reward (small coin bonus) at 3/5. |
| **Reset** | Midnight local time | Midnight local time |

### Metrics

| Metric | Type | Definition |
|---|---|---|
| **Daily mission completion rate** | Primary | % of active users who complete ALL daily missions |
| Missions completed per user per day | Secondary | Average count (captures partial completions) |
| Daily session duration | Secondary | Time spent in app per day |
| D7 retention | Guardrail | Must not decrease by more than 2pp |
| User frustration signal | Guardrail | Rate of users who start 0 missions on a day they open the app |

### Sample Size

- Baseline completion rate (3 missions): estimated 45%.
- MDE: 8 percentage points.
- Power: 80%, significance: 5%.
- **Required: ~600 users per arm (1,200 total), observed for 14 days.**

### Duration

- **Enrollment window**: 2 weeks.
- **Observation window**: 14 days.
- **Total calendar time**: ~4 weeks.

### Ethical Notes

- Both variants provide the same educational and agricultural content; only the number of daily goals differs.
- The 5-mission variant includes an intermediate reward at 3/5 to prevent frustration from a perceived impossible goal.
- Monitor the guardrail metric closely: if D7 retention drops significantly in the 5-mission arm, halt early.

---

## Experiment 3: Gentle vs. Aggressive Notification Strategy

### Hypothesis

A gentle notification strategy (1 notification/day, warm tone, PlantaGuardiana emotion, easy opt-down) retains users at the same D7 rate as an aggressive strategy (up to 3 notifications/day, escalating urgency, streak loss warnings) while producing significantly fewer uninstalls. The aggressive strategy may lift short-term DAU but cause long-term churn through notification fatigue.

### Design

| | Control: Gentle (A) | Variant: Aggressive (B) |
|---|---|---|
| **Frequency** | 1 notification per day (morning briefing only). Second notification only if a critical agricultural alert fires. | Up to 3 notifications per day: morning briefing, midday reminder ("Your missions are waiting"), evening streak warning ("Don't lose your streak!"). |
| **Tone** | Warm, informational. "Good morning, Guardian. Your field report is ready." PlantaGuardiana emoji. | Escalating urgency. Morning: warm. Midday: nudge. Evening: loss-aversion. "Your streak is about to break!" |
| **Opt-down** | Prominent "Reduce notifications" link in every notification. | Standard system notification settings only. |

### Metrics

| Metric | Type | Definition |
|---|---|---|
| **D7 retention** | Co-primary | % who open app on Day 7 |
| **Uninstall rate (D0-D14)** | Co-primary | % who uninstall within 14 days |
| DAU | Secondary | Daily active users during observation period |
| Notification tap-through rate | Secondary | % of notifications that lead to an app open |
| Notification disable rate | Guardrail | % who disable notifications at OS level |

### Sample Size

- Baseline D7 retention: 25%. MDE: 5pp.
- Baseline uninstall rate (D14): 20%. MDE: 5pp.
- Power: 80%, significance: 5%.
- **Required: ~1,500 users per arm (3,000 total).**
- Larger sample needed because we have two co-primary metrics (Bonferroni correction applied, effective alpha = 0.025 per metric).

### Duration

- **Enrollment window**: 4 weeks.
- **Observation window**: 14 days.
- **Total calendar time**: ~6 weeks.

### Ethical Notes

- **This is the most ethically sensitive experiment.** Aggressive notifications can feel manipulative, especially loss-aversion framing ("You'll lose your streak!").
- Critical agricultural alerts are NEVER suppressed in either arm. Only gamification-related notifications vary.
- If the aggressive arm shows uninstall rate exceeding 30%, halt the experiment immediately.
- Post-experiment: if both arms show similar retention, default to the gentle strategy. User well-being is not a metric to optimize away.
- Mexico's data protection law (LFPDPPP) requires clear consent for push notifications. Both arms must respect opt-out.

---

## Experiment 4: Gamification Visible vs. Hidden

### Hypothesis

Showing gamification elements (XP bar, streak counter, hearts, coins, level badge in the HUD) from Day 1 increases DAU compared to hiding them until Day 7. The Master Plan's progressive disclosure strategy (hide complexity early) might inadvertently remove motivational scaffolding that drives early engagement. This experiment tests whether the 7-day progressive reveal is actually better than immediate full visibility.

### Design

| | Control: Progressive (A) | Variant: Immediate (B) |
|---|---|---|
| **Day 0-6** | GameHUD shows only XP counter and streak. Hearts, coins, level badge, leaderboard preview, shop are hidden. Features unlock progressively per the 7-day hook. | Full GameHUD visible from Day 0: XP, streak, hearts, coins, level badge. Leaderboard shows "Unlocks Day 7" placeholder. Shop visible but locked items marked "Coming soon." |
| **Day 7+** | Full unlock (current Master Plan design). | No change (already fully visible). |

### Metrics

| Metric | Type | Definition |
|---|---|---|
| **DAU (D0-D14)** | Primary | Average daily active users across first 14 days |
| D7 retention | Secondary | % who return on Day 7 |
| Feature discovery rate | Secondary | % of users who tap on each gamification element in first 7 days |
| Cognitive load score | Secondary | Proxy: % of users who complete the Day 0 onboarding without abandoning mid-flow |
| Session duration (D0-D3) | Guardrail | Must not drop -- shorter sessions in Variant B could indicate overwhelm |

### Sample Size

- DAU is a continuous metric. Baseline: 1.2 sessions/day. MDE: 0.2 sessions/day (SD ~0.8).
- Power: 80%, significance: 5%.
- **Required: ~250 users per arm (500 total), observed for 14 days.**

### Duration

- **Enrollment window**: 2 weeks.
- **Observation window**: 14 days.
- **Total calendar time**: ~4 weeks.

### Ethical Notes

- Neither variant withholds agricultural functionality. Only the timing of gamification UI visibility differs.
- If users in Variant B show higher onboarding abandonment (cognitive overload), this validates the Master Plan's progressive approach and the experiment concludes in favor of Control.
- Small sample size means this can run as an early, fast experiment before the larger retention tests.

---

## Experiment 5: Trivia Agricola with vs. without Sharing

### Hypothesis

Adding a shareable result grid (Wordle-style colored squares) to Trivia Agricola increases the viral coefficient (K-factor) because users who share their results on WhatsApp and social media expose non-users to SmartGrow, driving organic acquisition. The Master Plan identifies Trivia as "VERY HIGH" retention impact specifically because of viral potential.

### Design

| | Control (A) | Variant (B) |
|---|---|---|
| **Quiz** | 5 daily agricultural questions, 15 seconds each, color-coded score at the end. Results visible only to the user. | Identical quiz. After results, a prominent "Share" button generates a colored grid image + text (e.g., "SmartGrow Trivia 03/31 -- 4/5") optimized for WhatsApp, Twitter, Instagram Stories. Deep link back to SmartGrow included. |
| **Share flow** | No share button. | One-tap share via Web Share API. Fallback: copy-to-clipboard. Grid uses SmartGrow brand colors (green = correct, red = wrong). |

### Metrics

| Metric | Type | Definition |
|---|---|---|
| **Viral coefficient (K)** | Primary | Average number of new signups attributable to each existing user's shares over 14 days. Tracked via UTM parameters on deep links. |
| Share rate | Secondary | % of quiz completions that result in a share action |
| Trivia completion rate | Guardrail | Must not decrease (share button should not disrupt the quiz flow) |
| New user signups from shared links | Secondary | Absolute count, tracked via referral codes |
| Trivia D7 return rate | Secondary | % of trivia players who play again on Day 7 |

### Sample Size

- Viral coefficient is hard to power statistically because it depends on external network effects. Use a **larger observation window** instead.
- **Required: ~1,000 users per arm (2,000 total), observed for 28 days** to allow time for sharing to generate downstream signups.

### Duration

- **Enrollment window**: 3 weeks.
- **Observation window**: 28 days.
- **Total calendar time**: ~7 weeks.

### Ethical Notes

- Sharing is always opt-in. The share button is a single tap, never auto-posted.
- Shared content contains no personal farming data -- only the trivia score grid and a branded deep link.
- The deep link landing page must clearly identify SmartGrow and not use deceptive patterns.
- WhatsApp sharing in rural Mexico is the primary viral channel; ensure the shared content renders correctly on low-bandwidth connections (text + small image, under 100KB).

---

## Experiment Sequencing

Run experiments in this order to maximize learning while minimizing interference:

| Order | Experiment | Blocking? | Rationale |
|---|---|---|---|
| 1 | **Exp 4: Gamification visible vs. hidden** | No | Smallest sample (500). Fast signal. Informs onboarding design for all subsequent tests. |
| 2 | **Exp 2: 3 vs. 5 daily missions** | No | Small sample (1,200). Can run in parallel with Exp 4. |
| 3 | **Exp 1: Onboarding +/- PlantaGuardiana** | Yes | Large sample (3,000). Requires finalized onboarding flow (informed by Exp 4 results). |
| 4 | **Exp 3: Gentle vs. aggressive notifications** | Yes | Large sample (3,000). Run after onboarding is finalized to avoid confounding. |
| 5 | **Exp 5: Trivia +/- sharing** | No | Requires Trivia Agricola to be built (P1 feature). Can run independently once available. |

---

## Infrastructure Requirements

1. **Experiment assignment table** in Supabase:
   ```sql
   CREATE TABLE ab_experiments (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     user_id UUID REFERENCES auth.users(id),
     experiment_name TEXT NOT NULL,
     variant TEXT NOT NULL CHECK (variant IN ('A', 'B')),
     assigned_at TIMESTAMPTZ DEFAULT now(),
     UNIQUE (user_id, experiment_name)
   );
   ```

2. **Event logging**: all metric events (app open, mission complete, notification tap, share action, uninstall proxy) must be logged with `user_id` and `timestamp` to enable post-hoc analysis.

3. **Analysis tooling**: use Supabase SQL + a Jupyter notebook for significance testing. Pre-register each experiment's analysis plan before enrollment begins.
