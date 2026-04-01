# Persona Evaluation: Ing. Mariana Lopez

> **Persona**: Ing. Mariana Lopez, 28, agronomist consultant based in Nuevo Leon.
> Advises 20+ farmers on irrigation, fertilization, and pest management.
> Daily tools: Excel, Google Earth Pro, WhatsApp groups, SIAP data, weather stations.
> Needs: NDVI time series, soil analysis, decision support, client-facing reports.
> Does NOT need: games, virtual pets, leaderboards, streaks, or cosmetic items.
>
> Evaluation date: 2026-03-30
> Source documents reviewed: `docs/MASTER_PLAN.md`, `docs/REGISTRY_PAGES.md`

---

## 1. Professional Credibility

**Verdict: The app does NOT look serious enough for a professional agronomist.**

I opened the Master Plan expecting an agricultural decision-support platform. What I found is a Duolingo clone wrapped around farm data. The entire identity of the app is built around a narrative called "Guardian del Campo" where I am supposed to care for a virtual plant companion that "wiggles" when I tap things.

I have a degree in agronomic engineering. I manage fertilization programs across 20+ plots with different soil profiles, crop stages, and water sources. If I showed a client this interface -- with a cartoon plant that has "7 emotional states" and a "celebration animation with confetti" -- they would question whether I am using a professional tool or playing a mobile game.

The problem is not that gamification exists. The problem is that the ENTIRE experience is subordinated to game mechanics. The Master Plan explicitly says "This is not a metaphor bolted onto a dashboard. This IS the experience." That is exactly backwards for a professional user. The data IS the experience. The analysis IS the experience. Everything else is decoration.

Specific credibility problems:
- The "GameHUD" (hearts, coins, XP, streak) is always visible. I cannot present this screen to a farmer in a consulting session.
- PlantaGuardiana emotion engine, daily spin wheel ("RuletaDiaria"), and a shop selling cosmetics -- these actively undermine professional perception.
- The leaderboard places me in a "cohort of 30 similar farmers." I am not a farmer. I am a consultant managing 20 farmers. There is no role for me in this model.
- The app calls its learning section an "Academy" with a "Duolingo winding path." My clients do not need to learn pest identification through a swipe game. They need me to tell them which insecticide to apply, at what concentration, and when.

**What would fix this**: A professional mode that strips the gamification layer entirely. Show me data density, not game density. Let me toggle off every game element with a single switch.

---

## 2. Data Quality

**Verdict: Promising data sources, but insufficient depth and no raw data access.**

The app references NDVI satellite data, weather integration, soil analysis, and sensor connectivity. These are the right data categories. But the Master Plan reveals that data presentation is entirely filtered through gamification:

- NDVI maps are not a standalone analytical tool -- they are embedded in the "MiCampoHoy" daily patrol screen, framed as "Reading the Land."
- The `/remote-sensing` page that would give me direct satellite imagery access is classified as **KILL** in the triage. They want to fold it into MiCampoHoy as a subordinate element.
- The `/plots` and `/plots/:id` pages -- where I would expect detailed per-plot analytics -- are also classified as **KILL**. The Master Plan says "fold essential plot data into MiCampoHoy."
- The `/reports` page is classified as **KILL**, to be replaced with an "AI-generated Monthly Harvest Report" that is a "shareable narrative summary."

As a consultant, I need:
- **NDVI time series** with exact values (not color-coded green/yellow/red simplifications), historical overlays (this month vs. same month last year vs. 3-year average), and the ability to draw custom polygons for zone analysis.
- **Raw weather data tables** -- not a "Morning Briefing" that summarizes conditions in one screen. I need hourly temperature, humidity, wind speed, precipitation, and evapotranspiration calculations.
- **Soil analysis integration** with lab results (N-P-K values, pH, organic matter %, CEC, micronutrients). The app mentions soil analysis but the implementation details are absent.
- **Sensor data with export** -- CSV or Excel export of historical sensor readings for my own regression analysis.

The app has the data hooks (`useAnalisisSatelital`, `useAlertas`, `useParcelas`) but the entire presentation layer is designed for a casual user who wants a green/yellow/red simplification.

**What would fix this**: Keep the raw data pages (`/remote-sensing`, `/plots/:id`, `/reports`). Do not kill them. Instead, gate them behind a "Professional" tier. Let me see the actual numbers.

---

## 3. Gamification Opinion

**Verdict: For my work, gamification is a net negative. For my clients who are small farmers, it COULD help -- but only if it does not contaminate the data layer.**

Let me be precise about this.

**Where gamification helps (for small farmers, not for me):**
- Streak mechanics could encourage farmers to actually check their sensors daily. Many of my clients install weather stations and then forget to look at the data. If a streak counter makes them open the app, fine.
- The alert-to-mini-game mapping (`mapAlertToGame`) is actually an interesting educational approach. When a humidity alert fires and the farmer plays a quick irrigation game, they might learn WHY the alert matters. That has pedagogical value.
- "Trivia Agricola" as a daily agricultural quiz could reinforce knowledge. Many of my clients lack formal training. Spaced repetition through a quiz format is a valid learning method.

**Where gamification actively hurts (for professional use):**
- XP, coins, hearts, and levels add noise to every interaction. When I open a dashboard to check whether Plot 7 needs irrigation, I do not want "+15 XP" animations.
- The PlantaGuardiana companion trivializes the work. Farming is not a Tamagotchi. When a client's tomato crop has a Phytophthora infection, I need to see disease progression data, not a sad cartoon plant.
- The leaderboard creates perverse incentives. A farmer who checks the app 10 times a day without acting on any data will rank higher than one who checks once and makes a precise irrigation adjustment. Activity-based ranking is NOT quality-based ranking.
- "Streak freezes" and "streak wagers" belong in a language-learning app, not in agriculture. Missing a day of Duolingo does not kill your crops. Missing a critical alert does. The incentive structure should be around RESPONSE QUALITY, not DAILY OPENS.

**The fundamental problem**: The Master Plan explicitly states there should be "ONE story" and that story is the game. There is no provision for a user who wants the agricultural tool WITHOUT the game. The plan says "Every feature must serve this narrative. If a feature cannot be explained as something a Guardian would do, it does not belong." This means MY use case -- professional data analysis -- is architecturally excluded by design.

---

## 4. Client Management

**Verdict: No multi-client management capability exists. This is a single-farmer app.**

This is the most critical gap for me. I manage 20+ farming operations. I need:

- **Multi-plot dashboard**: A single view showing all my clients' plots with status indicators. The `/plots` page existed but is marked **KILL**.
- **Client switching**: The ability to switch between farmer accounts or have a consultant view that aggregates multiple accounts.
- **Comparative analysis**: Side-by-side NDVI for two plots, or overlay weather data across three farms to identify microclimate patterns.
- **Per-client notes and history**: A timeline of my recommendations, actions taken, and outcomes for each client's plot.
- **Delegation**: The ability to assign tasks to specific farmers ("Apply foliar fertilizer on Plot 3 before Thursday") and track completion.

The app's data model is `user -> their parcelas (plots)`. There is no concept of a consultant who oversees multiple users' parcelas. The `ProtectedRoute` and RLS policies are built around individual user authentication. There is no role-based access where an agronomist can view their clients' data.

The Master Plan mentions "Mentor Mode" in Phase 4 (Weeks 8-10) where "Level 4+ users can guide new farmers." But mentoring is not consulting. I do not need to "guide" farmers through a game. I need to VIEW THEIR DATA, ANALYZE IT, and RECOMMEND ACTIONS.

**What would fix this**: A "Consultant" role in the database with a many-to-many relationship between consultants and farmer accounts. A consultant dashboard that aggregates all managed plots with drill-down capability.

---

## 5. Reports

**Verdict: The existing report system is being killed, and its replacement is inadequate for professional use.**

Current state:
- `/reports` page exists but is classified as **KILL**.
- Its replacement is an "AI-generated Monthly Harvest Report" that produces a "shareable narrative summary" in card format.
- The described output: "This month, Guardian, you patrolled 28 days, resolved 12 alerts, and your field's average NDVI improved by 8%."

That is a social media post, not a professional report.

What I need to generate for my clients:

1. **Weekly monitoring report**: NDVI maps with annotated zones, weather summary table, sensor data trends, alert history and response timeline, recommended actions for the coming week.
2. **Soil analysis interpretation**: Lab results mapped to crop requirements, deficiency diagnosis, amendment recommendations with specific products and application rates.
3. **Irrigation scheduling report**: Evapotranspiration calculations (Penman-Monteith or similar), soil water balance, recommended irrigation volume and frequency per zone.
4. **Pest/disease scouting report**: Identified organisms, severity ratings, treatment recommendations with active ingredients, application methods, PHI (pre-harvest interval) compliance.
5. **End-of-season summary**: Yield analysis, input cost vs. revenue, ROI calculation, recommendations for next cycle.

These reports need to be:
- **PDF-exportable** with my professional header (name, CIGA/COFEPRIS certifications, contact information).
- **Customizable** -- I need to add my own observations and override AI suggestions when the AI is wrong.
- **Bilingual** -- Some of my clients' buyers require English documentation.
- **Compliant** with SAGARPA/SADER reporting formats for subsidy programs.

The "Monthly Harvest Report" as described is a gamification artifact ("shareable card format" for social bragging). It serves the Strava model of turning data into "social content." That is not what professional agricultural reporting is.

**What would fix this**: Keep and improve the `/reports` page with a proper report builder. Use CampoAI to draft reports, but give me full editing control. PDF export with customizable templates.

---

## 6. AI Assistant (CampoAI)

**Verdict: Potentially useful, but the current design targets a novice farmer, not a professional agronomist.**

The CampoAI assistant exists at `/campo-ai`. It is described as needing "tighter integration with Guardian narrative." That worries me. I do not want my AI assistant to call me "Guardian" and suggest I "defend my field."

**Where CampoAI could be extremely valuable for a professional:**
- Interpreting complex sensor data patterns across multiple plots.
- Cross-referencing NDVI anomalies with weather events and suggesting differential diagnoses.
- Generating draft irrigation schedules based on ET0, crop Kc coefficients, and soil water-holding capacity.
- Providing pesticide compatibility checks (can I tank-mix product A with product B?).
- Calculating fertilization rates based on soil analysis results and target yields.
- Translating between regional pest common names and scientific nomenclature.

**Where CampoAI probably falls short:**
- If it is primarily a conversational companion ("Your PlantaGuardiana looks worried..."), it wastes my time.
- If it cannot cite sources (e.g., INIFAP technical bulletins, university extension publications), I cannot trust its recommendations.
- If it does not know Mexican crop varieties, local pest complexes, or regional soil types, its advice will be generic and potentially wrong.
- If it cannot handle technical queries like "What is the critical threshold for Botrytis cinerea spore count in table grapes at veraison in semi-arid conditions?", it is too basic.

The existing `generate-briefing` edge function suggests the AI is used for narrative generation (morning briefings, narrative feed). Repurposing it as a TECHNICAL assistant would be far more valuable for professional users.

**What would fix this**: A "Professional mode" toggle in CampoAI that disables narrative framing and enables technical agricultural queries with source citations. Integration with INIFAP, CIMMYT, and FAO databases.

---

## 7. Missing Tools

The following analytical tools are standard in my work and absent from SmartGrow:

| Tool | Priority | Description |
|------|----------|-------------|
| **Evapotranspiration calculator** | Critical | Penman-Monteith ET0 calculation from weather station data. Every irrigation decision depends on this. |
| **Crop coefficient (Kc) database** | Critical | FAO-56 Kc values by crop and growth stage. Combined with ET0, this gives ETc for scheduling. |
| **Soil water balance tracker** | Critical | Running balance of precipitation + irrigation - ET - deep percolation. Tells me when to irrigate. |
| **GDD (Growing Degree Days) accumulator** | High | Tracks thermal accumulation for phenological prediction. When will this corn reach silking? |
| **Nutrient balance calculator** | High | Input soil analysis + crop removal rates = fertilization program. Needs to handle N, P, K, Ca, Mg, S, and micros. |
| **Pest/disease identification from photos** | High | AI-powered image recognition. Upload a photo of a leaf, get a diagnosis. This is where CampoAI could shine. |
| **Spray calibration calculator** | Medium | Nozzle type + pressure + speed = application rate. Essential for proper pesticide application. |
| **Economic threshold calculator** | Medium | Pest population density vs. cost of treatment vs. expected damage. Helps decide whether treatment is economically justified. |
| **Field mapping / zone delineation** | Medium | Draw management zones on a satellite image, assign different prescriptions per zone. The `/remote-sensing` page COULD do this but is being killed. |
| **Weather forecast comparison** | Low | Overlay 3-4 weather model forecasts to assess forecast confidence before making field decisions. |

None of these are mentioned in the Master Plan. The plan focuses entirely on game mechanics, retention hooks, and engagement loops. The agricultural tools that exist (sensors, satellite, alerts) are treated as raw material for gamification, not as professional instruments in their own right.

---

## 8. Integration

**Verdict: Poor integration with my existing workflow.**

| Tool I Use | Integration Status | Notes |
|-----------|-------------------|-------|
| **Excel** | None | No CSV/Excel export mentioned anywhere. I live in spreadsheets. Without export, I have to manually copy data. |
| **Google Earth Pro** | None | NDVI data should be exportable as KML/KMZ for overlay in Google Earth. Many of my clients already have historical Google Earth imagery. |
| **WhatsApp** | Partial | `send-whatsapp-alert` edge function exists but is unintegrated (Phase 5, weeks 11-12). For me, WhatsApp is how I communicate with ALL my clients. A WhatsApp integration that lets me share reports or alerts to a client's WhatsApp would be transformative. |
| **SIAP / SADER** | None | Mexican agricultural data systems. Integration would allow auto-populating crop data, regional pricing, and subsidy eligibility. |
| **Weather stations (Davis, HOBO, etc.)** | Unknown | The `/integrations` page exists and is classified as FIX (move to Settings). Unclear what station brands are supported. |
| **Lab results (PDF)** | None | I receive soil and water analysis as PDFs from commercial labs. An OCR or manual entry system for lab results would save hours. |
| **Calendar (Google, Outlook)** | None | Scheduling field visits, spray windows, irrigation events. No calendar integration visible. |
| **Drone imagery** | None | Many consultants now use drones for higher-resolution NDVI and multispectral imagery. No drone image upload capability. |

The Master Plan mentions "Offline-First Caching" in Phase 5, which is critical for rural areas. It also mentions the WhatsApp edge function. But these are late-phase items (weeks 11-12), and they are framed as fallback mechanisms for the game, not as primary communication channels for professional use.

---

## 9. Would I Recommend to Clients?

**For which type of farmer, and under what conditions:**

| Farmer Type | Recommendation | Reasoning |
|-------------|---------------|-----------|
| **Young farmer (18-30), tech-savvy, <5 ha** | Yes, with reservations | The gamification might actually keep them engaged. Small plots have simpler data needs. The daily briefing concept is useful. But they will outgrow the app when they need real analysis. |
| **Mid-career farmer (30-50), moderate tech comfort, 5-50 ha** | Not yet | These farmers need tools, not games. They already know how to identify pests. They do not need a swipe game to learn. They need irrigation scheduling, cost tracking, and yield projections. The app kills the pages that serve them (`/finances`, `/reports`, `/plots`). |
| **Large operation manager (50+ ha)** | No | The app has no multi-plot comparison, no variable-rate prescription maps, no integration with precision agriculture equipment. The enterprise features are actively being removed. |
| **Cooperative / ejido members** | Conditionally yes | The social mechanics (leagues, cooperative challenges) could work well for cooperative groups. The "region must collectively identify 500 pests" weekly challenge is actually a good community engagement tool. But the cooperative would need a coordinator view I could use. |
| **My clients through my consulting practice** | No | I cannot manage 20+ farmers through an app that has no consultant role, no multi-account view, no custom report generation, and wraps all data in game mechanics I cannot present professionally. |

**Bottom line**: I would recommend SmartGrow to INDIVIDUAL small farmers who need motivation to engage with their crop data. I would NOT recommend it to any farmer who already has a consultant, because the app does not support the consultant-farmer workflow. And I would not use it as my own professional tool.

---

## 10. What Would a "Professional Agronomist" Mode Look Like?

If SmartGrow offered a Pro mode, here is what I would need:

### Interface Changes
- **Kill switch for all gamification UI**: No XP counters, no hearts, no coins, no streaks, no PlantaGuardiana, no leaderboards, no celebrations, no confetti. One toggle. Everything gone.
- **Data-dense dashboard**: Multiple plots visible simultaneously with KPI cards (current NDVI, soil moisture, days since last irrigation, next scheduled action). Think Bloomberg Terminal aesthetics, not Duolingo.
- **Tabular data views**: Tables with sortable columns, not cards with icons. I need to scan 20 plots in 30 seconds.
- **Dark professional theme**: Not a "game dark theme" with green accents and rounded pill buttons. A utilitarian dark theme with high-contrast data visualization.

### Functionality
- **Consultant account type**: Separate role that can be linked to multiple farmer accounts with permission levels (view-only, full access, alert-only).
- **Comparative analytics**: Overlay NDVI for plots A, B, and C. Correlate weather events with yield outcomes across farms.
- **Report builder**: Customizable templates, my professional header, PDF/DOCX export, chart embedding, bilingual support.
- **Prescription writer**: Generate fertilization and spray prescriptions with product names, rates, application methods, and safety intervals. Auto-populate from CampoAI analysis.
- **Data export**: CSV, Excel, KML, and API access for everything. Let me connect SmartGrow data to my own analysis pipelines.
- **Lab result importer**: Upload soil/water analysis PDFs or enter values manually. Store historical lab results per plot.
- **Calendar integration**: Schedule field visits, spray windows, harvest dates. Sync with Google Calendar.
- **Client communication**: Send reports, alerts, or recommendations directly to a client's WhatsApp or email from within the app.

### CampoAI Professional Mode
- Technical agricultural queries with source citations.
- Differential diagnosis from symptom descriptions or photos.
- Treatment recommendation engine with local product availability.
- Regulatory compliance checks (MRL values, PHI calculations, restricted-use product verification).
- Irrigation scheduling calculations from sensor data + weather + crop coefficients.

### Pricing
- I would pay USD $30-50/month for a professional tier that included consultant multi-account management, report generation, data export, and CampoAI professional queries.
- My clients would each need a basic account (free or low-cost) that feeds data to my consultant dashboard.
- The gamification tier and the professional tier should be SEPARATE products sharing a common data backend. Do not force game mechanics on professionals. Do not force data density on casual farmers.

---

## Summary Assessment

| Criterion | Score (1-10) | Notes |
|-----------|:---:|-------|
| Professional credibility | 3 | Game-first design undermines professional perception. |
| Data quality | 5 | Right data sources, but presentation is too simplified and raw access pages are being killed. |
| Gamification utility (for me) | 2 | Active impediment to my workflow. |
| Gamification utility (for my novice clients) | 7 | Could genuinely improve engagement with monitoring. |
| Client management | 1 | No multi-client capability exists. |
| Reports | 2 | Current system is being killed; replacement is a social media card. |
| CampoAI usefulness | 4 | Potential is high, current implementation is narrative-focused. |
| Missing tools | 8 (severity) | All core agronomic calculators are absent. |
| Integration with my tools | 2 | No Excel export, no Google Earth export, no calendar, no WhatsApp reporting. |
| Overall recommendation | 3 | I would not use this professionally in its current design direction. |

**The core tension**: SmartGrow decided it is a game that uses farm data, not a farm tool that uses game mechanics. The Master Plan's "Three Rules" make this explicit. That decision excludes professional users by architecture, not by oversight. For me to use SmartGrow, the product would need a PARALLEL professional mode that shares the data infrastructure but discards the game layer entirely.

The agricultural data backbone (Supabase tables, satellite hooks, sensor integrations, alert system, AI edge functions) is genuinely solid. It is the right foundation. But the Master Plan treats all of that infrastructure as raw material for building a retention game, when it could ALSO be the backbone of a serious professional tool. These two visions are not mutually exclusive -- they are two faces of the same data. The app just needs to let me see the other face.

---

*Evaluation by: Ing. Mariana Lopez, M.Sc. Agronomia*
*Consulting practice: AgroConsulta NL, Monterrey, Nuevo Leon*
*Contact: (fictional persona for UX evaluation purposes)*
