# Oleada 4 Review — Combined Panel (6 Personas)

> **Pages reviewed:** MiCampoHoy, Explorar, Landing, PerfilHub
> **Date:** 2026-03-31
> **Context:** Master Plan "Guardian del Campo" narrative rebuild

---

## E7 — Sharon Thomas (Agronomist, domain expert)

**Score: 7/10**

**Top strength:** The Morning Patrol (MiCampoHoy) correctly structures alerts by severity (alta/media/baja) using a traffic-light system that any agronomist would recognize. Tying the AI briefing message to the actual alert count gives the summary real agricultural relevance — the farmer sees immediately whether there are critical issues, moderate concerns, or all-clear. The weather card linking to remote sensing is a sound decision; satellite data is the backbone of precision agriculture.

**Top weakness:** The "Academia del Guardian" (Explorar) topics are pedagogically thin. Each node has a one-sentence description ("Aprende sobre tipos de suelo, pH y nutrientes esenciales para tus cultivos"), but there is no indication of actual lesson content behind the buttons. The topics (Suelo, Riego, Plagas, Clima, Fertilizacion, Tecnologia, Negocio) cover the right domains but the descriptions read like course catalog summaries, not learning objectives. A real agronomist would ask: "What will I actually learn about soil pH? Which pests? What irrigation method?" Without substantive content, the Academy risks being perceived as decoration rather than education.

**Recommendation:** Add 2-3 specific learning outcomes per node (e.g., "Aprende a interpretar pH del suelo entre 5.5-7.0 para maiz" or "Identifica gusano cogollero vs. pulgon por sintomas foliares"). This transforms the Academy from a menu into a curriculum.

---

## E8 — Diego (22, agronomy student, Gen Z)

**Score: 8/10**

**Top strength:** The Landing page is genuinely impressive. The 600-frame scroll-driven canvas animation with GSAP, Lenis smooth scroll, crossfade blending, and parallax sections is the kind of cinematic web experience that stands out on a portfolio or gets shared in a WhatsApp group. The copy ("Tu campo cobra vida. Resolver problemas te recompensa.") is punchy and modern. The Duolingo-style zigzag learning path in Explorar with pulsing glow on the current node, checkmarks on completed nodes, and locked states feels like a real game — this is something I would show classmates.

**Top weakness:** The Explorar page is static. There are only 7 hardcoded nodes with no API call, no real lesson progression, and no way to actually complete or interact with content. After the first "wow" of seeing the zigzag path, clicking a node shows a description card and a button that does nothing beyond existing. For a Gen Z user who expects instant feedback, tapping "Empezar" and getting no response is a dealbreaker. The excitement dies in the second visit.

**Recommendation:** Wire at least one node to a real mini-lesson or mini-game. Even a 3-question quiz about soil pH with XP reward on completion would transform this from a mockup into something worth returning to.

---

## E9 — Roberto (35, working farmer)

**Score: 7/10**

**Top strength:** MiCampoHoy is structured for a quick morning scan. The information hierarchy is exactly right: greeting > weather > alert status (red/yellow/green counts) > daily missions > PlantaGuardiana > streak/XP > AI briefing > urgent alert details > CTA button. A farmer can glance at the traffic-light alert summary and the top 3 missions in under 30 seconds and know whether today requires action. The dynamic CTA button ("Empezar mision del dia" vs. "Revisar mi campo" vs. "Gira la Cosecha del Dia") adapts to the current state, which reduces decision fatigue.

**Top weakness:** The weather card is a stub. It shows a sun emoji and "Consulta condiciones de tus parcelas" with a "Ver" button that navigates to remote sensing, but it does not show the actual temperature, humidity, or precipitation forecast inline. A farmer checking at 6 AM before heading to the field needs to see "28C, 65% humedad, sin lluvia" immediately — not navigate to another page. The current weather card takes up screen space but delivers zero information without a click.

**Recommendation:** Show 2-3 real weather data points inline (temperature, humidity, precipitation probability) directly on the card. Keep the "Ver" button for the full satellite view, but the card itself should answer "Do I need a jacket or an umbrella?" in zero taps.

---

## E10 — Don Aurelio (50, traditional farmer, limited tech experience)

**Score: 6/10**

**Top strength:** The greeting system is warm and respectful ("Buenos dias, Guardian"), and the time-appropriate emoji changes (morning sprout, afternoon leaf, night moon) add a human touch without being confusing. The traffic-light alert system (red circle, yellow circle, green circle with counts) is universally understood — even someone unfamiliar with apps knows red means danger. The large CTA button at the bottom with high contrast and uppercase text is hard to miss.

**Top weakness:** The page is dense with gamification jargon that would confuse a non-gamer: "XP", "Nivel", "Racha", "Misiones del dia", "PlantaGuardiana", "Cosecha del Dia". Don Aurelio would not intuitively understand what "XP" means, why a streak matters, or what a "mision" refers to in the context of farming. The PerfilHub is even worse — "Guardian Nivel 3", "Diario del Guardian", timeline events with types like "mision", "level_up", "logro" all use gaming vocabulary that has no obvious agricultural meaning. Buttons use `DIMENSIONS.minTouchTarget` which is good, but the text size in mission cards (TYPOGRAPHY.label, TYPOGRAPHY.caption) may be too small for older eyes, especially on the progress fraction "3/5" below the progress bar.

**Recommendation:** Add a first-time tooltip or glossary overlay that explains game terms in farming language: "XP = Experiencia en tu campo", "Mision = Tarea del dia para cuidar tu parcela", "Racha = Dias seguidos que revisaste tu campo". Also increase the minimum font size for secondary labels to at least 14px (currently TYPOGRAPHY.label and TYPOGRAPHY.caption are likely 11-12px).

---

## N6 — Ing. Mariana (28, agronomist/consultant)

**Score: 6/10**

**Top strength:** The PerfilHub stats row (Racha, XP total, Misiones, Logros) provides a quick snapshot of farmer engagement that a consultant could reference during an advisory session. The timeline ("Diario del Guardian") with typed events (mission, level_up, logro, alerta, xp, planta) creates an activity log that could serve as evidence of farmer participation in a technical assistance program — useful for reporting to CAETEC or government agriculture programs.

**Top weakness:** The profile lacks any agronomic data. There are no parcela summaries, no crop types, no hectares under management, no NDVI trends, no alert resolution rates, no seasonal performance metrics. A consultant visiting a farmer's profile sees gamification stats (XP, streaks, achievements) but nothing about actual agricultural outcomes. The "Diario del Guardian" records game events, not farming events. A professional agronomist needs to see: "This farmer manages 12 ha of maize, responded to 8/10 alerts within 24 hours, and improved average NDVI by 4% over 3 months." Without this, the profile is a game scoreboard, not a professional tool.

**Recommendation:** Add an "Agronomic Summary" card between the stats row and the timeline, showing: total hectares, active crop types, alert response rate, and a mini NDVI trend sparkline. This makes the profile useful for both the farmer and their consultant.

---

## N8 — Lic. Fernanda (investor/business evaluator)

**Score: 8/10**

**Top strength:** The Landing page communicates the value proposition effectively within 30 seconds. "Tu campo cobra vida. Resolver problemas te recompensa." immediately frames the product. The three feature pillars (Protege/Aprende/Crece) with concrete descriptions (alerts for pests/irrigation/climate, mini-games that teach precision agriculture, level up while your harvest improves) clearly articulate what the product does. The "How it Works" 3-step section (Register your plot, Receive morning briefing, Complete missions) makes the user journey tangible. The social proof section (70 ha monitored, 248 alerts resolved, 120 active guardians, CAETEC/Tec de Monterrey pilot, Sentinel-2/ESA data) provides credibility signals. The cinematic scroll animation signals engineering ambition, which matters for a tech startup pitch.

**Top weakness:** The stats are modest and static. "70 ha monitored" and "120 active guardians" are pilot-scale numbers that will not impress a growth-stage investor. More critically, there is no mention of retention metrics, churn reduction, or agricultural outcomes (yield improvement, water savings, alert-to-action time). The CTA ("Empieza tu patrulla") is consumer-facing but there is no enterprise or partnership CTA — no "Schedule a demo for your cooperative" or "Deploy for your region." The pricing page link exists in the nav but the Landing itself does not hint at the business model, which leaves an investor wondering how this makes money.

**Recommendation:** Add a "Results" subsection between the stats and the CTA that shows 1-2 outcome metrics (e.g., "Farmers who complete Morning Patrol daily resolve alerts 3x faster") and add a secondary CTA for institutional buyers ("Implementa SmartGrow en tu cooperativa"). This signals both product-market fit and a revenue path.

---

## Summary Table

| Persona | Score | Top Strength | Top Weakness |
|---------|-------|-------------|--------------|
| E7 Sharon (Agronomist) | 7 | Traffic-light alert severity in Morning Patrol | Academy node descriptions lack real learning content |
| E8 Diego (Student) | 8 | Cinematic Landing + Duolingo-style zigzag path | Explorar nodes are static with no interactive content |
| E9 Roberto (Farmer) | 7 | Morning Patrol scannable in under 30 seconds | Weather card is a stub with no inline data |
| E10 Don Aurelio (Traditional) | 6 | Universal traffic-light system + warm greetings | Gamification jargon with no explanations; small text |
| N6 Ing. Mariana (Consultant) | 6 | Timeline as participation evidence for programs | Zero agronomic data in profile (no parcelas, NDVI, crops) |
| N8 Lic. Fernanda (Investor) | 8 | Clear value prop + credibility signals in 30 seconds | No outcome metrics or enterprise/institutional CTA |

**Average score: 7.0/10**

---

## Cross-Cutting Themes

1. **Form over function in Explorar:** Every persona noticed that the Academy looks great but contains no real content behind the nodes. This is the single highest-impact gap.

2. **Weather stub in MiCampoHoy:** The weather card occupies prime real estate but delivers no inline data. Both the farmer (Roberto) and the agronomist (Sharon) flagged this.

3. **Gamification vocabulary barrier:** Don Aurelio and Ing. Mariana both noted that terms like XP, Racha, Mision, and Nivel lack agricultural grounding. The narrative says "Guardian del Campo" but the UI still speaks "gamer."

4. **Profile lacks agricultural substance:** The PerfilHub is a gamification dashboard, not a farming journal. Adding agronomic metrics would serve both the farmer and external stakeholders (consultants, investors, cooperatives).

5. **Landing is strong but needs business depth:** The consumer pitch is effective, but the institutional/investor angle is missing.
