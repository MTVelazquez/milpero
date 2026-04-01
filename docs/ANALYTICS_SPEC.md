# SmartGrow Analytics Tracking Specification

> Agent X3 -- Analytics Architect
>
> Date: 2026-03-31
>
> Depends on: `docs/MASTER_PLAN.md` (retention stack, 7-day hook, mini-game strategy)

---

## Table of Contents

1. [Recommended Tool: PostHog](#1-recommended-tool-posthog)
2. [Core Metrics](#2-core-metrics)
3. [Funnel Definitions](#3-funnel-definitions)
4. [Event Taxonomy (25 Events)](#4-event-taxonomy)
5. [TypeScript Interfaces](#5-typescript-interfaces)
6. [Implementation Guide](#6-implementation-guide)
7. [Privacy & Mexican Data Law (LFPDPPP)](#7-privacy--mexican-data-law)
8. [Dashboard Specification](#8-dashboard-specification)

---

## 1. Recommended Tool: PostHog

**PostHog** (https://posthog.com) is the recommended analytics platform.

### Why PostHog

| Criterion | PostHog | Mixpanel | Amplitude | Google Analytics |
|-----------|---------|----------|-----------|------------------|
| Open source | Yes (MIT) | No | No | No |
| Self-hostable | Yes (Docker/K8s) | No | No | No |
| Data residency control | Full (your server) | US/EU only | US/EU only | Google servers |
| Mexican data law compliance | Easy (self-host in MX) | Requires DPA | Requires DPA | Difficult |
| Free tier | 1M events/mo (cloud) | 20M events/mo | 10M events/mo | Unlimited (sampled) |
| Session replay | Yes | No | Yes (paid) | No |
| Feature flags | Yes | No | Yes (paid) | No |
| Funnels + retention | Yes | Yes | Yes | Basic |
| React SDK | `posthog-js` + `posthog-react` | Yes | Yes | Yes |
| Cost at scale | $0 self-hosted | $$$ | $$$ | Free (limited) |

### Deployment Recommendation

**Phase 1 (CAETEC pilot, 0-500 users):** PostHog Cloud free tier. 1M events/month is sufficient. No infrastructure to manage.

**Phase 2 (500-5,000 users):** Self-host PostHog on a single VPS in a Mexican data center (DigitalOcean Mexico City or AWS `us-east-1` with MX legal entity). This satisfies LFPDPPP data residency preferences and eliminates per-event cost.

**Phase 3 (5,000+ users):** PostHog self-hosted on Kubernetes. Dedicated ClickHouse instance for query performance.

### Installation

```bash
npm install posthog-js
```

PostHog is initialized once at app boot. All subsequent tracking uses the shared instance.

---

## 2. Core Metrics

These are the north-star metrics that determine whether SmartGrow's retention stack (Master Plan Section 3) is working.

### 2.1 Retention Metrics

| Metric | Definition | Target (6-month) | Why It Matters |
|--------|-----------|-------------------|----------------|
| **D1 Retention** | % of new users who return on day 1 after signup | >= 60% | Validates Day 0 onboarding hook |
| **D7 Retention** | % of new users active on day 7 | >= 40% | THE metric. Master Plan: "7 days is survival" |
| **D14 Retention** | % of new users active on day 14 | >= 30% | Post-hook habit formation |
| **D30 Retention** | % of new users active on day 30 | >= 20% | Long-term viability signal |
| **D90 Retention** | % of new users active on day 90 | >= 12% | Seasonal retention (full crop cycle) |
| **Streak D7 Rate** | % of new users who achieve a 7-day streak | >= 25% | Direct measure of the 7-day hook |
| **Resurrection Rate** | % of churned users (14+ days inactive) who return in a given month | >= 5% | Notification escalation effectiveness |

### 2.2 Engagement Metrics

| Metric | Definition | Target |
|--------|-----------|--------|
| **DAU** | Unique users with >= 1 event per calendar day | Track trend |
| **WAU** | Unique users with >= 1 event per calendar week | Track trend |
| **MAU** | Unique users with >= 1 event per calendar month | Track trend |
| **DAU/MAU Ratio** | Stickiness indicator. Duolingo achieves ~0.25 | >= 0.20 |
| **DAU/WAU Ratio** | Weekly stickiness | >= 0.50 |
| **Avg Session Length** | Time from `app_open` to `app_background` | 3-5 min (target) |
| **Sessions Per Day** | Average number of sessions per active user per day | >= 1.5 |
| **Morning Briefing Open Rate** | % of DAU who view the morning briefing | >= 70% |

### 2.3 Gamification Health Metrics

| Metric | Definition | Target |
|--------|-----------|--------|
| **Avg Daily XP** | Mean XP earned per active user per day | 80-150 XP |
| **Mission Completion Rate** | % of assigned daily missions completed | >= 60% |
| **Mini-Game Play Rate** | % of DAU who play at least 1 mini-game | >= 30% |
| **Trivia Daily Play Rate** | % of DAU who complete the daily Trivia Agricola | >= 40% |
| **League Participation** | % of eligible users (D7+) who earn league XP in a week | >= 50% |
| **Shop Purchase Rate** | % of MAU who make at least 1 coin purchase per month | >= 15% |
| **Hearts Depleted Rate** | % of sessions where a user runs out of hearts | < 10% |
| **Streak Freeze Usage** | % of active users who use a streak freeze per week | 5-15% |

### 2.4 Agricultural Value Metrics

| Metric | Definition | Target |
|--------|-----------|--------|
| **Alert Response Time** | Median time from alert creation to user acknowledgment | < 4 hours |
| **Alert Resolution Rate** | % of alerts resolved within 24 hours | >= 70% |
| **Sensor Check Frequency** | Avg sensor data views per active user per week | >= 3 |
| **Savings Awareness** | % of users who view their savings tracker per month | >= 40% |

---

## 3. Funnel Definitions

### 3.1 Primary Activation Funnel

This is the critical path from first touch to retained user. Every drop-off between steps is an optimization opportunity.

```
Step 1: registration_complete
  |
  v
Step 2: onboarding_day0_complete     (first session finished)
  |
  v
Step 3: first_mission_complete        (first daily mission done)
  |
  v
Step 4: first_minigame_complete       (first mini-game played)
  |
  v
Step 5: day_3_active                  (returned on day 3)
  |
  v
Step 6: day_7_active                  (Guardian Circle unlocked)
  |
  v
Step 7: day_14_active                 (habit formed)
  |
  v
Step 8: day_30_active                 (retained user)
```

**Expected conversion rates (targets):**

| Step | Target % from Step 1 |
|------|---------------------|
| registration_complete | 100% |
| onboarding_day0_complete | 85% |
| first_mission_complete | 70% |
| first_minigame_complete | 55% |
| day_3_active | 50% |
| day_7_active | 40% |
| day_14_active | 30% |
| day_30_active | 20% |

### 3.2 Daily Engagement Funnel

Measured per active session:

```
app_open
  -> morning_briefing_viewed
    -> daily_mission_started
      -> daily_mission_complete
        -> minigame_played
          -> all_daily_missions_complete (bonus chest)
```

### 3.3 Mini-Game Funnel

Per mini-game session:

```
minigame_started
  -> minigame_round_complete
    -> minigame_complete
      -> minigame_result_shared
```

### 3.4 Monetization Funnel (Future)

```
shop_viewed
  -> item_viewed
    -> item_purchased
      -> item_equipped
```

### 3.5 Alert Response Funnel

```
alert_received
  -> alert_viewed
    -> alert_action_taken (mini-game or manual resolution)
      -> alert_resolved
```

---

## 4. Event Taxonomy

### Naming Convention

All events use `snake_case`. Format: `{object}_{action}` or `{object}_{action}_{qualifier}`.

Group prefixes:
- `app_` -- Application lifecycle
- `onboarding_` -- First-week hook sequence
- `mission_` -- Daily/weekly missions
- `minigame_` -- Mini-game interactions
- `alert_` -- Agricultural alerts
- `trivia_` -- Daily Trivia Agricola
- `shop_` -- Tienda/economy
- `social_` -- Leagues, sharing
- `planta_` -- PlantaGuardiana interactions
- `profile_` -- User profile actions

### Complete Event List (25 Events)

#### Application Lifecycle (3 events)

| # | Event Name | Trigger | Key Properties |
|---|-----------|---------|----------------|
| 1 | `app_open` | App comes to foreground or first load | `source` (notification, direct, deep_link), `session_number`, `days_since_signup` |
| 2 | `app_background` | App goes to background or tab hidden | `session_duration_seconds`, `screens_viewed` |
| 3 | `registration_complete` | User finishes signup flow | `method` (email, google, apple), `referral_source`, `region` |

#### Onboarding Hook (3 events)

| # | Event Name | Trigger | Key Properties |
|---|-----------|---------|----------------|
| 4 | `onboarding_step_complete` | Each step of Day 0 onboarding finished | `step_number` (1-5), `step_name`, `duration_seconds` |
| 5 | `onboarding_day0_complete` | All Day 0 steps finished | `total_duration_seconds`, `notification_time_set` |
| 6 | `onboarding_day_milestone` | User returns on key days (1-7) | `day_number`, `streak_active`, `planta_stage` |

#### Morning Briefing (2 events)

| # | Event Name | Trigger | Key Properties |
|---|-----------|---------|----------------|
| 7 | `morning_briefing_viewed` | User opens the daily briefing screen | `briefing_source` (notification, organic), `time_since_notification_seconds` |
| 8 | `morning_briefing_action` | User taps the recommended action in briefing | `action_type` (check_sensor, resolve_alert, start_mission) |

#### Missions (3 events)

| # | Event Name | Trigger | Key Properties |
|---|-----------|---------|----------------|
| 9 | `mission_started` | User begins a mission | `mission_id`, `mission_type` (diaria, semanal, estacional), `mission_name` |
| 10 | `mission_complete` | User completes a mission | `mission_id`, `mission_type`, `xp_earned`, `coins_earned`, `duration_seconds` |
| 11 | `daily_missions_all_complete` | All 3 daily missions finished (bonus chest) | `total_xp_earned`, `bonus_reward_type` |

#### Mini-Games (3 events)

| # | Event Name | Trigger | Key Properties |
|---|-----------|---------|----------------|
| 12 | `minigame_started` | User enters a mini-game | `game_type` (riego, plaga, diagnostico, fertilizacion, trivia), `trigger` (alert, mission, voluntary), `alert_id` |
| 13 | `minigame_complete` | User finishes a mini-game round | `game_type`, `score`, `max_score`, `xp_earned`, `coins_earned`, `duration_seconds`, `hearts_lost` |
| 14 | `minigame_result_shared` | User shares their mini-game result | `game_type`, `share_target` (whatsapp, clipboard, other) |

#### Trivia Agricola (2 events)

| # | Event Name | Trigger | Key Properties |
|---|-----------|---------|----------------|
| 15 | `trivia_played` | User completes daily Trivia Agricola | `correct_count` (0-5), `total_questions` (5), `duration_seconds`, `xp_earned` |
| 16 | `trivia_result_shared` | User shares trivia result grid | `correct_count`, `share_target`, `streak_day` |

#### Alerts (2 events)

| # | Event Name | Trigger | Key Properties |
|---|-----------|---------|----------------|
| 17 | `alert_viewed` | User opens an alert detail | `alert_id`, `alert_type` (humidity, pest, ndvi, weather), `severity` (alta, media, baja), `age_minutes` |
| 18 | `alert_resolved` | User resolves an alert (via mini-game or manual) | `alert_id`, `alert_type`, `resolution_method` (minigame, manual, dismiss), `response_time_minutes` |

#### Economy & Shop (2 events)

| # | Event Name | Trigger | Key Properties |
|---|-----------|---------|----------------|
| 19 | `shop_item_purchased` | User buys an item with coins | `item_id`, `item_type` (cosmetic, streak_freeze, xp_boost, planta_seed), `coin_cost`, `coins_remaining` |
| 20 | `daily_spin_claimed` | User spins the RuletaDiaria | `reward_type` (coins, xp, streak_freeze, cosmetic), `reward_amount` |

#### Social & Leagues (2 events)

| # | Event Name | Trigger | Key Properties |
|---|-----------|---------|----------------|
| 21 | `league_viewed` | User opens the leaderboard | `league_tier`, `current_rank`, `league_size` |
| 22 | `achievement_unlocked` | User earns a new logro | `achievement_id`, `achievement_name`, `category`, `rarity` (common, uncommon, rare, epic, legendary), `xp_reward` |

#### PlantaGuardiana (1 event)

| # | Event Name | Trigger | Key Properties |
|---|-----------|---------|----------------|
| 23 | `planta_interaction` | User interacts with their PlantaGuardiana | `interaction_type` (view, customize, feed), `planta_stage` (seed, sprout, sapling, mature, bloom), `emotion_state` |

#### Streaks (1 event)

| # | Event Name | Trigger | Key Properties |
|---|-----------|---------|----------------|
| 24 | `streak_update` | Streak changes state | `action` (extended, broken, frozen), `streak_length`, `streak_freeze_used`, `previous_streak` |

#### Profile (1 event)

| # | Event Name | Trigger | Key Properties |
|---|-----------|---------|----------------|
| 25 | `harvest_report_viewed` | User views monthly harvest report | `report_month`, `report_shared`, `days_active_in_month` |

---

## 5. TypeScript Interfaces

These interfaces define the contract for every analytics event. They are placed in `src/lib/analytics/types.ts`.

```typescript
// ══════════════════════════════════════════════════
// SmartGrow Analytics Event Types
// ══════════════════════════════════════════════════

// ── Base ──

interface BaseEvent {
  /** ISO 8601 timestamp, auto-set by PostHog */
  timestamp?: string;
  /** Populated by PostHog from identified user */
  distinct_id?: string;
}

// ── App Lifecycle ──

export interface AppOpenEvent extends BaseEvent {
  event: 'app_open';
  properties: {
    source: 'notification' | 'direct' | 'deep_link';
    session_number: number;
    days_since_signup: number;
  };
}

export interface AppBackgroundEvent extends BaseEvent {
  event: 'app_background';
  properties: {
    session_duration_seconds: number;
    screens_viewed: number;
  };
}

export interface RegistrationCompleteEvent extends BaseEvent {
  event: 'registration_complete';
  properties: {
    method: 'email' | 'google' | 'apple';
    referral_source?: string;
    region?: string;
  };
}

// ── Onboarding ──

export interface OnboardingStepCompleteEvent extends BaseEvent {
  event: 'onboarding_step_complete';
  properties: {
    step_number: 1 | 2 | 3 | 4 | 5;
    step_name: string;
    duration_seconds: number;
  };
}

export interface OnboardingDay0CompleteEvent extends BaseEvent {
  event: 'onboarding_day0_complete';
  properties: {
    total_duration_seconds: number;
    notification_time_set: string; // HH:MM format
  };
}

export interface OnboardingDayMilestoneEvent extends BaseEvent {
  event: 'onboarding_day_milestone';
  properties: {
    day_number: 1 | 2 | 3 | 4 | 5 | 6 | 7;
    streak_active: boolean;
    planta_stage: PlantaStage;
  };
}

// ── Morning Briefing ──

export interface MorningBriefingViewedEvent extends BaseEvent {
  event: 'morning_briefing_viewed';
  properties: {
    briefing_source: 'notification' | 'organic';
    time_since_notification_seconds?: number;
  };
}

export interface MorningBriefingActionEvent extends BaseEvent {
  event: 'morning_briefing_action';
  properties: {
    action_type: 'check_sensor' | 'resolve_alert' | 'start_mission';
  };
}

// ── Missions ──

export interface MissionStartedEvent extends BaseEvent {
  event: 'mission_started';
  properties: {
    mission_id: string;
    mission_type: 'diaria' | 'semanal' | 'estacional';
    mission_name: string;
  };
}

export interface MissionCompleteEvent extends BaseEvent {
  event: 'mission_complete';
  properties: {
    mission_id: string;
    mission_type: 'diaria' | 'semanal' | 'estacional';
    xp_earned: number;
    coins_earned: number;
    duration_seconds: number;
  };
}

export interface DailyMissionsAllCompleteEvent extends BaseEvent {
  event: 'daily_missions_all_complete';
  properties: {
    total_xp_earned: number;
    bonus_reward_type: string;
  };
}

// ── Mini-Games ──

export type MiniGameType =
  | 'riego'
  | 'plaga'
  | 'diagnostico'
  | 'fertilizacion'
  | 'trivia';

export interface MinigameStartedEvent extends BaseEvent {
  event: 'minigame_started';
  properties: {
    game_type: MiniGameType;
    trigger: 'alert' | 'mission' | 'voluntary';
    alert_id?: string;
  };
}

export interface MinigameCompleteEvent extends BaseEvent {
  event: 'minigame_complete';
  properties: {
    game_type: MiniGameType;
    score: number;
    max_score: number;
    xp_earned: number;
    coins_earned: number;
    duration_seconds: number;
    hearts_lost: number;
  };
}

export interface MinigameResultSharedEvent extends BaseEvent {
  event: 'minigame_result_shared';
  properties: {
    game_type: MiniGameType;
    share_target: 'whatsapp' | 'clipboard' | 'other';
  };
}

// ── Trivia Agricola ──

export interface TriviaPlayedEvent extends BaseEvent {
  event: 'trivia_played';
  properties: {
    correct_count: 0 | 1 | 2 | 3 | 4 | 5;
    total_questions: 5;
    duration_seconds: number;
    xp_earned: number;
  };
}

export interface TriviaResultSharedEvent extends BaseEvent {
  event: 'trivia_result_shared';
  properties: {
    correct_count: 0 | 1 | 2 | 3 | 4 | 5;
    share_target: 'whatsapp' | 'clipboard' | 'other';
    streak_day: number;
  };
}

// ── Alerts ──

export type AlertType = 'humidity' | 'pest' | 'ndvi' | 'weather' | 'fertilization';
export type AlertSeverity = 'alta' | 'media' | 'baja';

export interface AlertViewedEvent extends BaseEvent {
  event: 'alert_viewed';
  properties: {
    alert_id: string;
    alert_type: AlertType;
    severity: AlertSeverity;
    age_minutes: number;
  };
}

export interface AlertResolvedEvent extends BaseEvent {
  event: 'alert_resolved';
  properties: {
    alert_id: string;
    alert_type: AlertType;
    resolution_method: 'minigame' | 'manual' | 'dismiss';
    response_time_minutes: number;
  };
}

// ── Economy & Shop ──

export type ShopItemType = 'cosmetic' | 'streak_freeze' | 'xp_boost' | 'planta_seed';

export interface ShopItemPurchasedEvent extends BaseEvent {
  event: 'shop_item_purchased';
  properties: {
    item_id: string;
    item_type: ShopItemType;
    coin_cost: number;
    coins_remaining: number;
  };
}

export interface DailySpinClaimedEvent extends BaseEvent {
  event: 'daily_spin_claimed';
  properties: {
    reward_type: 'coins' | 'xp' | 'streak_freeze' | 'cosmetic';
    reward_amount: number;
  };
}

// ── Social & Leagues ──

export type LeagueTier =
  | 'Semilla' | 'Brote' | 'Tallo' | 'Hoja' | 'Flor'
  | 'Fruto' | 'Cosecha' | 'Experto' | 'Maestro' | 'Leyenda';

export interface LeagueViewedEvent extends BaseEvent {
  event: 'league_viewed';
  properties: {
    league_tier: LeagueTier;
    current_rank: number;
    league_size: number;
  };
}

export type AchievementRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export interface AchievementUnlockedEvent extends BaseEvent {
  event: 'achievement_unlocked';
  properties: {
    achievement_id: string;
    achievement_name: string;
    category: string;
    rarity: AchievementRarity;
    xp_reward: number;
  };
}

// ── PlantaGuardiana ──

export type PlantaStage = 'seed' | 'sprout' | 'sapling' | 'mature' | 'bloom';
export type PlantaEmotion =
  | 'feliz' | 'motivada' | 'preocupada' | 'triste'
  | 'dormida' | 'emocionada' | 'neutral';

export interface PlantaInteractionEvent extends BaseEvent {
  event: 'planta_interaction';
  properties: {
    interaction_type: 'view' | 'customize' | 'feed';
    planta_stage: PlantaStage;
    emotion_state: PlantaEmotion;
  };
}

// ── Streaks ──

export interface StreakUpdateEvent extends BaseEvent {
  event: 'streak_update';
  properties: {
    action: 'extended' | 'broken' | 'frozen';
    streak_length: number;
    streak_freeze_used: boolean;
    previous_streak: number;
  };
}

// ── Profile ──

export interface HarvestReportViewedEvent extends BaseEvent {
  event: 'harvest_report_viewed';
  properties: {
    report_month: string; // YYYY-MM
    report_shared: boolean;
    days_active_in_month: number;
  };
}

// ── Union Type ──

export type SmartGrowEvent =
  | AppOpenEvent
  | AppBackgroundEvent
  | RegistrationCompleteEvent
  | OnboardingStepCompleteEvent
  | OnboardingDay0CompleteEvent
  | OnboardingDayMilestoneEvent
  | MorningBriefingViewedEvent
  | MorningBriefingActionEvent
  | MissionStartedEvent
  | MissionCompleteEvent
  | DailyMissionsAllCompleteEvent
  | MinigameStartedEvent
  | MinigameCompleteEvent
  | MinigameResultSharedEvent
  | TriviaPlayedEvent
  | TriviaResultSharedEvent
  | AlertViewedEvent
  | AlertResolvedEvent
  | ShopItemPurchasedEvent
  | DailySpinClaimedEvent
  | LeagueViewedEvent
  | AchievementUnlockedEvent
  | PlantaInteractionEvent
  | StreakUpdateEvent
  | HarvestReportViewedEvent;
```

---

## 6. Implementation Guide

### 6.1 PostHog Provider Setup

Wrap the app root with the PostHog provider. Initialize once in `src/main.tsx`:

```typescript
// src/lib/analytics/posthog.ts
import posthog from 'posthog-js';

const POSTHOG_KEY = import.meta.env.VITE_POSTHOG_KEY;
const POSTHOG_HOST = import.meta.env.VITE_POSTHOG_HOST || 'https://app.posthog.com';

export function initAnalytics() {
  if (!POSTHOG_KEY) return;

  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    capture_pageview: false,          // We track manually via app_open
    capture_pageleave: false,         // We track via app_background
    persistence: 'localStorage',
    autocapture: false,               // Explicit events only -- no noise
    disable_session_recording: false, // Enable session replay
    session_recording: {
      maskAllInputs: true,            // LFPDPPP: mask PII in recordings
      maskTextSelector: '[data-pii]', // Custom PII masking
    },
    sanitize_properties: (properties) => {
      // Strip any accidental PII
      delete properties['$ip'];
      return properties;
    },
  });
}

export { posthog };
```

### 6.2 Analytics Hook

A single hook that all components use. Ensures type safety and consistent property enrichment:

```typescript
// src/lib/analytics/useAnalytics.ts
import { useCallback } from 'react';
import { posthog } from './posthog';
import type { SmartGrowEvent } from './types';

export function useAnalytics() {
  const track = useCallback(<E extends SmartGrowEvent>(
    event: E['event'],
    properties: E['properties']
  ) => {
    posthog.capture(event, properties);
  }, []);

  const identify = useCallback((userId: string, traits?: Record<string, unknown>) => {
    posthog.identify(userId, traits);
  }, []);

  const reset = useCallback(() => {
    posthog.reset();
  }, []);

  return { track, identify, reset };
}
```

### 6.3 User Identification

On login/signup, identify the user with non-PII traits useful for segmentation:

```typescript
identify(user.id, {
  plan: 'semilla',            // semilla | crecimiento | cosecha
  region: 'Nuevo Leon',      // State-level only, not precise location
  signup_date: '2026-03-31',
  crop_types: ['maiz', 'frijol'],
  hectares: 5,
});
```

**Never send as traits:** email, phone number, full name, precise GPS coordinates, RFC (tax ID), CURP.

### 6.4 Where Events Fire (Integration Points)

| Event | File to Instrument |
|-------|--------------------|
| `app_open` | `src/App.tsx` (useEffect on mount + visibilitychange) |
| `app_background` | `src/App.tsx` (visibilitychange / beforeunload) |
| `registration_complete` | Auth callback handler |
| `onboarding_step_complete` | `src/pages/Onboarding.tsx` |
| `morning_briefing_viewed` | `src/pages/MiCampoHoy.tsx` |
| `mission_started`, `mission_complete` | `src/hooks/useMisiones.ts` |
| `minigame_started`, `minigame_complete` | `src/components/minijuegos/MiniGameModal.tsx` |
| `trivia_played` | Trivia Agricola component (to be built) |
| `alert_viewed`, `alert_resolved` | `src/pages/Alerts.tsx` |
| `shop_item_purchased` | `src/hooks/useTienda.ts` (or `useEconomia.ts`) |
| `daily_spin_claimed` | `src/components/gamificacion/RuletaDiaria.tsx` |
| `league_viewed` | `src/pages/Leaderboard.tsx` |
| `achievement_unlocked` | `src/hooks/useLogros.ts` |
| `planta_interaction` | `src/components/gamificacion/PlantaGuardiana.tsx` |
| `streak_update` | `src/hooks/useProgresion.ts` |
| `harvest_report_viewed` | Monthly report component (to be built) |

### 6.5 Session Tracking Pattern

```typescript
// In App.tsx or a top-level provider
useEffect(() => {
  const sessionStart = Date.now();
  let screenCount = 0;

  // Track app open
  track('app_open', {
    source: getOpenSource(), // parse UTM/notification referrer
    session_number: getSessionCount(),
    days_since_signup: getDaysSinceSignup(),
  });

  // Track background
  const handleVisibilityChange = () => {
    if (document.visibilityState === 'hidden') {
      track('app_background', {
        session_duration_seconds: Math.round((Date.now() - sessionStart) / 1000),
        screens_viewed: screenCount,
      });
    }
  };

  document.addEventListener('visibilitychange', handleVisibilityChange);
  return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
}, []);
```

---

## 7. Privacy & Mexican Data Law

### 7.1 LFPDPPP Compliance (Ley Federal de Proteccion de Datos Personales en Posesion de los Particulares)

SmartGrow operates in Mexico and must comply with the LFPDPPP and its Regulations. Key obligations for analytics:

| Obligation | How SmartGrow Complies |
|-----------|----------------------|
| **Aviso de Privacidad** (Privacy Notice) | Display a clear privacy notice at registration explaining what data is collected, its purpose (product improvement), and the user's ARCO rights. Must be in Spanish. |
| **Consent** | Obtain explicit opt-in consent for analytics tracking before initializing PostHog. A toggle in onboarding: "Ayudanos a mejorar SmartGrow compartiendo datos de uso anonimos." Default: OFF. |
| **Purpose Limitation** | Analytics data is used exclusively for product improvement and user experience optimization. Never for advertising, profiling, or sale to third parties. |
| **Data Minimization** | Track only the 25 defined events. No free-form data capture. No autocapture. No PII in event properties. |
| **ARCO Rights** (Acceso, Rectificacion, Cancelacion, Oposicion) | Users can request access to, correction of, deletion of, or objection to their analytics data. Provide a contact mechanism in Settings. PostHog supports user deletion via API. |
| **Data Retention** | Analytics events retained for 24 months, then automatically purged. Session recordings retained for 90 days. |
| **Cross-border Transfer** | If using PostHog Cloud (US servers), the Privacy Notice must disclose international data transfer. Self-hosting in Mexico eliminates this requirement. |
| **Security** | PostHog data encrypted at rest and in transit (TLS 1.2+). Self-hosted instance behind VPN. Access restricted to authorized team members. |

### 7.2 Implementation Checklist

- [ ] **Privacy Notice** (`/privacidad`) updated to include analytics data collection disclosure
- [ ] **Consent banner** shown on first app open, before any PostHog initialization
- [ ] **Opt-out mechanism** in Settings page: "Datos y privacidad" toggle
- [ ] **PostHog initialized only after consent** -- no tracking without opt-in
- [ ] **`$ip` property stripped** from all events (configured in PostHog init)
- [ ] **Session recordings mask all inputs** (`maskAllInputs: true`)
- [ ] **`[data-pii]` attribute** added to any DOM element displaying personal data
- [ ] **No PII in custom properties** -- audit all 25 events for accidental PII leakage
- [ ] **User deletion endpoint** -- call `posthog.delete_person(distinct_id)` on ARCO cancellation requests
- [ ] **24-month retention policy** configured in PostHog project settings
- [ ] **INAI registration** -- if SmartGrow processes data of 100+ users, register the database with INAI (Instituto Nacional de Transparencia)

### 7.3 Consent Flow

```
First app open:
  1. Show consent modal (before PostHog init)
  2. "SmartGrow recopila datos anonimos de uso para mejorar tu experiencia.
      No compartimos tus datos con terceros. Puedes desactivar esto
      en cualquier momento desde Configuracion."
  3. [Aceptar] -> store consent in localStorage + Supabase user profile
                -> initialize PostHog
     [No, gracias] -> skip PostHog entirely
                    -> app works normally without analytics
```

---

## 8. Dashboard Specification

### 8.1 Executive Dashboard (PostHog)

Five dashboard tabs, each serving a different analytical question.

---

#### Tab 1: "Retention Overview"

**Question:** Are we keeping users?

**Layout:**

```
+--------------------------------------------------+
|  RETENTION OVERVIEW                    [7d|30d|90d]|
+--------------------------------------------------+
|                                                    |
|  +-----------+ +-----------+ +-----------+         |
|  |  D1 Ret.  | |  D7 Ret.  | |  D30 Ret. |         |
|  |   62%     | |   41%     | |   22%     |         |
|  | (+3% WoW) | | (-1% WoW) | | (+2% MoM) |         |
|  +-----------+ +-----------+ +-----------+         |
|                                                    |
|  [== Retention Curve (line chart) ===============] |
|  X-axis: Days since signup (0-90)                  |
|  Y-axis: % of cohort still active                  |
|  Lines: One per weekly signup cohort, color-coded  |
|                                                    |
|  [== DAU/WAU/MAU (area chart) ==================] |
|  Stacked area showing daily/weekly/monthly uniques |
|  Overlay: DAU/MAU ratio as dotted line             |
|                                                    |
|  [== Stickiness Histogram ======================] |
|  X-axis: Days active in last 30                    |
|  Y-axis: Number of users                           |
|  Shows distribution of engagement depth            |
|                                                    |
+--------------------------------------------------+
```

---

#### Tab 2: "Activation Funnel"

**Question:** Where do new users drop off?

**Layout:**

```
+--------------------------------------------------+
|  ACTIVATION FUNNEL           [Last 7d | 30d | All] |
+--------------------------------------------------+
|                                                    |
|  [== Primary Funnel (horizontal bar) ===========] |
|                                                    |
|  registration_complete       ████████████████ 100% |
|  onboarding_day0_complete    ██████████████   87%  |
|  first_mission_complete      ████████████     74%  |
|  first_minigame_complete     ██████████       58%  |
|  day_3_active                █████████        52%  |
|  day_7_active                ███████          43%  |
|  day_14_active               ██████           31%  |
|  day_30_active               ████             22%  |
|                                                    |
|  Drop-off annotations:                             |
|  "32% drop between minigame and day_3 -- check     |
|   notification delivery for Day 1-2 users"         |
|                                                    |
|  [== Conversion by Signup Method (table) =======] |
|  | Method | D0 Complete | D7 Active | D30 Active | |
|  | Email  |    84%      |   38%     |   18%      | |
|  | Google |    91%      |   47%     |   26%      | |
|                                                    |
+--------------------------------------------------+
```

---

#### Tab 3: "Gamification Health"

**Question:** Is the game loop working?

**Layout:**

```
+--------------------------------------------------+
|  GAMIFICATION HEALTH                      [7 days] |
+--------------------------------------------------+
|                                                    |
|  +---------+ +---------+ +---------+ +---------+  |
|  |Avg Daily| |Mission  | |MiniGame | |Trivia   |  |
|  |XP: 112  | |Comp: 64%| |Play: 33%| |Play: 42%|  |
|  +---------+ +---------+ +---------+ +---------+  |
|                                                    |
|  [== XP Distribution (histogram) ===============] |
|  X-axis: Daily XP buckets (0-50, 50-100, ...)     |
|  Y-axis: % of active users                        |
|  Goal: bell curve centered around 100 XP           |
|                                                    |
|  [== Mission Completion by Type (bar) ==========] |
|  Easy missions:    ████████████████████    89%     |
|  Medium missions:  ██████████████          62%     |
|  Stretch missions: ████████                41%     |
|                                                    |
|  [== Mini-Game Popularity (pie) ================] |
|  Trivia: 38%  Plaga: 24%  Riego: 20%              |
|  Diagnostico: 12%  Fertilizacion: 6%              |
|                                                    |
|  [== Streak Distribution (bar) =================] |
|  1-3 days: 45%  |  4-6 days: 22%                  |
|  7-14 days: 18% |  15-30 days: 10%                |
|  30+ days: 5%                                      |
|                                                    |
|  [== Hearts Depletion Rate (line, daily) =======] |
|  Target: < 10% of sessions. Alert if > 15%.       |
|                                                    |
+--------------------------------------------------+
```

---

#### Tab 4: "Agricultural Value"

**Question:** Is the farming utility delivering real value?

**Layout:**

```
+--------------------------------------------------+
|  AGRICULTURAL VALUE                       [30 days]|
+--------------------------------------------------+
|                                                    |
|  +-----------+ +-----------+ +-----------+         |
|  |Alert Resp.| |Resolution | |Sensor     |         |
|  |Time: 2.1h | |Rate: 73%  | |Checks: 4.2|         |
|  +-----------+ +-----------+ +-----------+         |
|                                                    |
|  [== Alert Response Time (line, daily median) ==] |
|  X-axis: Date                                      |
|  Y-axis: Median minutes to first view              |
|  Target line at 240 minutes (4 hours)              |
|                                                    |
|  [== Alert Resolution by Type (stacked bar) ====] |
|  Each bar = alert type                             |
|  Segments: minigame | manual | dismissed           |
|                                                    |
|  [== Alerts by Severity Over Time (area) =======] |
|  Track if alta-severity alerts are decreasing      |
|  (indicates farmers are learning)                  |
|                                                    |
+--------------------------------------------------+
```

---

#### Tab 5: "Cohort & Segments"

**Question:** Which user segments behave differently?

**Layout:**

```
+--------------------------------------------------+
|  COHORTS & SEGMENTS                                |
+--------------------------------------------------+
|                                                    |
|  [== Retention by Signup Week (cohort table) ====] |
|  Rows: Signup week                                 |
|  Columns: Week 0, Week 1, Week 2, ... Week 12     |
|  Cells: % of cohort active (color-coded heatmap)   |
|                                                    |
|  [== Segments Comparison =======================] |
|  Dropdown: Compare by [Region | Plan | Crop Type]  |
|                                                    |
|  Segment A: Nuevo Leon maiz farmers                |
|  Segment B: Jalisco berry farmers                  |
|                                                    |
|  Side-by-side: D7 retention, avg XP, mission rate  |
|                                                    |
|  [== Feature Flag Impact (if A/B testing) ======] |
|  Variant A (control): D7 = 38%                     |
|  Variant B (new onboarding): D7 = 46%              |
|  Statistical significance: p = 0.02                |
|                                                    |
+--------------------------------------------------+
```

---

### 8.2 Alerts & Monitors (PostHog Actions)

Set up automated alerts for metric degradation:

| Alert | Condition | Channel |
|-------|-----------|---------|
| D1 retention drop | D1 < 50% for 3 consecutive days | Slack + Email |
| D7 retention drop | D7 < 30% for weekly cohort | Slack + Email |
| Hearts depletion spike | > 15% of sessions deplete hearts | Slack |
| Mission completion drop | Daily mission completion < 50% | Slack |
| Onboarding drop-off | Day0 completion < 75% | Slack (urgent) |
| Error spike | PostHog error events > 2x baseline | Slack (urgent) |

---

## Appendix: Event Volume Estimates

For capacity planning (PostHog free tier = 1M events/month):

| Scenario | DAU | Events/user/day | Monthly Events |
|----------|-----|-----------------|----------------|
| CAETEC Pilot | 50 | ~12 | 18,000 |
| Early Growth | 200 | ~15 | 90,000 |
| Product-Market Fit | 1,000 | ~15 | 450,000 |
| Scale | 5,000 | ~15 | 2,250,000 (self-host) |

At 15 events per user per day (typical: app_open, briefing_viewed, 3x mission events, 2x minigame events, alert events, streak, background), the free tier comfortably supports up to ~2,200 DAU.
