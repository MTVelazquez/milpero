# SmartGrow WhatsApp Bot Specification

> **Agent:** X15 -- WhatsApp Bot Designer
> **Date:** 2026-03-31
> **Priority:** P2 (Master Plan) -- elevated to P1 based on Persona E9 (Roberto) feedback
> **Key insight:** Roberto rated WhatsApp 9/10 and said "si hacen eso bien, ni siquiera necesito la app."

---

## Table of Contents

1. [Design Principles](#1-design-principles)
2. [Message Templates](#2-message-templates)
3. [Conversation Flows](#3-conversation-flows)
4. [Integration Architecture](#4-integration-architecture)
5. [Opt-In / Opt-Out Flow](#5-opt-in--opt-out-flow)
6. [Rate Limiting](#6-rate-limiting)
7. [Cost Estimation](#7-cost-estimation)
8. [Implementation Roadmap](#8-implementation-roadmap)

---

## 1. Design Principles

These principles are derived directly from Roberto's persona evaluation:

| Principle | Rationale |
|-----------|-----------|
| **Information first, gamification invisible** | Roberto does not want XP, plantitas, or levels in his WhatsApp. He wants weather, alerts, and savings in pesos. |
| **30-second interactions** | Every message must be readable and actionable in under 30 seconds. Roberto has 30 minutes between field and lunch. |
| **No guilt mechanics** | Never send "tu planta esta triste" or streak-shaming messages. Report streaks as neutral fact, never as loss. |
| **Peso-denominated value** | Every weekly summary must include estimated savings in MXN. This is what makes Roberto recommend the app. |
| **WhatsApp-native UX** | Use Interactive Buttons (max 3) and List Messages (max 10 options). No links that force app opens unless user requests it. |
| **Respectful frequency** | Max 3 messages/day. Critical alerts bypass this limit. User controls everything. |

---

## 2. Message Templates

WhatsApp Business API requires pre-approved **Message Templates** for business-initiated conversations (outside the 24-hour window). Below are the 7 templates SmartGrow needs.

### 2.1 Morning Briefing (daily, 7:00 AM local time)

**Template name:** `morning_briefing`
**Category:** UTILITY
**Trigger:** Cron job via Supabase Edge Function, daily at 7:00 AM CST

```
Buenos dias, {{1}}.

{{2}} Clima: {{3}}, {{4}}
{{5}}
{{6}} misiones del dia disponibles
Racha: {{7}} dias

Responde:
```

**Interactive Buttons (3 max):**
| Button ID | Label |
|-----------|-------|
| `alert_detail` | Ver detalle de alerta |
| `open_app` | Abrir app |
| `mute_today` | Silenciar hoy |

**Example rendered:**
```
Buenos dias, Roberto.

Clima: 32 C, sin lluvia
1 alerta media: Posible estres hidrico en Parcela Norte
3 misiones del dia disponibles
Racha: 12 dias

Responde:
[Ver detalle de alerta] [Abrir app] [Silenciar hoy]
```

**Variable mapping:**

| Var | Source | Example |
|-----|--------|---------|
| `{{1}}` | `profiles.first_name` | Roberto |
| `{{2}}` | Weather API (OpenMeteo) | Sol |
| `{{3}}` | Weather API temp | 32 C |
| `{{4}}` | Weather API precip summary | sin lluvia |
| `{{5}}` | Top alert from `alertas` table (severity desc, limit 1). If none: "Sin alertas activas" | 1 alerta media: Posible estres hidrico en Parcela Norte |
| `{{6}}` | Count from `misiones_usuario` where status=pending | 3 |
| `{{7}}` | `progresion_usuario.racha_actual` | 12 |

---

### 2.2 Critical Alert (immediate, any time)

**Template name:** `critical_alert`
**Category:** UTILITY
**Trigger:** INSERT on `alertas` table WHERE `severidad = 'critica'`

```
ALERTA CRITICA -- SmartGrow

Parcela: {{1}} ({{2}} ha)
Problema: {{3}}
Accion sugerida: {{4}}

Responde:
```

**Interactive Buttons:**
| Button ID | Label |
|-----------|-------|
| `mark_resolved` | Marcar como atendida |
| `more_info` | Ver mas info |
| `call_agronomist` | Llamar a agronomo |

**Example rendered:**
```
ALERTA CRITICA -- SmartGrow

Parcela: Norte (5 ha)
Problema: Plaga detectada (trips en citricos)
Accion sugerida: Aplicar control biologico

Responde:
[Marcar como atendida] [Ver mas info] [Llamar a agronomo]
```

**Variable mapping:**

| Var | Source |
|-----|--------|
| `{{1}}` | `parcelas.nombre` |
| `{{2}}` | `parcelas.hectareas` |
| `{{3}}` | `alertas.titulo` + `alertas.descripcion` (truncated to 100 chars) |
| `{{4}}` | `alertas.accion_sugerida` |

---

### 2.3 Trivia Result (shareable, after daily trivia completion)

**Template name:** `trivia_result`
**Category:** MARKETING
**Trigger:** User completes daily Trivia Agricola in-app; Edge Function sends result

```
Trivia Agricola -- {{1}}

{{2}}/5 respuestas correctas
{{3}}

{{4}}

Reta a un amigo -- reenvia este mensaje!
```

**No buttons** (this is a shareable card; user forwards it manually).

**Variable mapping:**

| Var | Source | Example |
|-----|--------|---------|
| `{{1}}` | Date formatted `dd/MM/yyyy` | 31/03/2026 |
| `{{2}}` | `trivia_resultado.correctas` | 4 |
| `{{3}}` | Emoji grid (Wordle-style): green/red squares | (grid of colored squares) |
| `{{4}}` | Conditional message based on score | "Casi perfecto! Solo fallaste la de suelos." |

**Emoji grid generation logic:**
```
correct answer  ->  green square
wrong answer    ->  red square
Example 5/5:   green green green green green
Example 3/5:   green red green green red
```

---

### 2.4 Weekly Summary (Sunday 8:00 PM)

**Template name:** `weekly_summary`
**Category:** UTILITY
**Trigger:** Cron job, Sundays at 20:00 CST

```
Resumen semanal -- SmartGrow

Semana del {{1}} al {{2}}

Alertas resueltas: {{3}}
Misiones completadas: {{4}}
Racha actual: {{5}} dias
Ahorro estimado: ${{6}} MXN

{{7}}

Responde:
```

**Interactive Buttons:**
| Button ID | Label |
|-----------|-------|
| `see_full_report` | Ver reporte completo |
| `share_summary` | Compartir resumen |

**Variable mapping:**

| Var | Source | Example |
|-----|--------|---------|
| `{{1}}` | Week start date | 24/03 |
| `{{2}}` | Week end date | 30/03 |
| `{{3}}` | Count resolved alerts this week | 5 |
| `{{4}}` | Count completed missions this week | 18 |
| `{{5}}` | `progresion_usuario.racha_actual` | 12 |
| `{{6}}` | `savings_tracker` aggregated weekly savings | 1,850 |
| `{{7}}` | AI-generated one-line insight | "Tus tiempos de respuesta a alertas mejoraron 40% vs la semana pasada." |

**Design note:** The savings number (`${{6}} MXN`) is the single most important element in this message. Roberto said: "Si me muestras ahorro en pesos, te doy chance." This is what drives word-of-mouth referrals.

---

### 2.5 Streak Warning (evening, if no activity)

**Template name:** `streak_warning`
**Category:** UTILITY
**Trigger:** 8:00 PM CST if `progresion_usuario.ultima_actividad < today` AND `racha_actual >= 3`

```
Tu racha de {{1}} dias sigue activa hasta medianoche.

Abre SmartGrow para mantenerla, o ignora este mensaje -- tu decides.
```

**Interactive Buttons:**
| Button ID | Label |
|-----------|-------|
| `open_app` | Abrir SmartGrow |
| `use_freeze` | Usar proteccion de racha |

**Critical design rule:** This message is **neutral, not guilt-inducing**. No sad plants, no "you'll lose your streak!", no emotional manipulation. Roberto explicitly said: "si me castiga por romperlo, la borro." The phrase "o ignora este mensaje -- tu decides" is intentional -- it gives the user full control and respects their autonomy.

**Suppression rules:**
- Only send if streak >= 3 days (no point warning about a 1-day streak)
- Never send if user muted today via `mute_today` button
- Never send if user opted out of streak warnings
- Max 1 streak warning per day

---

### 2.6 Medium Alert (non-critical, batched)

**Template name:** `medium_alert`
**Category:** UTILITY
**Trigger:** INSERT on `alertas` WHERE `severidad = 'media'`, batched (max 1 per 4 hours)

```
Alerta en tu campo -- SmartGrow

Parcela: {{1}}
{{2}}
Prioridad: Media

Responde:
```

**Interactive Buttons:**
| Button ID | Label |
|-----------|-------|
| `mark_resolved` | Marcar como atendida |
| `more_info` | Ver mas info |
| `ignore_alert` | Ignorar |

---

### 2.7 Monthly Harvest Report (1st of each month)

**Template name:** `monthly_report`
**Category:** UTILITY
**Trigger:** Cron job, 1st of month at 9:00 AM CST

```
Reporte mensual -- {{1}} {{2}}

Dias activo: {{3}}/{{4}}
Alertas resueltas: {{5}}
Mejor racha: {{6}} dias
Ahorro estimado del mes: ${{7}} MXN

{{8}}

Responde:
```

**Interactive Buttons:**
| Button ID | Label |
|-----------|-------|
| `download_pdf` | Descargar PDF |
| `share_report` | Compartir reporte |

**Variable mapping:**

| Var | Source | Example |
|-----|--------|---------|
| `{{1}}` | Month name | Marzo |
| `{{2}}` | Year | 2026 |
| `{{3}}` | Days with activity this month | 28 |
| `{{4}}` | Days in month | 31 |
| `{{5}}` | Total resolved alerts | 14 |
| `{{6}}` | Max streak achieved this month | 19 |
| `{{7}}` | Monthly savings total | 4,200 |
| `{{8}}` | AI-generated narrative insight | "Este mes actuaste 2x mas rapido en alertas de riego. Tu NDVI promedio subio 6%." |

**Roberto's use case:** "Un PDF que pueda ensenarle a mi agronomo o a la financiera cuando pido credito." The PDF download is critical -- it gives the data a tangible, professional format that serves Roberto's real business needs.

---

## 3. Conversation Flows

### 3.1 Morning Briefing Flow

```
SmartGrow sends: morning_briefing
    |
    +-- User taps [Ver detalle de alerta]
    |       |
    |       +-- Bot sends: Alert detail with parcela map thumbnail
    |       |       |
    |       |       +-- [Marcar como atendida] -> Update alertas.status = 'resuelta', +XP
    |       |       +-- [Ver mas info] -> Send extended description + recommendation
    |       |       +-- [Llamar a agronomo] -> Send agronomist phone number
    |       |
    +-- User taps [Abrir app]
    |       |
    |       +-- Bot sends: Deep link URL to mi-campo page
    |       |
    +-- User taps [Silenciar hoy]
            |
            +-- Bot sends: "Listo, no te molestaremos hoy. Manana te mandamos tu briefing."
            +-- Set mute flag in user_preferences until midnight
```

### 3.2 Critical Alert Flow

```
SmartGrow sends: critical_alert
    |
    +-- User taps [Marcar como atendida]
    |       |
    |       +-- Bot: "Alerta marcada como atendida. Buen trabajo. (+15 XP)"
    |       +-- Update alertas.status = 'resuelta'
    |       +-- Award XP silently (no gamification fanfare in WhatsApp)
    |
    +-- User taps [Ver mas info]
    |       |
    |       +-- Bot sends: Extended alert data (description, historical context,
    |       |              recommended products, nearest supplier if available)
    |       +-- Interactive Buttons:
    |               [Marcar como atendida]
    |               [Abrir en app]
    |
    +-- User taps [Llamar a agronomo]
            |
            +-- Bot sends: "Tu agronomo asignado: Ing. {{nombre}} -- {{telefono}}"
            +-- If no agronomist configured:
                "No tienes agronomo asignado. Configura uno en la app > Ajustes."
```

### 3.3 Free-Text Query Flow (within 24-hour session window)

When the user sends a free-text message (not a button tap), the bot enters conversational mode. This is within the 24-hour session window so no template is needed.

```
User: "Como va mi parcela norte?"
    |
    +-- Edge Function receives text
    +-- Intent classification (simple keyword matching, no LLM needed for v1):
    |       "parcela" + name -> QUERY_PARCELA
    |       "clima" / "tiempo" -> QUERY_WEATHER
    |       "alerta" -> QUERY_ALERTS
    |       "ahorro" / "savings" -> QUERY_SAVINGS
    |       "ayuda" / "help" -> SHOW_HELP
    |       unrecognized -> FALLBACK
    |
    +-- QUERY_PARCELA:
    |       Bot: "Parcela Norte (5 ha) -- Naranjas Valencia
    |             NDVI promedio: 0.72 (estable)
    |             Ultima alerta: Estres hidrico leve (hace 2 dias, resuelta)
    |             Proximo riego recomendado: manana 6 AM
    |             Ahorro acumulado: $3,200 MXN este mes"
    |
    +-- QUERY_WEATHER:
    |       Bot: "Montemorelos, NL -- Hoy: 34 C max, 22 C min
    |             Lluvia: 0% probabilidad
    |             Manana: 30% prob. de lluvia por la tarde
    |             Recomendacion: Riega hoy, manana podria no ser necesario."
    |
    +-- QUERY_ALERTS:
    |       Bot: "Tienes {{n}} alertas activas:
    |             1. [Media] Estres hidrico -- Parcela Norte
    |             2. [Baja] NDVI bajo -- Parcela Sur, sector 3
    |             Responde con el numero para ver detalle."
    |
    +-- QUERY_SAVINGS:
    |       Bot: "Ahorro estimado este mes: $4,200 MXN
    |             - Riego optimizado: $2,800
    |             - Fumigada evitada: $1,400
    |             Acumulado 2026: $18,600 MXN"
    |
    +-- FALLBACK:
            Bot: "No entendi tu mensaje. Puedes preguntarme:
                  - 'Como va mi parcela [nombre]?'
                  - 'Que alertas tengo?'
                  - 'Como esta el clima?'
                  - 'Cuanto he ahorrado?'
                  Escribe 'ayuda' para ver todas las opciones."
```

### 3.4 Streak Warning Flow

```
SmartGrow sends: streak_warning (8:00 PM)
    |
    +-- User taps [Abrir SmartGrow]
    |       |
    |       +-- Deep link to mi-campo page
    |
    +-- User taps [Usar proteccion de racha]
    |       |
    |       +-- Check if user has streak freeze available
    |       +-- If yes: "Proteccion activada. Tu racha de {{n}} dias esta a salvo."
    |       +-- If no: "No tienes protecciones disponibles. Consigue una en la tienda de SmartGrow."
    |
    +-- User ignores message
            |
            +-- No follow-up. Ever. Respect silence.
```

---

## 4. Integration Architecture

### 4.1 System Overview

```
+-------------------+     +----------------------+     +-------------------+
|                   |     |                      |     |                   |
|   Supabase DB     +---->+  Supabase Edge       +---->+  WhatsApp Cloud   |
|   (postgres)      |     |  Functions           |     |  API (Meta)       |
|                   |     |                      |     |                   |
+--------+----------+     +----------+-----------+     +---------+---------+
         |                           |                           |
         |  DB triggers              |  Webhook handler          |  Message delivery
         |  (alert inserts,          |  (incoming messages)      |  + read receipts
         |   cron schedules)         |                           |
         |                           v                           v
         |                +----------+-----------+     +---------+---------+
         |                |                      |     |                   |
         +--------------->+  Weather API         |     |  User's WhatsApp  |
                          |  (OpenMeteo)         |     |                   |
                          +----------------------+     +-------------------+
```

### 4.2 Edge Functions

| Function | Trigger | Purpose |
|----------|---------|---------|
| `send-morning-briefing` | pg_cron daily 7:00 AM | Aggregate user data, weather, alerts. Send `morning_briefing` template. |
| `send-critical-alert` | DB trigger on `alertas` INSERT (severity=critica) | Immediate alert delivery. Bypass rate limits. |
| `send-medium-alert` | DB trigger on `alertas` INSERT (severity=media) | Queue alert; batch send max 1 per 4 hours. |
| `send-weekly-summary` | pg_cron Sunday 20:00 | Aggregate weekly stats + savings. Send `weekly_summary` template. |
| `send-monthly-report` | pg_cron 1st of month 09:00 | Generate narrative + PDF. Send `monthly_report` template. |
| `send-streak-warning` | pg_cron daily 20:00 | Check users with streak >= 3 and no activity today. Send `streak_warning`. |
| `send-trivia-result` | Called by trivia completion handler | Format result grid. Send `trivia_result` template. |
| `whatsapp-webhook` | HTTP POST from WhatsApp Cloud API | Handle incoming messages: button taps, free-text queries, opt-in/opt-out commands. |

### 4.3 Database Schema Additions

```sql
-- WhatsApp user preferences and session tracking
CREATE TABLE whatsapp_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    phone_number TEXT NOT NULL UNIQUE,      -- E.164 format: +5218121234567
    opted_in BOOLEAN DEFAULT FALSE,
    opted_in_at TIMESTAMPTZ,
    opted_out_at TIMESTAMPTZ,
    morning_briefing_enabled BOOLEAN DEFAULT TRUE,
    streak_warnings_enabled BOOLEAN DEFAULT TRUE,
    weekly_summary_enabled BOOLEAN DEFAULT TRUE,
    monthly_report_enabled BOOLEAN DEFAULT TRUE,
    trivia_results_enabled BOOLEAN DEFAULT TRUE,
    muted_until TIMESTAMPTZ,               -- Silenciar hoy sets this to midnight
    preferred_hour_briefing INT DEFAULT 7,  -- Hour in local time (future: personalize)
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Message log for rate limiting and analytics
CREATE TABLE whatsapp_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id),
    direction TEXT CHECK (direction IN ('outbound', 'inbound')),
    template_name TEXT,                     -- NULL for free-text / session messages
    wamid TEXT,                             -- WhatsApp Message ID from Cloud API
    status TEXT DEFAULT 'sent',             -- sent, delivered, read, failed
    content_preview TEXT,                   -- First 100 chars for debugging
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Rate limit tracking (denormalized for fast queries)
CREATE TABLE whatsapp_rate_limits (
    user_id UUID REFERENCES auth.users(id),
    date DATE DEFAULT CURRENT_DATE,
    messages_sent INT DEFAULT 0,
    last_medium_alert_at TIMESTAMPTZ,       -- For 4-hour batching
    PRIMARY KEY (user_id, date)
);

-- RLS policies
ALTER TABLE whatsapp_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_rate_limits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own whatsapp prefs"
    ON whatsapp_users FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can update own whatsapp prefs"
    ON whatsapp_users FOR UPDATE
    USING (auth.uid() = user_id);
```

### 4.4 WhatsApp Cloud API Configuration

**Required Meta Business assets:**
- Meta Business Account (verified)
- WhatsApp Business Account
- Phone number registered with WhatsApp Business Platform
- System User token with `whatsapp_business_messaging` permission

**API endpoints used:**

| Endpoint | Usage |
|----------|-------|
| `POST /v21.0/{phone_number_id}/messages` | Send templates + session messages |
| `POST /v21.0/{waba_id}/message_templates` | Register/update templates |
| `GET /v21.0/{waba_id}/message_templates` | Verify template approval status |

**Webhook events subscribed:**
- `messages` (incoming text + button replies)
- `statuses` (sent, delivered, read, failed)

### 4.5 Environment Variables (Supabase Secrets)

```
WHATSAPP_PHONE_NUMBER_ID=   # Meta phone number ID
WHATSAPP_BUSINESS_ACCOUNT_ID=  # WABA ID
WHATSAPP_API_TOKEN=         # System User token
WHATSAPP_VERIFY_TOKEN=      # Webhook verification token
WHATSAPP_WEBHOOK_SECRET=    # Webhook payload signature key
OPENMETEO_API_URL=https://api.open-meteo.com/v1/forecast
```

---

## 5. Opt-In / Opt-Out Flow

WhatsApp Business Policy requires explicit opt-in before sending templates. SmartGrow implements a double opt-in.

### 5.1 Opt-In (in-app)

```
Step 1: User goes to Settings > Notificaciones > WhatsApp
Step 2: Enters phone number (validated as Mexican mobile: +52 1 XXX XXX XXXX)
Step 3: App sends OTP via WhatsApp Cloud API (verification message)
Step 4: User enters 6-digit code in app
Step 5: whatsapp_users.opted_in = TRUE
Step 6: Bot sends welcome message:

    "Bienvenido a SmartGrow por WhatsApp, {{nombre}}.

    Te mandaremos:
    - Briefing matutino (7 AM)
    - Alertas criticas (inmediatas)
    - Resumen semanal (domingos)
    - Reporte mensual

    Escribe DETENER en cualquier momento para dejar de recibir mensajes.
    Escribe AYUDA para ver los comandos disponibles."
```

### 5.2 Opt-Out

Multiple opt-out mechanisms (WhatsApp policy compliance):

| Method | Action |
|--------|--------|
| User texts `DETENER` or `STOP` | Immediate opt-out. Bot confirms: "Has dejado de recibir mensajes de SmartGrow. Escribe ACTIVAR si cambias de opinion." |
| User texts `SILENCIO` | Mute for 24 hours. Bot: "Silenciado hasta manana. Las alertas criticas seguiran llegando." |
| In-app toggle | Settings > WhatsApp > disable toggle |
| User blocks the number | WhatsApp API status webhook reports `failed`. Auto opt-out after 3 consecutive failures. |

**Critical alerts exception:** Even when muted (`SILENCIO`), critical alerts (severity = critica) are always delivered. This is a safety feature -- a pest outbreak or equipment failure cannot wait. The opt-out message clarifies this: "Las alertas criticas seguiran llegando."

Full opt-out (`DETENER`) stops everything, including critical alerts.

---

## 6. Rate Limiting

### 6.1 Daily Message Budget

| Message Type | Max per Day | Bypasses Limit? |
|-------------|-------------|-----------------|
| Morning Briefing | 1 | No |
| Critical Alert | Unlimited | **Yes** |
| Medium Alert | 1 (batched per 4 hours) | No |
| Streak Warning | 1 | No |
| Trivia Result | 1 | No |
| Weekly Summary | 1 (Sundays only) | No |
| Monthly Report | 1 (1st of month) | No |
| Session replies (to user queries) | Unlimited within 24h window | N/A (user-initiated) |

**Standard daily max (non-critical):** 3 outbound template messages.

### 6.2 Rate Limit Logic

```
function canSendMessage(userId, templateName, severity):
    if severity == 'critica':
        return TRUE  // Critical alerts always go through

    today = getCurrentDate()
    rate = getRateLimit(userId, today)

    if rate.messages_sent >= 3:
        return FALSE  // Daily limit reached

    if templateName == 'medium_alert':
        if rate.last_medium_alert_at > (now - 4 hours):
            return FALSE  // Batch medium alerts
        queue for next 4-hour window

    return TRUE
```

### 6.3 Smart Consolidation

When the daily budget is tight, consolidate messages:
- If a medium alert and streak warning would both send today, and 2 messages have already been sent, combine them into one:
  ```
  "Tu campo tiene 1 alerta pendiente y tu racha de 12 dias sigue activa.
  [Ver alerta] [Abrir app]"
  ```

---

## 7. Cost Estimation

### 7.1 WhatsApp Business API Pricing (Mexico, as of 2026)

WhatsApp charges per **conversation** (24-hour window), not per message.

| Conversation Type | Cost (USD) | Description |
|-------------------|-----------|-------------|
| **Utility** | ~$0.0085 | Business-initiated: alerts, briefings, reports |
| **Marketing** | ~$0.0175 | Business-initiated: trivia results, promotions |
| **Service** | Free (first 1,000/month) | User-initiated (24h session window) |

*Note: Meta updates pricing periodically. Verify at https://developers.facebook.com/docs/whatsapp/pricing*

### 7.2 Monthly Cost per User (Active)

Assuming a daily-active user (Roberto's profile):

| Message | Frequency | Type | Conversations/Month |
|---------|-----------|------|-------------------|
| Morning Briefing | Daily | Utility | 30 |
| Critical Alert | ~2/month | Utility | 2 (often same conversation as briefing) |
| Medium Alert | ~8/month | Utility | 8 (often same conversation) |
| Streak Warning | ~10/month | Utility | 10 (often same conversation as briefing) |
| Weekly Summary | 4/month | Utility | 4 |
| Monthly Report | 1/month | Utility | 1 |
| Trivia Result | ~15/month | Marketing | 15 |

**Key cost optimization:** Messages sent within 24 hours of the last business-initiated message of the same category share the same conversation window. The morning briefing at 7 AM opens a utility window -- the streak warning at 8 PM is within that same 24h window and costs nothing extra.

**Realistic conversations per month:**

| Category | Conversations | Unit Cost | Total |
|----------|--------------|-----------|-------|
| Utility | ~35 | $0.0085 | $0.30 |
| Marketing | ~15 | $0.0175 | $0.26 |
| Service (free tier) | ~10 | $0.00 | $0.00 |
| **Total per user/month** | | | **~$0.56 USD** |

### 7.3 Scaling Costs

| Users | Monthly Cost (USD) | Annual Cost (USD) |
|-------|-------------------|-------------------|
| 100 | $56 | $672 |
| 500 | $280 | $3,360 |
| 1,000 | $560 | $6,720 |
| 5,000 | $2,800 | $33,600 |
| 10,000 | $5,600 | $67,200 |

**Infrastructure costs (Supabase):**
- Edge Function invocations: included in Supabase Pro plan ($25/month) up to 500K/month
- Database: included in existing plan
- pg_cron: included in Supabase Pro

**Total system cost for 1,000 users: ~$585/month** ($560 WhatsApp + $25 Supabase Pro)

### 7.4 Cost Optimization Strategies

1. **Conversation window reuse:** Schedule all non-critical messages within the same 24h window opened by the morning briefing. A briefing at 7 AM + streak warning at 8 PM = 1 conversation, not 2.
2. **Batch medium alerts:** Consolidate medium alerts into the morning briefing when possible.
3. **Free service conversations:** Encourage users to message first (e.g., "Escribe 'parcela' para ver tu resumen"). User-initiated messages open a free service window.
4. **Trivia as opt-in only:** Trivia results are the most expensive (marketing category). Only send if user explicitly enables them.

---

## 8. Implementation Roadmap

### Phase 1: MVP (2 weeks)

**Goal:** Morning briefing + critical alerts for 10 beta users.

| Task | Effort |
|------|--------|
| Meta Business verification + WhatsApp Business Platform setup | 3-5 business days (Meta approval) |
| Register `morning_briefing` and `critical_alert` templates | 1 day (approval takes 24-48h) |
| Create `whatsapp_users` and `whatsapp_messages` tables + migrations | 0.5 day |
| Build `send-morning-briefing` Edge Function | 1 day |
| Build `send-critical-alert` Edge Function (DB trigger) | 0.5 day |
| Build `whatsapp-webhook` Edge Function (button handling) | 1 day |
| Add WhatsApp opt-in flow in Settings page | 1 day |
| Set up pg_cron for morning briefing schedule | 0.5 day |
| Test with 10 internal users | 2 days |

### Phase 2: Full Templates (2 weeks)

| Task | Effort |
|------|--------|
| Register remaining 5 templates | 1 day |
| Build `send-weekly-summary` Edge Function | 0.5 day |
| Build `send-monthly-report` Edge Function + PDF generation | 2 days |
| Build `send-streak-warning` Edge Function | 0.5 day |
| Build `send-trivia-result` Edge Function | 0.5 day |
| Build `send-medium-alert` Edge Function with batching | 0.5 day |
| Rate limiting implementation | 1 day |
| Free-text query handler (keyword matching) | 2 days |
| Opt-out flow implementation | 0.5 day |

### Phase 3: Intelligence (4 weeks)

| Task | Effort |
|------|--------|
| Personalized briefing timing (learn when user reads messages) | 1 week |
| AI-generated weekly/monthly insights (connect to `useGenerarMemoriaAI`) | 1 week |
| Advanced free-text queries with LLM fallback | 1 week |
| Analytics dashboard: delivery rates, read rates, response rates | 1 week |

---

## Appendix A: WhatsApp Template Approval Guidelines

Meta reviews all templates. To maximize approval speed:

1. **Utility templates** (briefing, alerts, reports) -- straightforward approval. Use clear, factual language. No promotional content.
2. **Marketing templates** (trivia) -- slower approval. Must include opt-out instruction.
3. **Avoid:** ALL CAPS (except for alert severity labels), excessive emojis (1-2 per message max), promotional language in utility templates.
4. **Language:** Submit templates in Spanish (Mexico). Meta supports `es_MX` locale.
5. **Variables:** Keep under 5 per template. Each variable must have a sample value in the submission.

## Appendix B: Roberto's Exact Words (Design Validation)

These quotes from `docs/PERSONA_MEDIO.md` directly validate every design decision:

> "Si SmartGrow me mandara un mensaje a las 6 AM... Eso SI lo leo. Sin abrir ninguna app. Sin jueguitos. Sin plantitas. Solo la informacion que necesito." -- validates Morning Briefing design

> "Que lo importante me llegue por WhatsApp aunque no abra la app." -- validates WhatsApp as primary channel

> "Un PDF que pueda ensenarle a mi agronomo o a la financiera cuando pido credito." -- validates Monthly Report with PDF download

> "Si me muestras ahorro en pesos, te doy chance." -- validates savings-centric Weekly Summary

> "No mandar notificaciones manipuladoras ('tu planta esta triste')." -- validates neutral Streak Warning tone

> "Si hacen eso bien, ni siquiera necesito la app. El WhatsApp bot seria mi forma principal de interactuar con SmartGrow." -- validates entire spec priority
