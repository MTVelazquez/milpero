# SmartGrow Seasonal Calendar

> Annual gamification calendar aligned to the agricultural cycles of Nuevo Leon, Mexico (citrus, corn, sorghum).
>
> Compiled: 2026-03-31
> Depends on: MASTER_PLAN.md (design tokens, retention stack, narrative)

---

## Table of Contents

1. [Season Overview](#1-season-overview)
2. [Siembra (Mar-Apr)](#2-siembra-mar-apr)
3. [Crecimiento (May-Jun)](#3-crecimiento-may-jun)
4. [Lluvias (Jul-Sep)](#4-lluvias-jul-sep)
5. [Cosecha (Oct-Nov)](#5-cosecha-oct-nov)
6. [Heladas (Dec-Feb)](#6-heladas-dec-feb)
7. [Season Transitions](#7-season-transitions)
8. [Season Recap System](#8-season-recap-system)
9. [Year-End Report: Guardian del Ano](#9-year-end-report-guardian-del-ano)
10. [Implementation Notes](#10-implementation-notes)

---

## 1. SEASON OVERVIEW

```
          MAR   APR   MAY   JUN   JUL   AUG   SEP   OCT   NOV   DEC   JAN   FEB
          |-----+-----|-----+-----|-----+-----+-----|-----+-----|-----+-----+-----|
SIEMBRA   ████████████|           |                 |           |                 |
CRECIMIENTO           |███████████|                 |           |                 |
LLUVIAS               |           |█████████████████|           |                 |
COSECHA               |           |                 |███████████|                 |
HELADAS               |           |                 |           |█████████████████|
```

Each season lasts 2-3 months and maps directly to real agricultural activity in Nuevo Leon. Seasons transition over 7 days (last 3 days of outgoing season + first 4 days of incoming season).

### Date Boundaries

| Season | Start | End | Duration |
|--------|-------|-----|----------|
| Siembra | March 1 | April 30 | 9 weeks |
| Crecimiento | May 1 | June 30 | 9 weeks |
| Lluvias | July 1 | September 30 | 13 weeks |
| Cosecha | October 1 | November 30 | 9 weeks |
| Heladas | December 1 | February 28/29 | 13 weeks |

---

## 2. SIEMBRA (Mar-Apr)

**Theme: Rebirth, Preparation, Hope**

The land wakes up. Farmers prepare soil, select seeds, and plant. PlantaGuardiana emerges from winter dormancy and begins a new growth cycle.

### Visual Treatment

| Element | Value | Notes |
|---------|-------|-------|
| **Primary accent** | `#58CC02` (primary-green) | Growth, new beginnings |
| **Secondary accent** | `#8B5CF6` (epic-purple) | Soil richness |
| **Background tint** | Dark: `#131F24` + green gradient at 5% opacity | Subtle green glow at top of screen |
| **Card accent border** | 2px left border `#58CC02` on mission cards | Signals "growth season" |
| **Particle effect** | Tiny floating seed sprites (2-3 on screen) | Subtle, never distracting |
| **MiCampoHoy banner** | Illustration: sunrise over freshly tilled field | Replaces default banner |

### PlantaGuardiana Seasonal Outfit

**Accesorio: Sombrero de Paja (Straw Hat)**
- Small woven straw hat sitting on top of the plant
- Unlocked automatically on March 1 for all active users
- Removed automatically when season ends (but stays in wardrobe)
- Animation: hat tips forward when user completes a mission

### Challenges (5)

| # | Challenge | Duration | Trigger | Reward |
|---|-----------|----------|---------|--------|
| 1 | **Preparador de Suelos** -- Complete 3 soil-related trivia questions correctly | Week 1-2 | Trivia Agricola soil questions | 150 coins + "Preparador" badge (uncommon) |
| 2 | **Primer Surco** -- Log your first planting task of the season | Week 2-4 | Task completion in Tasks system | 200 XP + seed cosmetic for PlantaGuardiana |
| 3 | **Riego Inicial** -- Win Riego Rapido mini-game 5 times | Week 3-6 | Mini-game completions | 300 coins + water-drop accessory |
| 4 | **Sembrador Experto** -- Complete all daily missions for 7 consecutive days during Siembra | Full season | Streak tracker | "Sembrador Experto" badge (rare) + 500 XP |
| 5 | **Vision Satelital** -- Check satellite imagery 3 times this season | Full season | NDVI page visits | 100 coins + telescope cosmetic |

### Seasonal Achievements/Badges

| Badge | Condition | Rarity | Icon |
|-------|-----------|--------|------|
| **Despertador del Campo** | Log in on March 1 (first day of Siembra) | Uncommon (green) | Sunrise over sprout |
| **Sembrador Experto** | Complete challenge #4 above | Rare (blue) | Golden seed with rays |
| **Maestro del Surco** | Complete ALL 5 Siembra challenges | Epic (purple) | Plow with green glow |

### Trivia Focus Areas

- Soil preparation techniques for Nuevo Leon clay soils
- Seed selection: corn vs sorghum vs citrus planting windows
- Water table levels in spring
- Nitrogen fixation and pre-planting fertilization
- Historical planting dates for the region

### Notification Tone/Urgency

| Level | Tone | Copy Style |
|-------|------|-----------|
| **Urgency** | Medium -- encouraging, forward-looking | "Spring is here, Guardian. Your field needs its first patrol." |
| **Morning Briefing** | Optimistic, energetic | "Buenos dias, Guardian. Today is a perfect day to prepare your soil." |
| **Missed Day** | Gentle nudge | "Your seeds are waiting, Guardian. One quick patrol keeps them safe." |
| **PlantaGuardiana** | Excited, hopeful | PlantaGuardiana shows `feliz` or `emocionado` states more frequently |

### Real Agricultural Tasks Mapped to Missions

| Real Task | Mission Name | XP | Category |
|-----------|-------------|-----|----------|
| Test soil pH before planting | "Analisis del Terreno" | 30 | Knowledge |
| Select seed variety | "Eleccion de Semilla" | 20 | Action |
| Prepare irrigation system | "Revision de Riego" | 25 | Action |
| Apply pre-planting fertilizer | "Nutricion Base" | 35 | Impact |
| Check weather forecast for planting window | "Ventana de Siembra" | 15 | Knowledge |

### Event Calendar

| Week | Dates | Event |
|------|-------|-------|
| Wk 1 | Mar 1-7 | **Season Kickoff**: Siembra opens, seasonal challenges unlock, PlantaGuardiana gets straw hat |
| Wk 2 | Mar 8-14 | **Soil Prep Week**: Bonus XP for soil-related trivia (1.5x) |
| Wk 3 | Mar 15-21 | **Dia del Agua** (Mar 22 nearby): Water conservation challenge, Riego Rapido tournament |
| Wk 4 | Mar 22-28 | **Seed Selection Week**: Special trivia on seed varieties |
| Wk 5 | Mar 29 - Apr 4 | **Planting Window Opens**: Bonus XP for logging planting tasks |
| Wk 6 | Apr 5-11 | **Dia de la Tierra** prep: Environmental quiz series |
| Wk 7 | Apr 12-18 | **Mid-Season Check**: Progress report on Siembra challenges |
| Wk 8 | Apr 19-25 | **Final Push**: Double coins for completing remaining challenges |
| Wk 9 | Apr 26-30 | **Siembra Recap Week**: Season summary, transition to Crecimiento begins |

---

## 3. CRECIMIENTO (May-Jun)

**Theme: Patience, Observation, Nurturing**

Crops are in the ground. The focus shifts to monitoring growth, managing irrigation, and watching for early pest signs. PlantaGuardiana grows taller and develops new features.

### Visual Treatment

| Element | Value | Notes |
|---------|-------|-------|
| **Primary accent** | `#1CB0F6` (primary-blue) | Water, vigilance |
| **Secondary accent** | `#58CC02` (primary-green) | Continued growth |
| **Background tint** | Dark: `#131F24` + blue gradient at 4% opacity | Cool, hydrated feel |
| **Card accent border** | 2px left border `#1CB0F6` on mission cards | Signals "water season" |
| **Particle effect** | Slow-floating water droplets (1-2 on screen) | Tranquil, steady |
| **MiCampoHoy banner** | Illustration: lush green field under clear sky with irrigation lines | |

### PlantaGuardiana Seasonal Outfit

**Accesorio: Regadera Miniatura (Mini Watering Can)**
- Tiny watering can held by a leaf/tendril
- Unlocked automatically on May 1
- Animation: PlantaGuardiana "waters itself" when user checks irrigation data

### Challenges (5)

| # | Challenge | Duration | Trigger | Reward |
|---|-----------|----------|---------|--------|
| 1 | **Ojo de Aguila** -- Check NDVI satellite data 5 times | Full season | NDVI page visits | 200 coins + eagle-eye badge (uncommon) |
| 2 | **Maestro del Riego** -- Score 80%+ on Riego Rapido 7 times | Full season | Mini-game score | "Maestro del Riego" badge (rare) + 400 XP |
| 3 | **Centinela del Crecimiento** -- Respond to all alerts within 4 hours for 2 weeks | Weeks 3-6 | Alert response time | 500 coins + binoculars cosmetic |
| 4 | **Racha de Junio** -- Maintain a 14-day streak during June | Jun 1-30 | Streak tracker | "Racha de Junio" badge (rare) + 600 XP |
| 5 | **Preguntero del Campo** -- Answer 50 trivia questions correctly this season | Full season | Trivia completions | 300 coins + book cosmetic |

### Seasonal Achievements/Badges

| Badge | Condition | Rarity | Icon |
|-------|-----------|--------|------|
| **Guardian del Agua** | Complete challenge #2 | Rare (blue) | Water drop with shield |
| **Centinela del Crecimiento** | Complete challenge #3 | Rare (blue) | Eye over growing plant |
| **Doble Temporada** | Active in both Siembra and Crecimiento | Uncommon (green) | Two seasons linked |

### Trivia Focus Areas

- Irrigation scheduling for corn and sorghum in Nuevo Leon heat
- Early pest identification (fall armyworm, aphids on citrus)
- Reading NDVI imagery for growth monitoring
- Nutrient deficiency symptoms in young plants
- Water stress indicators

### Notification Tone/Urgency

| Level | Tone | Copy Style |
|-------|------|-----------|
| **Urgency** | Steady, watchful | "Your crops are growing, Guardian. Keep watch." |
| **Morning Briefing** | Calm, observational | "Buenos dias, Guardian. Your field grew 2cm this week. Here is today's patrol." |
| **Missed Day** | Concerned but patient | "Your crops do not stop growing when you stop watching. A quick check takes 60 seconds." |
| **PlantaGuardiana** | Content, growing | Shows `neutral` and `feliz` states. Wilts slightly if irrigation alerts are ignored. |

### Real Agricultural Tasks Mapped to Missions

| Real Task | Mission Name | XP | Category |
|-----------|-------------|-----|----------|
| Monitor irrigation levels | "Patrulla de Riego" | 25 | Action |
| Check for pest presence | "Busqueda de Plagas" | 30 | Action |
| Read satellite growth data | "Lectura Satelital" | 20 | Knowledge |
| Apply growth-stage fertilizer | "Segundo Nutriente" | 35 | Impact |
| Log crop height observations | "Bitacora de Crecimiento" | 15 | Action |

### Event Calendar

| Week | Dates | Event |
|------|-------|-------|
| Wk 1 | May 1-7 | **Season Kickoff**: Crecimiento opens, watering can accessory unlocked |
| Wk 2 | May 8-14 | **Irrigation Mastery Week**: Riego Rapido bonus round (extra coins per game) |
| Wk 3 | May 15-21 | **NDVI Reading Week**: Bonus XP for checking satellite data |
| Wk 4 | May 22-28 | **Pest Awareness Week**: Plaga o Amigo tournament, bonus pest trivia |
| Wk 5 | May 29 - Jun 4 | **Nutrient Check**: Fertilization mini-game featured |
| Wk 6 | Jun 5-11 | **Dia del Medio Ambiente** (Jun 5): Environmental stewardship challenge |
| Wk 7 | Jun 12-18 | **Mid-Season Check**: Progress report on Crecimiento challenges |
| Wk 8 | Jun 19-25 | **Racha Sprint**: Encouragement push for the June streak challenge |
| Wk 9 | Jun 26-30 | **Crecimiento Recap**: Season summary, transition to Lluvias begins |

---

## 4. LLUVIAS (Jul-Sep)

**Theme: Defense, Resilience, Vigilance**

The rainy season is the most intense period. Pest pressure spikes, fungal disease risk increases, and flooding is possible. This is the "battle season" -- the gamification ramps up urgency and defense mechanics.

### Visual Treatment

| Element | Value | Notes |
|---------|-------|-------|
| **Primary accent** | `#FF9600` (primary-orange) | Warning, alertness |
| **Secondary accent** | `#1CB0F6` (primary-blue) | Rain, water |
| **Background tint** | Dark: `#131F24` + animated rain overlay at 3% opacity | Subtle rain streaks falling behind UI |
| **Card accent border** | 2px left border `#FF9600` on alert/mission cards | Signals "alert season" |
| **Particle effect** | Rain droplets falling slowly (3-5 on screen) | More active than other seasons |
| **MiCampoHoy banner** | Illustration: field under dramatic storm clouds, rain falling, farmer with umbrella | |

### PlantaGuardiana Seasonal Outfit

**Accesorio: Paraguas Pequeno (Tiny Umbrella)**
- Small umbrella held over PlantaGuardiana
- Unlocked automatically on July 1
- Animation: umbrella opens/closes when weather alerts fire
- Rain droplets bounce off umbrella during the rain particle effect

### Challenges (5)

| # | Challenge | Duration | Trigger | Reward |
|---|-----------|----------|---------|--------|
| 1 | **Defensor contra Plagas** -- Win Plaga o Amigo 10 times this season | Full season | Mini-game completions | 400 coins + shield badge (rare) |
| 2 | **Respondedor Rapido** -- Respond to 20 alerts within 2 hours each | Full season | Alert response time | "Respondedor Rapido" badge (epic) + 800 XP |
| 3 | **Sobreviviente de Agosto** -- Maintain streak through all of August | Aug 1-31 | Streak tracker | "Sobreviviente" badge (rare) + 700 XP |
| 4 | **Diagnostico Perfecto** -- Score 100% on Diagnostico de Cultivo 3 times | Full season | Mini-game score | 500 coins + magnifying glass cosmetic |
| 5 | **Patron de Lluvias** -- Complete all daily missions for 21 days during rainy season | Full season | Mission completions | "Patron de Lluvias" badge (epic) + 1000 XP |

### Seasonal Achievements/Badges

| Badge | Condition | Rarity | Icon |
|-------|-----------|--------|------|
| **Ojo de la Tormenta** | Log in during 3 different weather alerts | Uncommon (green) | Eye inside storm cloud |
| **Respondedor Rapido** | Complete challenge #2 | Epic (purple) | Lightning bolt with checkmark |
| **Patron de Lluvias** | Complete challenge #5 | Epic (purple) | Rain crown |
| **Triple Temporada** | Active in Siembra, Crecimiento, and Lluvias | Rare (blue) | Three-season medal |

### Trivia Focus Areas

- Fungal disease identification (citrus canker, corn rust, sorghum anthracnose)
- Integrated Pest Management (IPM) for rainy season
- Drainage and flood prevention techniques
- Fall armyworm lifecycle and control
- Emergency response for crop damage

### Notification Tone/Urgency

| Level | Tone | Copy Style |
|-------|------|-----------|
| **Urgency** | HIGH -- alerts are frequent and real | "Guardian, tormenta detectada. Tus cultivos necesitan tu atencion AHORA." |
| **Morning Briefing** | Alert, direct | "Buenos dias, Guardian. Lluvia esperada hoy. Revisa tus defensas." |
| **Missed Day** | Urgent, emphasizes risk | "La lluvia no espera, Guardian. Las plagas aprovechan cada hora sin vigilancia." |
| **PlantaGuardiana** | Worried, vigilant | Shows `preocupado` and `alerta` states more frequently. Shivers during storm alerts. |

### Real Agricultural Tasks Mapped to Missions

| Real Task | Mission Name | XP | Category |
|-----------|-------------|-----|----------|
| Check drainage after rain | "Inspeccion Post-Lluvia" | 35 | Action |
| Scout for fungal diseases | "Patrulla Anti-Hongos" | 30 | Action |
| Apply pest control measures | "Defensa del Campo" | 40 | Impact |
| Monitor soil saturation | "Nivel de Saturacion" | 25 | Knowledge |
| Protect vulnerable crops | "Escudo de Cultivos" | 35 | Impact |
| Check weather radar | "Lectura del Radar" | 15 | Knowledge |

### Event Calendar

| Week | Dates | Event |
|------|-------|-------|
| Wk 1 | Jul 1-7 | **Season Kickoff**: Lluvias opens, umbrella accessory unlocked, alert frequency increases |
| Wk 2 | Jul 8-14 | **Pest Defense Week**: Plaga o Amigo double XP, pest trivia blitz |
| Wk 3 | Jul 15-21 | **Fungal Awareness Week**: Diagnostico de Cultivo featured, disease trivia |
| Wk 4 | Jul 22-28 | **Emergency Prep Week**: Fast-response challenge begins |
| Wk 5 | Jul 29 - Aug 4 | **Inicio de Agosto**: August streak challenge begins |
| Wk 6 | Aug 5-11 | **IPM Deep Dive**: Integrated pest management trivia series |
| Wk 7 | Aug 12-18 | **Mid-Season Check**: Lluvias progress report |
| Wk 8 | Aug 19-25 | **Tormenta Week**: Simulated extreme weather event (bonus challenges) |
| Wk 9 | Aug 26 - Sep 1 | **Drainage Mastery**: Irrigation/drainage themed missions |
| Wk 10 | Sep 2-8 | **Dia de la Independencia** prep: "Guardian de Mexico" patriotic badge opportunity |
| Wk 11 | Sep 9-15 | **Fiestas Patrias**: Special cosmetics (flag-themed accessories for PlantaGuardiana) |
| Wk 12 | Sep 16-22 | **Countdown to Cosecha**: Preview of harvest challenges |
| Wk 13 | Sep 23-30 | **Lluvias Recap**: Season summary, transition to Cosecha begins |

---

## 5. COSECHA (Oct-Nov)

**Theme: Celebration, Reward, Abundance**

Harvest time. The hard work pays off. This is the most rewarding season in the gamification cycle -- heavier coin drops, celebration animations, and a sense of completion. Farmers are busy harvesting, so sessions should be short and high-reward.

### Visual Treatment

| Element | Value | Notes |
|---------|-------|-------|
| **Primary accent** | `#FFC800` (accent-gold) | Harvest gold, abundance |
| **Secondary accent** | `#FF9600` (primary-orange) | Warmth, autumn |
| **Background tint** | Dark: `#131F24` + warm gold gradient at 4% opacity | Warm, golden tone |
| **Card accent border** | 2px left border `#FFC800` on mission cards | Signals "harvest season" |
| **Particle effect** | Floating golden leaves/grain particles (2-3 on screen) | Celebratory, warm |
| **MiCampoHoy banner** | Illustration: golden field at sunset, farmer with full basket | |

### PlantaGuardiana Seasonal Outfit

**Accesorio: Corona de Espigas (Grain Crown)**
- Small crown made of wheat/corn ears sitting on PlantaGuardiana
- Unlocked automatically on October 1
- Animation: PlantaGuardiana does a small celebration dance when user logs harvest data
- Golden sparkle particles around the crown

### Challenges (5)

| # | Challenge | Duration | Trigger | Reward |
|---|-----------|----------|---------|--------|
| 1 | **Primera Cosecha** -- Log your first harvest task | Week 1-3 | Task completion | 300 coins + "Primera Cosecha" badge (uncommon) |
| 2 | **Cosechador Perfecto** -- Win Cosecha Perfecta mini-game 5 times with 90%+ score | Full season | Mini-game score | "Cosechador Perfecto" badge (rare) + 500 XP |
| 3 | **Economista del Campo** -- Check savings/yield data 5 times | Full season | Page visits | 200 coins + calculator cosmetic |
| 4 | **Racha Dorada** -- Maintain a 30-day streak that spans into Cosecha | Ongoing | Streak tracker | "Racha Dorada" badge (epic) + 1000 XP |
| 5 | **Mentor de Cosecha** -- Share a harvest tip in CampoAI | Full season | CampoAI interaction | 150 coins + mentor badge (uncommon) |

### Seasonal Achievements/Badges

| Badge | Condition | Rarity | Icon |
|-------|-----------|--------|------|
| **Cosechador del Ano** | Complete all 5 Cosecha challenges | Epic (purple) | Golden sickle with wreath |
| **Abundancia** | Earn 2000+ coins during Cosecha season | Rare (blue) | Overflowing basket |
| **Cuatro Estaciones** | Active in Siembra, Crecimiento, Lluvias, and Cosecha | Epic (purple) | Four-season wheel |

### Trivia Focus Areas

- Optimal harvest timing for corn, sorghum, and citrus in NL
- Post-harvest storage and handling
- Market timing and price patterns
- Yield calculation and field performance assessment
- Soil recovery after harvest

### Notification Tone/Urgency

| Level | Tone | Copy Style |
|-------|------|-----------|
| **Urgency** | Medium -- celebratory but time-sensitive | "Guardian, el momento de cosechar ha llegado. No dejes pasar la ventana." |
| **Morning Briefing** | Warm, proud | "Buenos dias, Guardian. Otra jornada de cosecha te espera. Tu campo brilla." |
| **Missed Day** | Motivational | "La cosecha no se recoge sola, Guardian. Tu campo te necesita en su mejor momento." |
| **PlantaGuardiana** | Proud, celebratory | Shows `feliz` and `emocionado` states. Does mini-dances when harvest tasks complete. |

### Real Agricultural Tasks Mapped to Missions

| Real Task | Mission Name | XP | Category |
|-----------|-------------|-----|----------|
| Begin harvest activities | "Inicio de Cosecha" | 40 | Action |
| Log yield per hectare | "Registro de Rendimiento" | 30 | Knowledge |
| Assess crop quality | "Control de Calidad" | 25 | Action |
| Prepare storage facilities | "Preparacion de Almacen" | 20 | Action |
| Calculate season ROI | "Balance de Temporada" | 35 | Impact |

### Event Calendar

| Week | Dates | Event |
|------|-------|-------|
| Wk 1 | Oct 1-7 | **Season Kickoff**: Cosecha opens, grain crown unlocked, coin drop rates increase 50% |
| Wk 2 | Oct 8-14 | **Harvest Timing Week**: Cosecha Perfecta mini-game featured, timing trivia |
| Wk 3 | Oct 15-21 | **Yield Week**: Bonus XP for logging harvest data |
| Wk 4 | Oct 22-28 | **Dia de Muertos prep**: Special skull-flower cosmetic for PlantaGuardiana (cempasuchil) |
| Wk 5 | Oct 29 - Nov 4 | **Dia de Muertos**: Limited-edition marigold accessory, "Guardian Eterno" challenge |
| Wk 6 | Nov 5-11 | **Post-Harvest Analysis Week**: ROI and yield comparison trivia |
| Wk 7 | Nov 12-18 | **Storage & Handling Week**: Post-harvest best practices |
| Wk 8 | Nov 19-25 | **Gratitude Week**: Share season highlights, mentor challenges |
| Wk 9 | Nov 26-30 | **Cosecha Recap**: Season summary, transition to Heladas begins |

---

## 6. HELADAS (Dec-Feb)

**Theme: Rest, Reflection, Preparation, Strategy**

The dormant season. Frost risk exists for citrus. Pruning, planning, and learning dominate. This is the "strategy season" -- farmers plan next year. Gamification focuses on knowledge-building, reflection, and community.

### Visual Treatment

| Element | Value | Notes |
|---------|-------|-------|
| **Primary accent** | `#A855F7` (primary-purple) | Wisdom, strategy |
| **Secondary accent** | `#90A4AE` (silver) | Winter, frost |
| **Background tint** | Dark: `#131F24` + cool purple/blue gradient at 3% opacity | Cool, contemplative |
| **Card accent border** | 2px left border `#A855F7` on mission cards | Signals "strategy season" |
| **Particle effect** | Tiny frost crystals / snowflakes drifting slowly (1-2 on screen) | Minimal, calm |
| **MiCampoHoy banner** | Illustration: field at dawn with frost on leaves, mist in background | |

### PlantaGuardiana Seasonal Outfit

**Accesorio: Bufanda Tejida (Knitted Scarf)**
- Cozy knitted scarf wrapped around PlantaGuardiana
- Unlocked automatically on December 1
- Animation: PlantaGuardiana shivers slightly when frost alerts fire, then wraps scarf tighter
- Special Dec 24-25: Santa hat overlay on top of scarf (limited 2 days)

### Challenges (5)

| # | Challenge | Duration | Trigger | Reward |
|---|-----------|----------|---------|--------|
| 1 | **Estratega del Campo** -- Complete 30 trivia questions correctly | Full season | Trivia completions | "Estratega" badge (rare) + 400 XP |
| 2 | **Guardian Anti-Helada** -- Respond to all frost alerts within 1 hour | Full season | Alert response time | "Anti-Helada" badge (epic) + 800 XP |
| 3 | **Planificador** -- Set 3 goals for next season in CampoAI | Full season | CampoAI interactions | 300 coins + clipboard cosmetic |
| 4 | **Racha Invernal** -- Maintain a 21-day streak during Heladas | Full season | Streak tracker | "Racha Invernal" badge (rare) + 600 XP |
| 5 | **Maestro de Poda** -- Complete 5 pruning-related missions | Full season | Mission completions | 250 coins + pruning shears cosmetic |

### Seasonal Achievements/Badges

| Badge | Condition | Rarity | Icon |
|-------|-----------|--------|------|
| **Guardian Anti-Helada** | Complete challenge #2 | Epic (purple) | Snowflake with shield |
| **Sabio del Invierno** | Answer 50+ trivia questions correctly in Heladas | Rare (blue) | Owl on book |
| **Guardian del Ano** | Active in ALL 5 seasons (complete annual cycle) | Legendary (gold) | Golden shield with all 5 season icons |

### Trivia Focus Areas

- Frost protection techniques for citrus in Nuevo Leon
- Pruning best practices (citrus, fruit trees)
- Soil amendments and composting during dormancy
- Next-season crop planning and rotation
- Agricultural economics and market forecasting
- History of agriculture in Nuevo Leon

### Notification Tone/Urgency

| Level | Tone | Copy Style |
|-------|------|-----------|
| **Urgency** | LOW normally, CRITICAL during frost events | Normal: "Rest easy, Guardian. But keep one eye on the temperature." Frost: "HELADA DETECTADA. Protege tus citricos ahora." |
| **Morning Briefing** | Reflective, strategic | "Buenos dias, Guardian. Hoy es un buen dia para planear la proxima temporada." |
| **Missed Day** | Gentle, understanding | "El invierno es tranquilo, pero tu PlantaGuardiana te extrana. Una visita rapida?" |
| **PlantaGuardiana** | Sleepy, cozy, contemplative | Shows `dormido` state more often. Wakes up with surprise for frost alerts. |

### Real Agricultural Tasks Mapped to Missions

| Real Task | Mission Name | XP | Category |
|-----------|-------------|-----|----------|
| Check frost forecast | "Vigilancia de Heladas" | 20 | Knowledge |
| Prune citrus trees | "Poda de Temporada" | 35 | Action |
| Apply dormant spray | "Proteccion Invernal" | 30 | Action |
| Plan next season's crops | "Planificacion Anual" | 25 | Knowledge |
| Prepare compost | "Preparacion de Composta" | 20 | Action |
| Review annual performance | "Revision del Ano" | 30 | Impact |

### Event Calendar

| Week | Dates | Event |
|------|-------|-------|
| Wk 1 | Dec 1-7 | **Season Kickoff**: Heladas opens, scarf accessory unlocked |
| Wk 2 | Dec 8-14 | **Frost Awareness Week**: Frost protection trivia, alert response challenge |
| Wk 3 | Dec 15-21 | **Posadas Week**: Festive cosmetics (star lantern for PlantaGuardiana) |
| Wk 4 | Dec 22-28 | **Navidad**: Holiday gift chest (bonus coins daily Dec 24-26), Santa hat overlay |
| Wk 5 | Dec 29 - Jan 4 | **Ano Nuevo**: "Guardian del Ano" annual report generated and shared |
| Wk 6 | Jan 5-11 | **Planificacion Week**: Bonus XP for setting goals in CampoAI |
| Wk 7 | Jan 12-18 | **Pruning Week**: Pruning missions featured, technique trivia |
| Wk 8 | Jan 19-25 | **Soil Recovery Week**: Composting and amendment trivia |
| Wk 9 | Jan 26 - Feb 1 | **Mid-Winter Check**: Heladas progress report |
| Wk 10 | Feb 2-8 | **Dia de la Candelaria**: "Si la Candelaria llora..." weather folklore trivia |
| Wk 11 | Feb 9-15 | **Pre-Siembra Prep**: Preview of Siembra challenges, early planning missions |
| Wk 12 | Feb 16-22 | **Wisdom Week**: Final trivia push for Estratega challenge |
| Wk 13 | Feb 23-28/29 | **Heladas Recap**: Season summary, transition to Siembra begins |

---

## 7. SEASON TRANSITIONS

Each season transition spans 7 days: the last 3 days of the outgoing season and the first 4 days of the incoming season.

### Transition Animation Sequence

**Day -3 to Day -1 (End of outgoing season):**
1. **Background gradient blend**: Outgoing season's color slowly fades (opacity reduces from 5% to 2%)
2. **Particle crossfade**: Outgoing particles reduce from normal to 1 on screen
3. **Banner preview**: Small "Coming Soon" tag appears on MiCampoHoy banner showing next season's illustration at 20% opacity
4. **PlantaGuardiana hint**: Current accessory starts to shimmer/fade

**Day 0 (Transition Day -- first day of new season):**
1. **Full-screen transition animation** (3 seconds, plays once on first app open):
   - Screen fades to white/black (respects theme)
   - New season name appears in `display` typography with season icon
   - Background color sweeps in from top
   - New particles begin falling
   - PlantaGuardiana appears with new accessory, does a spin animation
2. **Season notification**: "Una nueva temporada comienza, Guardian. [Season name] ha llegado."
3. **Challenge unlock toast**: All new seasonal challenges appear in mission feed

**Day +1 to Day +3 (Start of new season):**
1. New season fully active
2. "Explore this season's challenges" prompt appears in Morning Briefing
3. Old season challenges lock (any incomplete ones show final status)

### Transition Implementation

```
File: src/lib/seasonEngine.ts (new)

Key functions:
- getCurrentSeason(date: Date): Season
- getSeasonProgress(date: Date): { day: number, total: number, percent: number }
- isTransitionPeriod(date: Date): { transitioning: boolean, from?: Season, to?: Season, day: number }
- getSeasonTheme(season: Season): SeasonTheme
- getSeasonParticles(season: Season): ParticleConfig
- getPlantaAccessory(season: Season): AccessoryId
```

### Season Transition Dates

| Transition | Outgoing Last 3 | Incoming First 4 |
|-----------|-----------------|-------------------|
| Siembra -> Crecimiento | Apr 28-30 | May 1-4 |
| Crecimiento -> Lluvias | Jun 28-30 | Jul 1-4 |
| Lluvias -> Cosecha | Sep 28-30 | Oct 1-4 |
| Cosecha -> Heladas | Nov 28-30 | Dec 1-4 |
| Heladas -> Siembra | Feb 26-28 | Mar 1-4 |

---

## 8. SEASON RECAP SYSTEM

At the end of each season, a "Season Recap" screen is generated. This is a shareable summary card (similar to Spotify Wrapped or Strava Year in Review).

### Recap Content

Each recap contains:

1. **Header**: Season name + date range + user's PlantaGuardiana with seasonal accessory
2. **Stats Block**:
   - Days active this season
   - Total XP earned
   - Missions completed
   - Mini-games played
   - Alerts responded to
   - Longest streak during the season
3. **Challenges Summary**: Which seasonal challenges were completed (checkmarks) vs incomplete
4. **Badges Earned**: Display all badges earned this season with rarity glow
5. **Highlight Moment**: AI-generated one-liner: "Tu mejor momento: respondiste a 3 alertas criticas en un solo dia durante la tormenta del 15 de agosto."
6. **Comparison**: "Fuiste mas activo que el 73% de los guardianes de tu region."
7. **PlantaGuardiana Growth**: Side-by-side of plant at season start vs season end
8. **Next Season Preview**: One-line teaser: "La proxima temporada: Cosecha. Prepara tus herramientas."

### Recap Visual Design

```
Layout: Single scrollable card, aspect ratio 9:16 (shareable to stories)
Background: Season's primary color at 15% opacity over card background
Typography: display size for season name, heading for stats, body for descriptions
Border: 2px rounded (16px radius) with season accent color
Share button: Bottom of card, generates PNG image for WhatsApp/social sharing
```

### Recap Trigger

- Automatically generated on the last day of each season
- Push notification: "Tu resumen de [Season] esta listo, Guardian."
- Accessible anytime from PerfilHub under "Mis Temporadas" section
- Stored in Supabase: `resumen_temporada` table

### Implementation

```
File: src/components/gamificacion/SeasonRecap.tsx (new)
File: src/hooks/useSeasonRecap.ts (new)

Dependencies:
- seasonEngine.ts for date logic
- useProgresion for XP/streak data
- useLogros for badges
- useMisiones for mission completion data
- useGenerarMemoriaAI (previously orphaned -- wire it here for the AI highlight)
```

---

## 9. YEAR-END REPORT: GUARDIAN DEL ANO

Generated during Week 5 of Heladas (Dec 29 - Jan 4). This is the crown jewel of the recap system -- a comprehensive annual summary.

### Content Structure

**Page 1: The Journey**
- "Guardian [Name], este fue tu ano."
- Total days active (out of 365)
- Annual streak record
- Total XP earned
- Level progression (start vs end of year)

**Page 2: By The Seasons**
- 5-panel strip showing each season's key stat
- Which season was their most active
- Which season had their longest streak
- Season-by-season PlantaGuardiana evolution filmstrip

**Page 3: Achievements**
- Total badges earned / total available
- Rarest badge earned
- Badges displayed in a trophy case layout
- Highlight: any Legendary or Epic badges with glow effect

**Page 4: Impact**
- "Este ano, respondiste a [X] alertas."
- "Jugaste [X] minijuegos y aprendiste sobre [topics]."
- "Tu PlantaGuardiana crecio de semilla a [current stage]."
- If savings tracker is active: "Ahorraste aproximadamente [X] litros de agua."

**Page 5: Community**
- League history: which leagues they competed in
- Highest league reached
- "Fuiste mas activo que el [X]% de los guardianes."
- Mentor stats (if applicable)

**Page 6: Looking Ahead**
- "La proxima temporada de Siembra comienza en [X] dias."
- Goals prompt: "Que quieres lograr el proximo ano, Guardian?"
- CTA: Share your Guardian del Ano report

### Visual Design

```
Format: Multi-page scrollable report (swipeable cards, 5-6 pages)
Aspect ratio: 9:16 per page (shareable)
Color scheme: Gold (#FFC800) + Dark background (#131F24)
Special effect: Subtle golden particle shower on Page 1
Typography: display for headers, heading for stats, body for narrative
PlantaGuardiana: Appears on every page with Legendary golden glow if user completed full year
```

### Shareable Output

- Each page exportable as individual PNG
- Full report exportable as a single carousel image set
- WhatsApp share button (primary -- most used in rural Mexico)
- Copy-link option for social media

### Implementation

```
File: src/components/gamificacion/GuardianDelAno.tsx (new)
File: src/hooks/useAnnualReport.ts (new)

Dependencies:
- All season recap data
- useProgresion for annual XP/level data
- useLogros for complete achievement history
- useTablaClasificacion for league history
- useGenerarMemoriaAI for AI-generated narrative highlights
```

---

## 10. IMPLEMENTATION NOTES

### New Files Required

| File | Purpose |
|------|---------|
| `src/lib/seasonEngine.ts` | Season detection, transitions, theme selection |
| `src/components/gamificacion/SeasonRecap.tsx` | End-of-season recap card |
| `src/components/gamificacion/SeasonTransition.tsx` | Full-screen transition animation |
| `src/components/gamificacion/SeasonParticles.tsx` | Background particle effects per season |
| `src/components/gamificacion/GuardianDelAno.tsx` | Annual report multi-page component |
| `src/hooks/useSeasonRecap.ts` | Fetch/generate season summary data |
| `src/hooks/useAnnualReport.ts` | Fetch/generate annual report data |
| `src/hooks/useSeason.ts` | Current season state, theme, transition status |

### Database Tables

| Table | Columns | Purpose |
|-------|---------|---------|
| `temporadas_usuario` | `id`, `user_id`, `season`, `year`, `days_active`, `xp_earned`, `missions_completed`, `challenges_completed`, `badges_earned`, `longest_streak`, `created_at` | Per-season stats |
| `desafios_temporada` | `id`, `user_id`, `season`, `year`, `challenge_id`, `progress`, `completed`, `completed_at` | Seasonal challenge progress |
| `reporte_anual` | `id`, `user_id`, `year`, `report_data` (JSONB), `generated_at` | Cached annual report |

### Existing Files to Modify

| File | Change |
|------|--------|
| `src/pages/MiCampoHoy.tsx` | Add seasonal banner, particle overlay, season-aware card borders |
| `src/components/gamificacion/PlantaGuardiana.tsx` | Add seasonal accessory rendering |
| `src/lib/plantaEmotionEngine.ts` | Add season-aware emotion weighting |
| `src/lib/narrativeEngine.ts` | Add seasonal narrative templates |
| `src/pages/MisionesHub.tsx` | Add seasonal challenge section |
| `src/pages/PerfilHub.tsx` | Add "Mis Temporadas" recap section |
| `src/pages/Tienda.tsx` | Add seasonal cosmetics inventory |
| `src/config/themes.ts` (or equivalent) | Add season-specific theme overrides |

### Priority Order

1. `seasonEngine.ts` -- foundation for everything else
2. `useSeason.ts` hook -- makes season data available app-wide
3. Seasonal visual treatment on MiCampoHoy (banner + borders)
4. PlantaGuardiana seasonal accessories
5. Seasonal challenges in MisionesHub
6. Season Recap component
7. Transition animations
8. Particle effects
9. Annual report
