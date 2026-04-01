# SmartGrow Revenue Model

> Complete monetization strategy for a gamified agriculture app targeting Mexican farmers.
>
> Author: X1 Revenue Strategist | Date: 2026-03-30
> Dependencies: `docs/MASTER_PLAN.md`, `src/data/pricing.ts`, `src/lib/planLimits.ts`

---

## Table of Contents

1. [Market Reality: Mexican Farmer Economics](#1-market-reality)
2. [Freemium Tier Architecture](#2-freemium-tiers)
3. [Pricing for Mexico](#3-pricing)
4. [In-App Economy](#4-in-app-economy)
5. [B2B Revenue Streams](#5-b2b-revenue)
6. [Growth Projections](#6-growth-projections)
7. [Ethical Boundaries](#7-ethical-boundaries)
8. [Implementation Roadmap](#8-implementation-roadmap)

---

## 1. MARKET REALITY

### Mexican Agricultural Income by Farm Size

Understanding farmer purchasing power is the foundation of every pricing decision.

| Segment | Hectares | Estimated Annual Net Income (MXN) | Monthly Disposable for Tech | % of Mexican Farms | Profile |
|---------|----------|-----------------------------------|-----------------------------|--------------------|---------|
| Subsistence | <5 ha | $40,000--$80,000 | $0--$100 | ~55% | Corn/bean, rain-fed, family labor. Cannot pay for software. |
| Small Commercial | 5--10 ha | $80,000--$200,000 | $100--$500 | ~25% | Some irrigation, sells at local market. Price-sensitive but tech-curious. |
| Medium Commercial | 10--50 ha | $200,000--$800,000 | $500--$2,000 | ~12% | Organized operation, hires labor, may export. Core paying customer. |
| Large Commercial | 50--200 ha | $800,000--$5,000,000+ | $2,000--$10,000+ | ~6% | Professional operation, multiple crops, active tech adopter. |
| Agroindustrial / Cooperative | 200+ ha | $5,000,000+ | $10,000+ | ~2% | Corporate farming, multiple properties, dedicated agronomy staff. |

**Sources:** INEGI Censo Agropecuario 2022, SIAP crop income data, CONEVAL poverty thresholds for rural Mexico, Fideicomisos Instituidos en Relacion con la Agricultura (FIRA) reports.

### Key Constraints

- **Rural connectivity:** 40--60% of small farmers have smartphones, but 3G/spotty coverage is common. WhatsApp works; heavy web apps do not always work.
- **Payment methods:** Most small farmers lack credit cards. OXXO cash deposits, bank transfers (SPEI), and mobile wallets (Mercado Pago, Clip) are essential.
- **Trust threshold:** Farmers commit to annual tools at planting season, not randomly. Sales cycle aligns with agricultural calendar (March--May for spring-summer, Sept--Nov for fall-winter).
- **Existing competition:** AgTech platforms in Mexico (Verqor, Agroalimentacion, SIMA) charge $200--$2,000 MXN/month. Most target medium-to-large operations. No gamified competitor exists in LATAM.

---

## 2. FREEMIUM TIERS

### Design Principle

The free tier must deliver enough value that a farmer would recommend SmartGrow to a neighbor. The paid tiers must deliver enough additional value that the farmer says "I am losing money by NOT paying." Gamification is the bridge -- it is free, it hooks the user, and it surfaces the premium features they are missing.

### Tier Matrix

| Feature | Comunidad (Free) | Basico ($299/mo) | Pro ($599/mo) | Cooperativa (Custom) |
|---------|:-:|:-:|:-:|:-:|
| **Core Ag Features** | | | | |
| Plots (terrenos) | 1 | 5 | 20 | Unlimited |
| Satellite imagery | 1/month (NDVI only) | Weekly (NDVI+NDWI+EVI) | Every 5 days (full suite + temp) | Every 5 days + priority |
| Alert system | Critical only | All alerts | All + predictions | All + predictions + custom rules |
| History depth | 30 days | 12 months | 3 years | 5 years |
| Export (PDF/Excel/GeoJSON) | -- | PDF + Excel | Full suite | Full + API |
| AI Assistant (CampoAI) | -- | -- | Full access | Full + custom training |
| Users per account | 1 | 2 | 5 | Unlimited |
| **Gamification** | | | | |
| Guardian narrative + PlantaGuardiana | Full | Full | Full | Full |
| Streaks, XP, levels | Full | Full | Full | Full |
| Daily missions (3/day) | Full | Full | Full | Full |
| Mini-games (alert-triggered) | Full | Full | Full | Full |
| Leaderboard / Leagues | View only | View only | Full participation | Full + private leagues |
| Daily Spin Wheel (Ruleta) | 1 spin/day | 1 spin/day | 2 spins/day | 2 spins/day |
| **Premium Gamification** | | | | |
| Streak Freezes (free/week) | 0 | 1 | 2 | 2 |
| Extra streak freezes (purchasable) | -- | With coins | With coins | With coins |
| Premium PlantaGuardiana skins | -- | 3 exclusive | All exclusive | All + cooperative badge |
| Monthly Harvest Report (AI) | -- | Basic | Full narrative + shareable | Full + agronomist annotations |
| Savings Tracker | -- | Basic estimate | Detailed per-plot | Multi-farm aggregate |
| Trivia Agricola extra attempts | 1/day | 1/day | 3/day | 3/day |
| **Support** | | | | |
| Support channel | FAQ only | WhatsApp (72h) | Priority (24--48h) | Dedicated + SLA |
| Onboarding | Self-service | Self-service | Guided setup call | In-field training |

### Why Gamification Is Free

This is a deliberate strategic choice, not generosity:

1. **Gamification is the retention engine.** Gating it behind payment means users churn before they ever experience the hook. Dead users generate zero revenue.
2. **The free gamification layer surfaces the value of paid features.** When a mission says "Check your weekly NDVI trends" and the free user only gets monthly imagery, they feel the limitation organically. No hard sell needed.
3. **Network effects require scale.** Leagues, cooperative challenges, and social proof notifications need a large active user base. Free gamification fills the leagues.
4. **The conversion lever is agricultural depth, not game features.** Farmers pay for more plots, more frequent satellite data, longer history, and predictions -- the tools that make them money.

### What Changed from Current `planLimits.ts`

The existing `planLimits.ts` gates gamification behind Basico and leaderboard behind Cooperativa. This must change:

| Feature | Current Gate | Recommended Gate | Reason |
|---------|-------------|-----------------|--------|
| `gamificacion` | Basico+ | All tiers (including Comunidad) | Gamification IS retention. Free users must experience it. |
| `leaderboard` | Cooperativa only | View: all tiers. Participate: Pro+ | Seeing the leaderboard creates aspiration. Participation rewards paying users. |
| `alertas` | Basico+ | Critical alerts: all tiers. Full alerts: Basico+ | Critical alerts are an ethical requirement (see Section 7). |

---

## 3. PRICING

### Current Pricing (from `src/data/pricing.ts`)

Already implemented and well-structured. Summary:

| Plan | Monthly (MXN) | Annual (MXN) | Daily Equivalent |
|------|:---:|:---:|:---:|
| Comunidad | Free | Free | $0 |
| Basico (10 ha) | $299 | $2,990 | $10 |
| Basico (50 ha) | $999 | $9,990 | $33 |
| Pro (10 ha) | $599 | $5,990 | $20 |
| Pro (50 ha) | $1,999 | $19,990 | $67 |
| Pro (200 ha) | $5,499 | $54,990 | $183 |
| Cooperativa | Custom | From $69,990/yr | -- |

### Pricing Validation Against Farmer Economics

| Segment | Monthly Income | SmartGrow Cost | % of Income | Verdict |
|---------|:---:|:---:|:---:|---------|
| Small (5--10 ha) on Basico | $10,000--$16,000 | $299 | 1.9--3.0% | Affordable if ROI is demonstrated |
| Medium (10--50 ha) on Basico | $16,000--$66,000 | $599--$999 | 0.9--3.7% | Strong value zone |
| Medium (10--50 ha) on Pro | $16,000--$66,000 | $1,199--$1,999 | 1.8--12.5% | Upper limit for smaller medium farms |
| Large (50--200 ha) on Pro | $66,000--$416,000 | $3,399--$5,499 | 0.8--8.3% | Comfortable for organized operations |

**Rule of thumb:** Agricultural technology should cost <3% of net income to achieve mass adoption. SmartGrow Basico hits this target for small-medium farms. Pro is accessible for medium-large.

### Competitive Landscape in LATAM

| Competitor | Market | Price Range (MXN/mo) | Model | Gamification |
|-----------|--------|:---:|-------|:---:|
| Verqor (Mexico) | Credit scoring for ag | Free (revenue from lending) | B2B2C | None |
| Agrobit (Argentina) | Precision ag | $800--$4,000 | SaaS per ha | None |
| Agrosmart (Brazil) | IoT + monitoring | $1,500--$8,000 | SaaS + hardware | None |
| Climate FieldView (Bayer) | Data platform | Free--$2,000 | Freemium | None |
| Plantix (Germany/India) | Crop diagnostics | Free (B2B model) | Ad-supported + B2B | Minimal |
| **SmartGrow** | Full-stack gamified | $0--$5,499 | Freemium + in-app + B2B | **Full Duolingo-level** |

SmartGrow's gamification layer is a genuine competitive moat. No agricultural platform in LATAM uses retention-driven game design. This means SmartGrow can acquire users at lower CAC (gamification drives word-of-mouth) and retain them longer (the compounding retention stack from the Master Plan).

### Recommended Pricing Adjustments

1. **Introduce a "Guardian" annual discount.** Current annual pricing is ~2 months free (16.7% discount). Increase to 3 months free (25% discount) for first-year users to lock in retention during the critical first growing season.

2. **Add a "Cosecha" (Harvest) payment option.** Many small farmers earn income at harvest, not monthly. Offer a semi-annual plan aligned with the two main growing seasons: Primavera-Verano (March--September) and Otono-Invierno (September--March). Price at 5x monthly rate (1 month free per cycle).

3. **OXXO/SPEI payment integration.** Required for small farmer segment. Partner with Stripe Mexico, Conekta, or Mercado Pago for cash payment support.

4. **Student/NGO discount.** Already in FAQ (50% off Pro). Formalize and extend to government agricultural extension agents.

### Price Points Summary (Recommended)

| Plan | Monthly | Semi-Annual (Cosecha) | Annual (Guardian) |
|------|:---:|:---:|:---:|
| Comunidad | Free | Free | Free |
| Basico 10 ha | $299 | $1,495 (5x) | $2,690 (9x = 25% off) |
| Basico 30 ha | $599 | $2,995 | $5,390 |
| Pro 10 ha | $599 | $2,995 | $5,390 |
| Pro 50 ha | $1,999 | $9,995 | $17,990 |
| Pro 200 ha | $5,499 | $27,495 | $49,490 |
| Cooperativa | Custom | Custom | From $69,990 |

---

## 4. IN-APP ECONOMY

### Dual Currency System

SmartGrow operates two currencies, following the proven mobile game model (Duolingo, Clash Royale, Fortnite):

#### Monedas (Soft Currency -- Earned Through Play)

- **Earned by:** Completing missions, mini-games, daily spin wheel, streak bonuses, league placement rewards.
- **Spent on:** Cosmetic items (PlantaGuardiana skins, accessories, themes), streak freezes, extra hearts, non-critical power-ups.
- **Earn rate:** ~30--80 monedas per active day (depending on engagement depth).
- **Design goal:** The farmer should always feel like they are making progress toward something in the shop. A desirable skin should cost 7--14 days of active play.

Current earn rates (from `xpConfig.ts`):

| Action | Monedas Earned |
|--------|:---:|
| Mini-game: Riego | 15 |
| Mini-game: Plaga | 12 |
| Mini-game: Diagnostico | 10 |
| Mini-game: Fertilizacion | 13 |
| Mini-game: Trivia (per question) | 3 |
| Complete daily mission | 5 |
| Daily spin wheel (average) | ~15 |
| **Total active day estimate** | **~60--80** |

#### Gemas (Hard Currency -- Purchased with Real Money)

Gemas are the premium currency. They cannot be earned through normal gameplay (except very small amounts from rare achievements or seasonal events).

**Price Points (MXN):**

| Package | Gemas | Price (MXN) | Price per Gema | Bonus | Best For |
|---------|:---:|:---:|:---:|:---:|---------|
| Punado | 50 | $29 | $0.58 | -- | Impulse buy, first purchase |
| Bolsa | 120 | $59 | $0.49 | +20% value | Regular small spender |
| Cofre | 300 | $129 | $0.43 | +50% value | Monthly spender |
| Tesoro | 700 | $249 | $0.36 | +100% value | Power user, best value |
| Cosecha Dorada | 1,500 | $449 | $0.30 | +150% value | Whale package |

**Gema spend sinks:**

| Item | Gema Cost | Equivalent MXN | Notes |
|------|:---:|:---:|-------|
| Streak Freeze (1 day) | 10 | ~$5 | Available for monedas too (200 monedas). Gemas = instant. |
| Extra hearts (+1) | 5 | ~$2.50 | Also regenerate over time (1 heart per 4 hours). |
| Unlimited hearts (24h) | 25 | ~$12.50 | Power session mode. |
| Premium PlantaGuardiana skin | 50--200 | $25--$100 | Cosmetic. Tiered by rarity. |
| Premium accessory | 20--80 | $10--$40 | Cosmetic. |
| Extra Trivia attempt | 15 | ~$7.50 | Only if daily limit reached. |
| Bonus XP (2x for 1 hour) | 30 | ~$15 | Does not affect real farming data. Gamification only. |
| Monthly Harvest Report upgrade | 40 | ~$20 | Adds shareable infographic card to free report. |

### Conversion Funnel Design

The path from free user to first purchase is the most critical monetization moment.

```
Stage 1: FREE USER (Day 1-7)
  - Full gamification access
  - Earns monedas through gameplay
  - Sees premium items in Tienda marked with gema icon
  - PlantaGuardiana grows, user invests emotionally

Stage 2: WINDOW OF DESIRE (Day 7-14)
  - User hits first streak freeze need (missed a day)
  - Sees premium skins on other players in league
  - Runs out of hearts during a challenging mini-game session
  - Offered a "Guardian Welcome Pack": 100 gemas for $29 (one-time discount)

Stage 3: FIRST PURCHASE (Day 10-21)
  - Triggered by loss aversion (streak about to break) or
  - Social comparison (league rival has a cooler PlantaGuardiana) or
  - Convenience (wants unlimited hearts for a weekend session)
  - Average first purchase: $29-$59 MXN

Stage 4: SUBSCRIPTION CONSIDERATION (Day 21-45)
  - User has experienced the free tier's agricultural limitations
  - Missions reference features they cannot access ("Check NDVI trend" but only has 1 image/month)
  - Offer: "Upgrade to Basico and unlock weekly satellite images. Your field deserves better data."
  - Discount for first 3 months: $199/mo instead of $299/mo

Stage 5: RETAINED SUBSCRIBER (Day 45+)
  - Subscription value proven through agricultural ROI
  - Continued gema spending on cosmetics + convenience
  - Target: $50-$100 MXN/month in gema spend on top of subscription
```

### Key Monetization Metrics to Track

| Metric | Target | Industry Benchmark |
|--------|:---:|:---:|
| Free-to-paid conversion (subscription) | 5--8% | Duolingo: 8.6% (2025), Spotify: 6%, avg. app: 2--5% |
| First gema purchase rate | 10--15% | Mobile games: 5--15% depending on genre |
| ARPPU (Average Revenue Per Paying User, monthly) | $200--$400 MXN | Duolingo: ~$12 USD (~$200 MXN) |
| ARPU (Average Revenue Per User, monthly, all users) | $20--$50 MXN | Duolingo: ~$1.40 USD (~$24 MXN) |
| Subscription churn (monthly) | <5% | B2B SaaS agriculture: 3--7% |
| LTV (Lifetime Value per paying user) | $3,000--$8,000 MXN | 12--24 month average tenure |
| CAC (Customer Acquisition Cost) | <$150 MXN | Target: word-of-mouth + organic via gamification virality |
| LTV:CAC ratio | >5:1 | Healthy SaaS benchmark: >3:1 |

---

## 5. B2B REVENUE

B2B is where SmartGrow's revenue model scales beyond individual farmer subscriptions. The combination of anonymized agricultural data + engaged farmer base is extremely valuable to agribusiness.

### 5A. Anonymized Data Aggregation

**What SmartGrow collects (with user consent):**
- Satellite-derived crop health indices across thousands of plots
- Alert patterns (pest outbreaks, drought stress, nutrient deficiency timing)
- Regional planting/harvest timing data
- Farmer response patterns to various conditions
- Mini-game performance (proxy for agricultural knowledge levels)

**Who buys this data:**

| Buyer | What They Want | Value Proposition | Revenue Model |
|-------|---------------|-------------------|---------------|
| Seed companies (Bayer, Syngenta, Corteva) | Regional crop performance by variety | Validate seed performance claims with independent field data | License: $500,000--$2,000,000 MXN/year per region |
| Insurance companies (Agroasemex, ProAgro) | Real-time crop health to price parametric insurance | Reduce claims, price risk more accurately | Per-query API: $5--$50 MXN per plot assessment |
| Government (SADER/SIAP) | Regional agricultural intelligence | Early warning for food security, subsidy targeting | Annual contract: $1,000,000--$5,000,000 MXN |
| Commodity traders | Harvest timing predictions | Improve procurement timing, reduce spoilage | Subscription: $200,000--$1,000,000 MXN/year |
| Research institutions (INIFAP, CIMMYT) | Anonymized field trial data | Accelerate crop research, validate models | Discounted or data-exchange partnerships |

**Privacy requirements:**
- All data anonymized and aggregated (minimum cluster of 50 farmers per data point)
- Explicit opt-in at registration with clear Spanish-language explanation
- Users can opt out at any time without losing app functionality
- Compliant with Ley Federal de Proteccion de Datos Personales en Posesion de los Particulares (LFPDPPP)

**Estimated revenue at scale:**
- 10,000 active farmers: $500,000--$2,000,000 MXN/year
- 50,000 active farmers: $5,000,000--$15,000,000 MXN/year
- 100,000+ active farmers: $15,000,000--$50,000,000 MXN/year

### 5B. Sponsored Missions (Agribusiness Partnerships)

The gamification system creates a unique advertising channel: **missions sponsored by agricultural companies** that deliver genuine educational value while promoting products.

**How it works:**

1. A fertilizer company (e.g., Yara, Fertinal) sponsors a weekly mission: "Learn about nitrogen management for your crop."
2. The mission includes a mini-game (Receta de Suelo) with educational content about nitrogen.
3. Upon completion, the farmer earns XP + coins + sees: "Sponsored by Yara. Learn more about YaraMila for your region."
4. The farmer can optionally request a free sample or dealer contact.

**Pricing model:**

| Package | What Brand Gets | Price (MXN/month) |
|---------|----------------|:---:|
| Mission Sponsor (1 weekly mission) | Branded mission, logo in completion screen, opt-in lead gen | $50,000--$150,000 |
| Learning Path Sponsor (entire knowledge track) | Brand throughout a 10-node educational path | $200,000--$500,000 |
| Seasonal Challenge Sponsor | Brand on a month-long themed challenge | $300,000--$800,000 |
| Exclusive Regional Sponsor | All sponsored content in a geographic region | $500,000--$2,000,000 |

**Why brands will pay:**
- Direct access to engaged, active farmers (not passive ad impressions)
- Educational content creates positive brand association
- Lead generation with intent signal (farmer completed a mission about the exact problem the product solves)
- Measurable: completion rates, opt-in rates, lead quality

**Ethical guardrails:**
- Sponsored missions must contain genuinely useful educational content. No pure ads.
- Brand integration must be clearly labeled as "Patrocinado por [Brand]."
- Farmers must never be penalized for skipping or ignoring sponsored content.
- Maximum 1 sponsored mission per week (out of 21+ weekly missions). Sponsorship never exceeds 5% of content.
- Product recommendations must be relevant to the farmer's actual crop and region.

### 5C. White-Label for Agricultural Cooperatives

Cooperatives (ejidos, SPR, cooperative societies) represent organized groups of 20--500+ farmers who share resources and make collective decisions.

**Product:** SmartGrow Cooperativa -- a white-labeled version with:
- Cooperative branding (logo, colors, custom PlantaGuardiana variants)
- Multi-farm dashboard with aggregated view
- Internal leagues (farmers within the cooperative compete)
- Agronomist portal (see all plots, assign missions, generate reports)
- Bulk pricing: significantly cheaper per farmer than individual plans

**Pricing:**

| Cooperative Size | Monthly per Farmer (MXN) | Total Monthly (MXN) | Includes |
|-----------------|:---:|:---:|---------|
| 20--50 farmers | $99 | $1,980--$4,950 | Pro features + coop dashboard |
| 50--150 farmers | $79 | $3,950--$11,850 | Pro features + coop dashboard + agronomist portal |
| 150--500 farmers | $59 | $8,850--$29,500 | Full suite + dedicated support + custom branding |
| 500+ farmers | Custom | Custom | Enterprise agreement |

**Target cooperatives in Mexico:**
- ANEC (Asociacion Nacional de Empresas Comercializadoras) -- 60,000+ member farmers
- SPRs (Sociedades de Produccion Rural) -- thousands across Mexico
- Ejido communities -- 31,000+ ejidos in Mexico
- PRODUCE foundations (state-level agricultural development)

### 5D. Government Program Integration (SADER / Programas Federales)

The Mexican government spends ~$65,000,000,000 MXN annually on agricultural support programs. SmartGrow can be the monitoring and compliance layer.

**Opportunities:**

| Program | How SmartGrow Fits | Revenue Model |
|---------|-------------------|---------------|
| **Fertilizantes para el Bienestar** | Track fertilizer application and crop response. Verify subsidy effectiveness. | Per-beneficiary fee: $20--$50 MXN/farmer/cycle |
| **Produccion para el Bienestar** | Monitor production on subsidized plots. Satellite verification of declared crops. | Government contract: per-plot monitoring |
| **Seguro Agricola Catastrofico** | Real-time damage assessment after weather events. Replace manual verification. | Per-assessment fee + annual license |
| **Credito Ganadero a la Palabra** | Monitoring for livestock operations (future expansion). | Per-operation monitoring fee |
| **State-level SAGARPA programs** | Each state has agricultural development budgets. SmartGrow as the official monitoring tool. | State-level licensing: $500,000--$5,000,000 MXN/year per state |

**Go-to-market for government:**
1. Pilot with 1 state (Nuevo Leon / CAETEC connection). Free for 500 farmers.
2. Demonstrate ROI: reduced subsidy waste, better crop outcomes, farmer adoption metrics.
3. Scale to federal via SADER presentation with pilot data.
4. Revenue target: $10,000,000--$50,000,000 MXN/year at federal scale.

---

## 6. GROWTH PROJECTIONS

### Total Addressable Market (TAM)

| Metric | Value | Source |
|--------|-------|--------|
| Total agricultural production units in Mexico | 5,900,000 | INEGI Censo Agropecuario 2022 |
| Units with smartphone access | ~2,400,000 (40%) | INEGI ENDUTIH + GSMA Mobile for Agriculture |
| Units with >5 ha (potential paying customers) | ~1,200,000 (20%) | INEGI farm size distribution |
| Units with >5 ha AND smartphone | ~700,000 | Cross-referenced estimate |
| Realistic serviceable addressable market (first 5 years) | ~200,000 | Focus: irrigated agriculture in progressive states |

### Target States (Phase 1)

| State | Why | Irrigated Ha | Farm Units >5 ha | Notes |
|-------|-----|:---:|:---:|-------|
| Sinaloa | Mexico's breadbasket, tech-forward | 800,000+ | 35,000+ | Corn, tomato, high-value crops |
| Jalisco | Largest ag economy, diverse crops | 500,000+ | 45,000+ | Avocado, berries, corn, livestock |
| Sonora | Large commercial farms, irrigation-heavy | 600,000+ | 20,000+ | Wheat, cotton, grapes |
| Guanajuato | Intensive ag, water stress issues | 400,000+ | 30,000+ | Vegetables, grains, strawberry |
| Nuevo Leon | CAETEC connection, pilot state | 100,000+ | 8,000+ | Citrus, sorghum, crops under glass |
| Michoacan | Avocado capital, export-focused | 300,000+ | 25,000+ | Avocado, berries, lemon |

### User Growth Timeline

| Month | Free Users | Paid Users | Conversion | Revenue Source |
|:---:|:---:|:---:|:---:|---------|
| 1 | 500 | 0 | 0% | -- (pilot/beta phase) |
| 3 | 2,000 | 50 | 2.5% | Subscriptions only |
| 6 | 8,000 | 400 | 5% | Subscriptions + first gema sales |
| 12 | 25,000 | 1,500 | 6% | Subscriptions + gemas + first B2B pilot |
| 18 | 50,000 | 3,500 | 7% | All streams active |
| 24 | 100,000 | 8,000 | 8% | Full model at scale |

### Revenue Timeline

| Month | Subscription MRR (MXN) | In-App (Gemas) | B2B | Total Monthly | Annual Run Rate |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 | $0 | $0 | $0 | $0 | $0 |
| 3 | $20,000 | $2,000 | $0 | $22,000 | $264,000 |
| 6 | $160,000 | $30,000 | $0 | $190,000 | $2,280,000 |
| 12 | $750,000 | $150,000 | $200,000 | $1,100,000 | $13,200,000 |
| 18 | $1,750,000 | $350,000 | $800,000 | $2,900,000 | $34,800,000 |
| 24 | $4,000,000 | $800,000 | $2,500,000 | $7,300,000 | $87,600,000 |

**Assumptions:**
- Average subscription: $500 MXN/month (weighted across tiers and ha ranges)
- Gema ARPU among buyers: $80 MXN/month, 15% of active users buy
- B2B ramps starting Month 9 with first data licensing deal
- Churn: 5% monthly for subscriptions (conservative)
- Growth: 30% month-over-month for first 12 months (driven by gamification virality + agricultural season alignment), decelerating to 15% in months 13--24

### Revenue Mix at Month 24

```
Subscriptions (C2C):     55%    $4,000,000/mo
In-App Economy (Gemas):  11%    $800,000/mo
B2B Data Licensing:      15%    $1,100,000/mo
Sponsored Missions:      10%    $730,000/mo
Government Contracts:     6%    $440,000/mo
White-Label / Coop:       3%    $230,000/mo
                        ----
Total:                  100%    $7,300,000/mo
```

### Break-Even Analysis

| Cost Category | Monthly at Scale (MXN) |
|--------------|:---:|
| Satellite data (Sentinel free + Planet commercial) | $300,000 |
| Cloud infrastructure (Supabase, Vercel, edge functions) | $200,000 |
| Team (engineering, agronomists, support, ops) | $1,500,000 |
| Marketing + farmer acquisition | $500,000 |
| Payment processing fees (3--4%) | $220,000 |
| **Total monthly costs** | **$2,720,000** |
| **Break-even point** | **~Month 14 ($2,900,000 MRR)** |

---

## 7. ETHICAL BOUNDARIES

### Things That Must NEVER Be Paywalled

These are non-negotiable. Violating them would harm farmers and destroy trust.

| Feature | Why It Must Be Free | Implementation |
|---------|-------------------|----------------|
| **Critical alerts** (pest outbreak, frost, extreme weather, irrigation failure) | A farmer who misses a critical alert because they did not pay could lose an entire crop. This is a livelihood issue. | Free on all tiers. Include WhatsApp/SMS fallback for offline users. |
| **Basic field health status** (green/yellow/red) | A farmer must always know if their crop is in danger. This is the minimum viable utility. | Free. 1 satellite image/month provides this. |
| **Core gamification** (streaks, XP, missions, PlantaGuardiana) | Gating the retention engine behind payment kills the entire growth model. | Free on all tiers. |
| **Educational content** (mini-game knowledge, agricultural tips) | Agricultural knowledge should not be paywalled. SmartGrow's mission is farmer empowerment. | Free. Sponsored missions fund the content creation. |
| **Offline cached data** (when built) | Rural connectivity gaps should not prevent access to already-downloaded information. | Free. Cache is a feature of the app, not a premium upsell. |
| **Emergency response guidance** | If SmartGrow detects a serious issue, the farmer must receive actionable guidance regardless of plan. | Free. Generic guidance for all; detailed per-plot analysis for paid. |

### Exploitative Patterns to Avoid

| Anti-Pattern | Why It Is Harmful | SmartGrow's Approach |
|-------------|-------------------|---------------------|
| **Energy systems that block core functionality** | Hearts in Duolingo block learning. In SmartGrow, hearts should NEVER block a farmer from checking their field. | Hearts affect only mini-game attempts, not core monitoring. Hearts regenerate fully in 20 hours (5 hearts x 4 hours each). |
| **Streak anxiety weaponized for purchases** | Pressuring farmers to buy streak freezes creates toxic engagement. | 1 free streak freeze per week (Basico+). Streaks are motivational, never coercive. Breaking a streak does not erase achievements or levels. |
| **Loot boxes / gambling mechanics** | The Ruleta Diaria (daily spin) must not become a gambling mechanism. | Spin is 1/day, free, with transparent odds. No option to buy more spins. Prizes are cosmetic or small boosts, never essential. |
| **Dark patterns in subscription flow** | Hidden auto-renewals, difficult cancellation. | Cancel any time, 1-tap in settings. 30-day data retention after cancellation. Clear billing communication in Spanish. |
| **Pay-to-win in leagues** | If paying users dominate leagues, free users disengage. | XP boosts from gemas are capped (2x for 1 hour, max once per day). League placement is 90% activity-driven, not spend-driven. |
| **Essential data held hostage** | "Your NDVI data shows a problem... upgrade to see details!" | Free users see basic status (healthy/warning/critical). Paid users see indices, trends, and predictions. The free user is never left in the dark about whether their crop is at risk. |
| **Aggressive notification selling** | "Your streak is about to break! Buy a freeze NOW!" | Notification escalation follows the Master Plan's 5-stage system. Selling is never the primary message of a notification. |

### The Ethical Test

Before shipping any monetization feature, apply this test:

1. **Would I show this to a subsistence farmer's family?** If the feature could cause a farmer to spend money they cannot afford, or to miss critical information because they did not pay, it fails.
2. **Does this make farming better or just make SmartGrow richer?** Every monetization feature must have a plausible "farmer benefit" justification.
3. **If a journalist wrote about this, would we be proud?** "AgTech app withholds pest alerts from farmers who don't pay" is a headline that would kill SmartGrow.

---

## 8. IMPLEMENTATION ROADMAP

### Phase A: Foundation (Months 1--3)

| Priority | Task | Revenue Impact |
|----------|------|---------------|
| A1 | Update `planLimits.ts`: gamification = free for all tiers, critical alerts = free for all | Enables retention engine for free users |
| A2 | Implement Gema currency system (DB table, purchase flow, spend sinks) | Enables in-app revenue |
| A3 | Integrate OXXO/SPEI payment via Conekta or Stripe Mexico | Unlocks small farmer payment |
| A4 | Build "Guardian Welcome Pack" first-purchase offer (triggered at Day 7--14) | First-purchase conversion |
| A5 | Implement subscription management (upgrade/downgrade/cancel) | Reduces friction to paid conversion |
| A6 | Add Cosecha (semi-annual) billing cycle option | Aligns with farmer cash flow |

### Phase B: In-App Economy (Months 3--6)

| Priority | Task | Revenue Impact |
|----------|------|---------------|
| B1 | Expand Tienda with gema-priced premium items (skins, accessories, power-ups) | Gema spend sinks |
| B2 | Implement streak freeze purchase flow (monedas OR gemas) | High-demand convenience item |
| B3 | Build subscription upsell triggers (mission references locked features) | Organic upgrade prompts |
| B4 | Add shareable Monthly Harvest Report (premium upgrade for enhanced version) | Social virality + premium upsell |
| B5 | Implement referral system: "Invite a farmer, both get 50 gemas" | Viral growth at $15 MXN CAC |

### Phase C: B2B Pipeline (Months 6--12)

| Priority | Task | Revenue Impact |
|----------|------|---------------|
| C1 | Build anonymized data aggregation API | Enables data licensing |
| C2 | Create sponsored mission framework (brand integration in mission system) | Enables sponsored content |
| C3 | Pilot data deal with 1 seed/fertilizer company | First B2B revenue |
| C4 | Build cooperative white-label configuration system | Enables coop deals |
| C5 | Government pilot proposal (SADER / state SAGARPA) | Long-term government revenue |

### Phase D: Scale (Months 12--24)

| Priority | Task | Revenue Impact |
|----------|------|---------------|
| D1 | Expand to 3+ Mexican states | User base growth |
| D2 | Sign 3--5 B2B data licensing deals | B2B revenue ramp |
| D3 | Launch cooperative program in 5+ cooperatives | Coop revenue |
| D4 | Federal government contract pursuit | Government revenue |
| D5 | International expansion research (Colombia, Peru, Central America) | Future TAM expansion |

---

## APPENDIX: Files to Modify

| File | Change Required | Section Reference |
|------|----------------|-------------------|
| `src/lib/planLimits.ts` | Set `gamificacion: true` for `comunidad`. Add `alertas_criticas: true` for all tiers. Change leaderboard to `view: all, participate: pro+`. | Section 2 |
| `src/data/pricing.ts` | Add Cosecha (semi-annual) pricing tier. Add Guardian annual discount (25% off). | Section 3 |
| `src/types/gamificacion.ts` | Add `GemaTransaction` type, `GemaPackage` type. Extend `EconomiaUsuario` with `gemas` field. | Section 4 |
| `src/hooks/useEconomia.ts` | Add `gainGemas`, `spendGemas` mutations. | Section 4 |
| `src/hooks/useTienda.ts` | Support dual-currency pricing (monedas OR gemas). | Section 4 |
| `src/lib/xpConfig.ts` | No changes. Current coin earn rates are well-calibrated. | Section 4 |
| New: `src/lib/conversionEngine.ts` | Upsell trigger logic: when to show upgrade prompts based on user behavior. | Section 4 |
| New: `src/hooks/useReferral.ts` | Referral tracking and reward system. | Phase B |
| New: `supabase/functions/process-gema-purchase/` | Server-side gema purchase validation. | Section 4 |
| New: `supabase/migrations/xxx_add_gemas.sql` | Add `gemas` column to `economia_usuario`, add `gema_transactions` table, add `gema_packages` table. | Section 4 |

---

*This document is the revenue strategy counterpart to `docs/MASTER_PLAN.md`. Every monetization decision should trace back to a specific section here, and every feature decision should validate against Section 7 (Ethical Boundaries) before shipping.*
