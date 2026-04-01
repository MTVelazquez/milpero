# Supabase Registry -- SmartGrow

> Generated: 2026-03-30 by Agent 0D
> Covers: 37 migration files, 14 edge functions, 34 frontend hooks

---

## Summary

| Category | Count |
|----------|-------|
| Active tables (in golden migration + later) | 24 |
| Legacy tables (earlier migrations only, not in golden) | 4 |
| Tables referenced in code but **missing from migrations** | 5 |
| Edge functions | 14 (incl. 1 shared module) |
| Database functions | 5 |
| Database triggers | 4 |
| Storage buckets | 1 |
| Custom enum types | 1 |

**Golden migration**: `20260309182212` -- consolidated re-creation of the core schema. All migrations after this date are additive.

---

## 1. Tables -- Full Registry

### 1.1 `profiles`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, REFERENCES auth.users(id) ON DELETE CASCADE |
| nombre | text | |
| apellido | text | |
| telefono | text | |
| empresa | text | |
| rol | text | DEFAULT 'productor' |
| plan | text | NOT NULL DEFAULT 'comunidad' |
| onboarding_completado | boolean | DEFAULT false |
| modo_demo | boolean | DEFAULT false |
| whatsapp_enabled | boolean | DEFAULT false |
| whatsapp_config | jsonb | DEFAULT (see migration) |
| plan_updated_at | timestamptz | |
| created_at | timestamptz | DEFAULT now() |
| updated_at | timestamptz | DEFAULT now() |

**Created by**: `20260309182212` (golden), modified by `20260309035550`, `20260311072355`, `20260329000000`
**RLS**: Enabled
**Policies**: Users can SELECT/INSERT/UPDATE own profile (auth.uid() = id)
**Trigger**: `on_auth_user_created` -- auto-creates profile on user signup via `handle_new_user()`
**Edge functions**: `send-whatsapp-alert` (reads telefono, whatsapp_enabled, whatsapp_config), `weekly-summary` (reads id, nombre, telefono, whatsapp_config), `whatsapp-webhook` (reads id, nombre, telefono, whatsapp_enabled)
**Frontend hooks**: `useProfile` (SELECT, UPDATE), `AuthContext` (SELECT), `Onboarding.tsx` (SELECT, UPDATE), `Auth.tsx` (UPDATE), `Profile.tsx` (SELECT, UPDATE)

---

### 1.2 `parcelas`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| usuario_id | uuid | NOT NULL, REFERENCES profiles(id) |
| nombre | text | NOT NULL |
| cultivo | text | |
| ubicacion | text | |
| estado | text | DEFAULT 'activo' |
| geojson | jsonb | NOT NULL |
| area_hectareas | numeric | |
| centro_lat | numeric | |
| centro_lng | numeric | |
| created_at | timestamptz | DEFAULT now() |
| updated_at | timestamptz | DEFAULT now() |

**Created by**: `20260309182212` (golden)
**RLS**: Enabled
**Policies**: Users can SELECT/INSERT/UPDATE/DELETE own parcelas (auth.uid() = usuario_id). Public can read parcelas via shared vistas (`20260320100000`).
**FK cascades**: All child tables (sensores, alertas, analisis_satelital, tareas, finanzas, historial, pipeline_triggers) ON DELETE CASCADE (`20260311070605`)
**Edge functions**: `fetch-weather-data` (reads usuario_id for ownership check), `generate-pdf-report` (reads usuario_id), `generate-storymap` (reads id, nombre, geojson, usuario_id), `send-whatsapp-alert` (reads nombre, usuario_id), `weekly-summary` (reads id, nombre, cultivo)
**Frontend hooks**: `useParcelas` (SELECT, INSERT, UPDATE, DELETE), `useGenerarMemoriaAI` (SELECT), `useGenerarReporte` (SELECT)

---

### 1.3 `sensores`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| parcela_id | uuid | NOT NULL, REFERENCES parcelas(id) ON DELETE CASCADE |
| nombre | text | NOT NULL |
| tipo | text | DEFAULT 'nodo' |
| estado | text | DEFAULT 'operando' |
| bateria | integer | DEFAULT 100 |
| zona | text | |
| ultimo_dato | jsonb | |
| created_at | timestamptz | DEFAULT now() |

**Created by**: `20260309182212` (golden)
**RLS**: Enabled
**Policies**: Users can SELECT/INSERT own sensores (via parcela ownership subquery)
**Frontend hooks**: `useSensores` (SELECT)

---

### 1.4 `lecturas`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| sensor_id | uuid | NOT NULL, REFERENCES sensores(id) |
| humedad | numeric | |
| temperatura | numeric | |
| ph | numeric | |
| ec | numeric | |
| luz | numeric | |
| timestamp | timestamptz | DEFAULT now() |

**Created by**: `20260309182212` (golden)
**RLS**: Enabled
**Policies**: Users can SELECT own lecturas (via sensor -> parcela ownership)
**Frontend hooks**: None directly (data accessed via sensores)

---

### 1.5 `alertas`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| parcela_id | uuid | REFERENCES parcelas(id) ON DELETE CASCADE |
| sensor_id | uuid | REFERENCES sensores(id) |
| tipo | text | NOT NULL |
| titulo | text | NOT NULL |
| descripcion | text | |
| severidad | text | NOT NULL, DEFAULT 'media' |
| reconocida | boolean | DEFAULT false |
| zona_lat | double precision | Added by `20260316003543` |
| zona_lng | double precision | Added by `20260316003543` |
| zona_radio | double precision | Added by `20260316003543` |
| created_at | timestamptz | DEFAULT now() |

**Created by**: `20260309182212` (golden), modified by `20260316003543`, `20260316021918`
**RLS**: Enabled
**Policies**: Users can SELECT/INSERT/UPDATE own alertas (via parcela ownership). Public can read alerts via shared vistas (`20260320100000`).
**Trigger**: `trg_whatsapp_alert` -- AFTER INSERT, calls `notify_whatsapp_on_alta_alert()` which fires the `send-whatsapp-alert` edge function for high-severity alerts (`20260318211949`)
**Edge functions**: `send-whatsapp-alert` (triggered by INSERT), `weekly-summary` (reads titulo, severidad)
**Frontend hooks**: `useAlertas` (SELECT, UPDATE), `useGenerarMemoriaAI` (SELECT), `useGenerarReporte` (SELECT), `Alerts.tsx` (SELECT), `RemoteSensing.tsx` (INSERT)

---

### 1.6 `analisis_satelital`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| parcela_id | uuid | NOT NULL, REFERENCES parcelas(id) ON DELETE CASCADE |
| fecha_captura | timestamptz | NOT NULL |
| fuente | text | |
| ndvi_promedio | numeric | |
| ndmi_promedio | numeric | (renamed from ndwi_promedio in `20260316021918`) |
| evi_promedio | numeric | |
| savi_promedio | numeric | |
| area_saludable_pct | numeric | |
| area_estres_pct | numeric | |
| imagen_ndvi_url | text | |
| imagen_ndmi_url | text | (renamed from imagen_ndwi_url in `20260316021918`) |
| imagen_evi_url | text | |
| imagen_rgb_url | text | |
| metadata | jsonb | |
| procesado_at | timestamptz | |
| created_at | timestamptz | DEFAULT now() |

**Unique constraint**: `analisis_satelital_parcela_fecha_unique` on (parcela_id, fecha_captura) -- added by `20260314004309`
**Index**: `idx_analisis_parcela_fecha` on (parcela_id, fecha_captura DESC)
**Created by**: `20260309182212` (golden), modified by `20260314004309`, `20260316021918`
**RLS**: Enabled
**Policies**: Users can SELECT own (via parcela ownership). Public can read via shared vistas (`20260320100000`).
**Edge functions**: `generate-storymap` (reads ndvi, ndmi, evi, savi), `weekly-summary` (reads parcela_id, ndvi_promedio, fecha_captura)
**Frontend hooks**: `useAnalisisSatelital` (SELECT), `useGenerarMemoriaAI` (SELECT), `useGenerarReporte` (SELECT), `Reports.tsx` (SELECT), `Alerts.tsx` (SELECT), `AlertDetailDrawer.tsx` (SELECT)

---

### 1.7 `tareas`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| parcela_id | uuid | REFERENCES parcelas(id) ON DELETE CASCADE |
| titulo | text | NOT NULL |
| descripcion | text | |
| estado | text | DEFAULT 'pendiente' |
| prioridad | text | DEFAULT 'media' |
| asignado_a | text | |
| duracion_estimada | text | |
| costo_estimado | numeric | |
| materiales | text[] | |
| completado_at | timestamptz | |
| created_at | timestamptz | DEFAULT now() |

**Created by**: `20260309182212` (golden)
**RLS**: Enabled
**Policies**: Users can manage ALL own tareas (via parcela ownership). Public can read tasks via shared vistas (`20260320100000`).
**Edge functions**: `weekly-summary` (reads titulo)
**Frontend hooks**: `useTareas` (SELECT, INSERT, UPDATE)

---

### 1.8 `finanzas`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| usuario_id | uuid | NOT NULL, REFERENCES profiles(id) |
| parcela_id | uuid | REFERENCES parcelas(id) ON DELETE CASCADE |
| tipo | text | NOT NULL |
| monto | numeric | NOT NULL |
| categoria | text | |
| descripcion | text | |
| fecha | date | DEFAULT CURRENT_DATE |
| created_at | timestamptz | DEFAULT now() |

**Created by**: `20260309182212` (golden)
**RLS**: Enabled
**Policies**: Users can manage ALL own finanzas (auth.uid() = usuario_id)
**Frontend hooks**: None directly (finance page uses `expenses`/`income` tables instead)

---

### 1.9 `historial`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| usuario_id | uuid | NOT NULL |
| parcela_id | uuid | REFERENCES parcelas(id) ON DELETE CASCADE |
| tipo | text | NOT NULL |
| titulo | text | NOT NULL |
| descripcion | text | |
| metadata | jsonb | |
| created_at | timestamptz | DEFAULT now() |

**Created by**: `20260309182212` (golden)
**RLS**: Enabled
**Policies**: Users can SELECT/INSERT own historial (auth.uid() = usuario_id)
**Frontend hooks**: `useHistorial` (SELECT, INSERT)

---

### 1.10 `expenses`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| user_id | uuid | NOT NULL |
| plot_id | text | NOT NULL |
| category | text | NOT NULL |
| amount | numeric | NOT NULL, DEFAULT 0 |
| description | text | |
| date | date | NOT NULL, DEFAULT CURRENT_DATE |
| created_at | timestamptz | DEFAULT now() |

**Created by**: `20260309182212` (golden)
**RLS**: Enabled
**Policies**: Users can manage ALL own expenses (auth.uid() = user_id)
**Frontend hooks**: `Finances.tsx` (SELECT, INSERT, DELETE)

---

### 1.11 `income`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| user_id | uuid | NOT NULL |
| plot_id | text | NOT NULL |
| description | text | NOT NULL |
| amount | numeric | NOT NULL, DEFAULT 0 |
| harvest_date | date | NOT NULL, DEFAULT CURRENT_DATE |
| created_at | timestamptz | DEFAULT now() |

**Created by**: `20260309182212` (golden)
**RLS**: Enabled
**Policies**: Users can manage ALL own income (auth.uid() = user_id)
**Frontend hooks**: `Finances.tsx` (SELECT, INSERT, DELETE)

---

### 1.12 `leads`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| full_name | text | NOT NULL |
| email | text | NOT NULL |
| phone | text | |
| company | text | |
| hectares | numeric | |
| message | text | |
| cultivo | text | Added by `20260310023139` |
| created_at | timestamptz | DEFAULT now() |

**Created by**: `20260309182212` (golden), modified by `20260310023139`
**RLS**: Enabled
**Policies**: Anyone can INSERT leads. Only admins can SELECT leads (via `has_role(auth.uid(), 'admin')`).
**Frontend hooks**: `Contact.tsx` (INSERT)

---

### 1.13 `user_roles`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| user_id | uuid | NOT NULL, REFERENCES auth.users(id) ON DELETE CASCADE |
| role | app_role | NOT NULL |

**Unique**: (user_id, role)
**Created by**: `20260309182212` (golden)
**RLS**: Enabled
**Policies**: Users can SELECT own roles. No public INSERT/UPDATE/DELETE policies (service_role only).
**Used by**: `has_role()` function for admin-gated policies

---

### 1.14 `pipeline_triggers`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| parcela_id | uuid | REFERENCES parcelas(id) ON DELETE CASCADE |
| parcela_nombre | text | |
| status | text | DEFAULT 'triggered' |
| created_at | timestamptz | DEFAULT NOW() |

**Created by**: `20260310013659`
**RLS**: Enabled, no public policies (service_role only)
**Edge functions**: `trigger-pipeline` (SELECT for debounce, INSERT)

---

### 1.15 `integraciones`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| nombre | text | NOT NULL |
| tipo | text | NOT NULL |
| icono | text | |
| descripcion | text | |
| estado | text | NOT NULL, DEFAULT 'disponible', CHECK (estado IN ('disponible', 'beta', 'proximamente')) |
| config_schema | jsonb | DEFAULT '{}' |
| created_at | timestamptz | DEFAULT now() |

**Created by**: `20260318204521_integraciones_modulares`
**Seeded with**: 7 integration types (Sentinel-2, IIVO, GPS Tractores, DeLaval, Drones, Sensores IoT, Estacion Meteorologica)
**Modified by**: `20260318210635` (renamed SoilX to Sensores IoT)
**RLS**: Enabled
**Policies**: Authenticated users can SELECT all (catalog is public to logged-in users)
**Frontend hooks**: `useIntegraciones` (SELECT)

---

### 1.16 `integraciones_usuario`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| usuario_id | uuid | NOT NULL, REFERENCES profiles(id) ON DELETE CASCADE |
| integracion_id | uuid | NOT NULL, REFERENCES integraciones(id) ON DELETE CASCADE |
| parcela_id | uuid | REFERENCES parcelas(id) ON DELETE CASCADE |
| configuracion | jsonb | DEFAULT '{}' |
| estado | text | NOT NULL, DEFAULT 'activa', CHECK (estado IN ('activa', 'pausada', 'error')) |
| ultima_sincronizacion | timestamptz | |
| created_at | timestamptz | DEFAULT now() |

**Created by**: `20260318204521_integraciones_modulares`
**RLS**: Enabled
**Policies**: Users can SELECT/INSERT/UPDATE/DELETE own (auth.uid() = usuario_id)
**Frontend hooks**: `useIntegraciones` (SELECT, INSERT, UPDATE)

---

### 1.17 `datos_integracion`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| integracion_usuario_id | uuid | NOT NULL, REFERENCES integraciones_usuario(id) ON DELETE CASCADE |
| parcela_id | uuid | REFERENCES parcelas(id) ON DELETE CASCADE |
| tipo_dato | text | NOT NULL |
| valor | jsonb | NOT NULL, DEFAULT '{}' |
| timestamp | timestamptz | NOT NULL, DEFAULT now() |
| created_at | timestamptz | DEFAULT now() |

**Indexes**: `idx_datos_integracion_parcela_tipo_ts` (parcela_id, tipo_dato, timestamp DESC), `idx_datos_integracion_integracion_usuario`
**Created by**: `20260318204521_integraciones_modulares`
**RLS**: Enabled
**Policies**: Users can SELECT/INSERT own (via integraciones_usuario ownership). Public can read via shared vistas (`20260320100000`).
**Frontend hooks**: `useDatosIntegracion` (SELECT), `Reports.tsx` (SELECT)

---

### 1.18 `bloques_dashboard`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| usuario_id | uuid | NOT NULL, REFERENCES profiles(id) ON DELETE CASCADE |
| parcela_id | uuid | REFERENCES parcelas(id) ON DELETE CASCADE |
| tipo_bloque | text | NOT NULL |
| configuracion | jsonb | DEFAULT '{}' |
| orden | integer | NOT NULL, DEFAULT 0 |
| visible | boolean | NOT NULL, DEFAULT true |
| vista | text | DEFAULT NULL (added by `20260318220000`) |
| vista_id | uuid | REFERENCES vistas(id) ON DELETE CASCADE (added by `20260319100000`) |
| created_at | timestamptz | DEFAULT now() |

**Indexes**: `idx_bloques_dashboard_usuario_orden`, `idx_bloques_dashboard_usuario_vista`, `idx_bloques_dashboard_vista_id`
**Created by**: `20260318204521_integraciones_modulares`, modified by `20260318220000`, `20260319100000`
**RLS**: Enabled
**Policies**: Users can SELECT/INSERT/UPDATE/DELETE own. Public can read blocks of shared vistas (`20260320100000`).
**Frontend hooks**: `useBloquesDashboard` (SELECT, INSERT, UPDATE, DELETE), `useVistas` (SELECT, INSERT)

---

### 1.19 `notificaciones_enviadas`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| alerta_id | uuid | REFERENCES alertas(id) ON DELETE SET NULL |
| usuario_id | uuid | REFERENCES profiles(id) ON DELETE SET NULL |
| canal | text | NOT NULL, DEFAULT 'whatsapp' |
| destinatario | text | NOT NULL |
| mensaje | text | NOT NULL |
| twilio_sid | text | |
| estado | text | NOT NULL, DEFAULT 'enviado' |
| error | text | |
| created_at | timestamptz | DEFAULT now() |

**Index**: `idx_notificaciones_alerta`
**Created by**: `20260318211949_whatsapp_alert_trigger`
**RLS**: Enabled
**Policies**: Users can SELECT own (auth.uid() = usuario_id)
**Edge functions**: `send-whatsapp-alert` (INSERT -- logs every WhatsApp notification attempt)

---

### 1.20 `automatizaciones`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| usuario_id | uuid | NOT NULL, REFERENCES profiles(id) ON DELETE CASCADE |
| parcela_id | uuid | REFERENCES parcelas(id) ON DELETE CASCADE |
| nombre | text | NOT NULL |
| descripcion | text | |
| tipo | text | NOT NULL, DEFAULT 'alerta_umbral' |
| condicion | jsonb | NOT NULL, DEFAULT '{}' |
| accion | jsonb | NOT NULL, DEFAULT '{}' |
| activa | boolean | NOT NULL, DEFAULT true |
| ultima_ejecucion | timestamptz | |
| created_at | timestamptz | DEFAULT now() |

**Index**: `idx_automatizaciones_usuario`
**Created by**: `20260318230000_automatizaciones`
**RLS**: Enabled
**Policies**: Users can SELECT/INSERT/UPDATE/DELETE own (auth.uid() = usuario_id)
**Frontend hooks**: `useAutomatizaciones` (SELECT, INSERT, UPDATE, DELETE)

---

### 1.21 `vistas`

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| usuario_id | uuid | NOT NULL, REFERENCES auth.users(id) ON DELETE CASCADE |
| titulo | text | NOT NULL, DEFAULT 'Nueva vista' |
| emoji | text | DEFAULT (emoji) |
| tipo | text | NOT NULL, DEFAULT 'dashboard' |
| slug | text | NOT NULL |
| share_token | text | DEFAULT encode(gen_random_bytes(16), 'hex') |
| is_shared | boolean | DEFAULT false |
| orden | integer | DEFAULT 0 |
| created_at | timestamptz | DEFAULT now() |

**Unique indexes**: `idx_vistas_usuario_slug` (usuario_id, slug), `idx_vistas_share_token`
**Index**: `idx_vistas_usuario_orden`
**Trigger**: `trg_vistas_slug` -- auto-generates slug from titulo on INSERT/UPDATE
**Created by**: `20260319100000_vistas_dashboard`
**RLS**: Enabled
**Policies**: Users can manage ALL own vistas. Shared vistas are publicly readable (is_shared = true).
**Frontend hooks**: `useVistas` (SELECT, INSERT, UPDATE, DELETE), `useGenerarMemoriaAI` (SELECT, INSERT), `useGenerarReporte` (SELECT, INSERT)

---

### 1.22 `progresion_usuario` (Gamification)

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| usuario_id | uuid | NOT NULL, REFERENCES profiles(id) ON DELETE CASCADE, UNIQUE |
| xp_total | integer | NOT NULL, DEFAULT 0 |
| nivel | integer | NOT NULL, DEFAULT 1 |
| nivel_nombre | text | NOT NULL, DEFAULT 'Novato' |
| racha_dias | integer | NOT NULL, DEFAULT 0 |
| racha_max | integer | NOT NULL, DEFAULT 0 |
| ultima_actividad | timestamptz | DEFAULT now() |
| ultimo_login | date | DEFAULT CURRENT_DATE |
| created_at | timestamptz | DEFAULT now() |

**Created by**: `20260401000000_gamificacion`
**RLS**: Enabled
**Policies**: Users can SELECT/INSERT/UPDATE own
**Frontend hooks**: `useProgresion` (SELECT, INSERT/UPSERT, UPDATE)

---

### 1.23 `logros_definicion` (Gamification)

| Column | Type | Constraints |
|--------|------|-------------|
| id | text | PK |
| categoria | text | NOT NULL |
| nombre | text | NOT NULL |
| descripcion | text | NOT NULL |
| icono | text | NOT NULL, DEFAULT (emoji) |
| xp_recompensa | integer | NOT NULL, DEFAULT 0 |
| condicion | jsonb | NOT NULL, DEFAULT '{}' |
| plan_requerido | text | DEFAULT NULL |
| orden | integer | NOT NULL, DEFAULT 0 |
| created_at | timestamptz | DEFAULT now() |

**Seeded with**: 25 achievements across 7 categories (onboarding, monitoreo, precision, maestria, social, exploracion, especial) -- `20260401000001`
**Created by**: `20260401000000_gamificacion`
**RLS**: Enabled
**Policies**: Anyone can SELECT (public catalog)
**Frontend hooks**: `useLogros` (SELECT)

---

### 1.24 `logros_usuario` (Gamification)

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| usuario_id | uuid | NOT NULL, REFERENCES profiles(id) ON DELETE CASCADE |
| logro_id | text | NOT NULL, REFERENCES logros_definicion(id) ON DELETE CASCADE |
| desbloqueado_at | timestamptz | DEFAULT now() |

**Unique**: (usuario_id, logro_id)
**Created by**: `20260401000000_gamificacion`
**RLS**: Enabled
**Policies**: Users can SELECT/INSERT own
**Frontend hooks**: `useLogros` (SELECT, INSERT)

---

### 1.25 `misiones_definicion` (Gamification)

| Column | Type | Constraints |
|--------|------|-------------|
| id | text | PK |
| tipo | text | NOT NULL, DEFAULT 'diaria' |
| nombre | text | NOT NULL |
| descripcion | text | NOT NULL, DEFAULT '' |
| icono | text | NOT NULL, DEFAULT (emoji) |
| xp_recompensa | integer | NOT NULL, DEFAULT 0 |
| condicion | jsonb | NOT NULL, DEFAULT '{}' |
| orden | integer | NOT NULL, DEFAULT 0 |
| created_at | timestamptz | DEFAULT now() |

**Seeded with**: 15 missions (5 daily, 5 weekly, 5 seasonal) -- `20260401000001`
**Created by**: `20260401000000_gamificacion`
**RLS**: Enabled
**Policies**: Anyone can SELECT (public catalog)
**Frontend hooks**: `useMisiones` (SELECT)

---

### 1.26 `misiones_usuario` (Gamification)

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| usuario_id | uuid | NOT NULL, REFERENCES profiles(id) ON DELETE CASCADE |
| mision_id | text | NOT NULL, REFERENCES misiones_definicion(id) ON DELETE CASCADE |
| estado | text | NOT NULL, DEFAULT 'activa' |
| progreso | integer | NOT NULL, DEFAULT 0 |
| meta | integer | NOT NULL, DEFAULT 1 |
| fecha_asignada | date | DEFAULT CURRENT_DATE |
| fecha_expiracion | date | |
| created_at | timestamptz | DEFAULT now() |

**Created by**: `20260401000000_gamificacion`
**RLS**: Enabled
**Policies**: Users can SELECT/INSERT/UPDATE own
**Frontend hooks**: `useMisiones` (SELECT, INSERT, UPDATE)
**Edge functions**: `assign-daily-missions` (generates mission assignments -- mock/prototype)

---

### 1.27 `eventos_narrativos` (Gamification)

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| usuario_id | uuid | NOT NULL, REFERENCES profiles(id) ON DELETE CASCADE |
| parcela_id | uuid | REFERENCES parcelas(id) ON DELETE SET NULL |
| tipo | text | NOT NULL, DEFAULT 'info' |
| titulo | text | NOT NULL |
| narrativa | text | NOT NULL, DEFAULT '' |
| severidad | text | NOT NULL, DEFAULT 'info' |
| leido | boolean | NOT NULL, DEFAULT false |
| created_at | timestamptz | DEFAULT now() |

**Indexes**: `idx_eventos_narrativos_usuario`, `idx_eventos_narrativos_created`
**Created by**: `20260401000000_gamificacion`
**RLS**: Enabled
**Policies**: Users can SELECT/INSERT/UPDATE own
**Frontend hooks**: `useEventosNarrativos` (SELECT, INSERT, UPDATE)

---

### 1.28 `tabla_clasificacion` (Gamification)

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, DEFAULT gen_random_uuid() |
| usuario_id | uuid | NOT NULL, REFERENCES profiles(id) ON DELETE CASCADE |
| nombre_display | text | NOT NULL, DEFAULT '' |
| xp_total | integer | NOT NULL, DEFAULT 0 |
| nivel | integer | NOT NULL, DEFAULT 1 |
| periodo | text | NOT NULL, DEFAULT 'semanal' |
| updated_at | timestamptz | DEFAULT now() |

**Index**: `idx_tabla_clasificacion_periodo` (periodo, xp_total DESC)
**Created by**: `20260401000000_gamificacion`
**RLS**: Enabled
**Policies**: Anyone can SELECT (public leaderboard). Users can INSERT/UPDATE own.
**Frontend hooks**: `useTablaClasificacion` (SELECT)
**Edge functions**: `update-leaderboard` (returns mock leaderboard data)

---

## 2. Legacy Tables (from early migrations, NOT in golden migration)

These tables were created in early migrations but were NOT included in the golden consolidated migration (`20260309182212`). They may or may not still exist in the live database. Edge functions still reference some of them.

| Table | Created In | Still Used By |
|-------|-----------|---------------|
| `weather_history` | `20251125224806` | `fetch-weather-data` edge function (INSERT) |
| `plot_cache` | `20251125224806` | `fetch-weather-data` edge function (UPSERT) |
| `reports` | `20251125224806` | `generate-pdf-report` edge function (INSERT) |
| `notification_preferences` | `20251125224806` | None (superseded by whatsapp_config on profiles) |

**Risk**: If the golden migration was applied to a fresh database, these tables would not exist, and the `fetch-weather-data` and `generate-pdf-report` edge functions would fail.

---

## 3. MISSING TABLES -- Referenced in Code but NOT in Any Migration

| Table | Referenced By | Operations | Status |
|-------|--------------|------------|--------|
| `economia_usuario` | `src/hooks/useEconomia.ts` | SELECT, UPSERT, UPDATE | **NO MIGRATION** |
| `tienda_items` | `src/hooks/useTienda.ts` | SELECT | **NO MIGRATION** |
| `compras_usuario` | `src/hooks/useTienda.ts` | SELECT, INSERT | **NO MIGRATION** |
| `minijuego_resultado` | `src/hooks/useMinijuegos.ts` | INSERT | **NO MIGRATION** |
| `diagnosticos` | `src/hooks/useCampoAI.ts` | SELECT, INSERT | **NO MIGRATION** |
| `arcgis_storymaps` | `supabase/functions/generate-storymap/index.ts` | INSERT, UPDATE | **NO MIGRATION** |
| `reporte_secciones` | `src/hooks/useReporteNarrativo.ts`, `src/hooks/useGenerarMemoriaAI.ts`, `src/hooks/useGenerarReporte.ts`, `scripts/seed-caetec.ts` | SELECT, INSERT, UPDATE, DELETE | **NO MIGRATION** |

**Impact**: These 7 tables will cause runtime errors whenever the frontend hooks or edge functions that reference them are invoked. Migrations must be created for all of them.

---

## 4. Edge Functions

### 4.1 `_shared/security.ts`

**Type**: Shared module (not an endpoint)
**Purpose**: CORS allowlist, in-memory rate limiter, input validation (XSS/SQLi pattern detection), structured request logging, response helpers
**Imported by**: `fetch-weather-data`, `generate-pdf-report`, `generate-storymap`, `trigger-pipeline`, `send-whatsapp-alert`

---

### 4.2 `fetch-weather-data`

**Endpoint**: POST `/functions/v1/fetch-weather-data`
**Auth**: JWT (authenticated user)
**Rate limit**: 30 req/min per user
**What it does**: Fetches 7-day weather forecast from Open-Meteo API for given coordinates. Saves current-hour snapshot to `weather_history`. Updates `plot_cache` with 1-hour TTL.
**Tables touched**: `parcelas` (READ -- ownership check), `weather_history` (INSERT), `plot_cache` (UPSERT)

---

### 4.3 `generate-pdf-report`

**Endpoint**: POST `/functions/v1/generate-pdf-report`
**Auth**: JWT (authenticated user)
**Rate limit**: 10 req/min per user
**What it does**: Creates a report metadata record from submitted crop data. Does NOT actually generate a PDF file -- stores metadata only.
**Tables touched**: `parcelas` (READ -- ownership check), `reports` (INSERT)

---

### 4.4 `generate-storymap`

**Endpoint**: POST `/functions/v1/generate-storymap`
**Auth**: JWT (authenticated user)
**Rate limit**: 5 req/5min per user
**What it does**: Creates an ArcGIS StoryMap record and dispatches a GitHub Actions workflow (`smartgrow-pipeline` repo) to generate it asynchronously.
**Tables touched**: `parcelas` (READ), `analisis_satelital` (READ), `arcgis_storymaps` (INSERT, UPDATE) -- **table is missing from migrations**

---

### 4.5 `trigger-pipeline`

**Endpoint**: POST `/functions/v1/trigger-pipeline`
**Auth**: JWT or webhook secret
**Rate limit**: 5 req/5min per user
**What it does**: Dispatches a GitHub Actions workflow for satellite analysis pipeline. Implements 60-second debounce via `pipeline_triggers` table.
**Tables touched**: `pipeline_triggers` (SELECT, INSERT)

---

### 4.6 `send-whatsapp-alert`

**Endpoint**: POST `/functions/v1/send-whatsapp-alert`
**Auth**: Webhook secret
**Rate limit**: 20 req/min global
**What it does**: Sends WhatsApp alerts via Twilio for high-severity (alta/critica) alerts. Checks user's whatsapp_enabled and whatsapp_config preferences. Logs all attempts.
**Triggered by**: `trg_whatsapp_alert` database trigger on `alertas` INSERT
**Tables touched**: `parcelas` (READ), `profiles` (READ), `notificaciones_enviadas` (INSERT)

---

### 4.7 `weekly-summary`

**Endpoint**: POST `/functions/v1/weekly-summary`
**Auth**: None explicit (service_role internally)
**What it does**: Iterates all users with WhatsApp enabled, builds a weekly summary (NDVI status, active alerts, pending tasks), sends via Twilio.
**Tables touched**: `profiles` (READ), `parcelas` (READ), `analisis_satelital` (READ), `alertas` (READ), `tareas` (READ)

---

### 4.8 `campo-ai-chat`

**Endpoint**: POST `/functions/v1/campo-ai-chat`
**Auth**: None (mock/prototype)
**What it does**: Returns mock AI chat responses based on keyword matching. Supports chat mode and photo diagnosis mode.
**Tables touched**: None (stateless mock)
**Note**: Prototype -- TODO: replace with real Anthropic API calls

---

### 4.9 `generate-narrativa`

**Endpoint**: POST `/functions/v1/generate-narrativa`
**Auth**: None (mock/prototype)
**What it does**: Generates contextual narrative text for reports based on NDVI, NDMI, alerts, and zone trends. Returns structured narrative sections (portada, diagnostico, alertas, recomendaciones, pronostico).
**Tables touched**: None (stateless mock, receives data in request body)
**Note**: Prototype -- TODO: replace with real Anthropic API calls

---

### 4.10 `whatsapp-webhook`

**Endpoint**: POST `/functions/v1/whatsapp-webhook`
**Auth**: None (Twilio webhook)
**What it does**: Receives incoming WhatsApp messages from Twilio. Matches phone number to user profile. Returns mock AI response via Twilio reply.
**Tables touched**: `profiles` (READ -- phone number lookup)
**Note**: Prototype -- TODO: replace with real AI responses

---

### 4.11 `assign-daily-missions`

**Endpoint**: POST `/functions/v1/assign-daily-missions`
**Auth**: None (mock/prototype)
**What it does**: Picks 3 random daily missions and 2 random weekly missions for a user. Returns mission assignment objects (not persisted to DB in mock mode).
**Tables touched**: None (stateless mock -- in production would INSERT into `misiones_usuario`)
**Note**: Prototype -- should be called by a cron job in production

---

### 4.12 `check-achievements`

**Endpoint**: POST `/functions/v1/check-achievements`
**Auth**: None (mock/prototype)
**What it does**: Checks which achievements a user can unlock based on submitted stats. Returns list of newly unlockable achievement IDs.
**Tables touched**: None (stateless mock -- in production would query `logros_definicion` and INSERT into `logros_usuario`)
**Note**: Prototype

---

### 4.13 `update-leaderboard`

**Endpoint**: POST `/functions/v1/update-leaderboard`
**Auth**: None (mock/prototype)
**What it does**: Returns mock leaderboard data for semanal/mensual/all_time periods.
**Tables touched**: None (stateless mock -- in production would query `progresion_usuario` and UPSERT into `tabla_clasificacion`)
**Note**: Prototype

---

### 4.14 `generate-briefing`

**Endpoint**: POST `/functions/v1/generate-briefing`
**Auth**: None (mock/prototype)
**What it does**: Generates a morning narrative briefing with personalized greeting, field summary, highlighted data, mission preview, and weather note.
**Tables touched**: None (stateless mock)
**Note**: Prototype -- TODO: replace with real AI

---

## 5. Database Functions

| Function | Language | Security | Purpose |
|----------|----------|----------|---------|
| `has_role(_user_id uuid, _role app_role)` | SQL | DEFINER | Checks if user has a specific role. Used in RLS policies for leads table. |
| `handle_new_user()` | PL/pgSQL | DEFINER | Trigger function: auto-creates a `profiles` row when a new auth.users row is inserted. |
| `generate_vista_slug()` | PL/pgSQL | - | Trigger function: auto-generates URL-safe slug from vista titulo, ensures uniqueness per user. |
| `notify_whatsapp_on_alta_alert()` | PL/pgSQL | DEFINER | Trigger function: fires HTTP POST to `send-whatsapp-alert` edge function via pg_net when high-severity alert is inserted. |
| `cleanup_expired_cache()` | PL/pgSQL | DEFINER | Deletes expired rows from `plot_cache`. Intended for pg_cron scheduling. (Legacy) |

---

## 6. Triggers

| Trigger | On Table | Event | Function |
|---------|----------|-------|----------|
| `on_auth_user_created` | `auth.users` | AFTER INSERT | `handle_new_user()` |
| `trg_vistas_slug` | `vistas` | BEFORE INSERT OR UPDATE OF titulo | `generate_vista_slug()` |
| `trg_whatsapp_alert` | `alertas` | AFTER INSERT | `notify_whatsapp_on_alta_alert()` |

---

## 7. Enum Types

| Type | Values |
|------|--------|
| `app_role` | 'admin', 'moderator', 'user', 'operador', 'consultor' |

Note: 'operador' and 'consultor' were added in an early migration (`20251125224806`) but may not have been re-added in the golden migration (ALTER TYPE ADD VALUE is idempotent with IF NOT EXISTS).

---

## 8. Storage Buckets

| Bucket | Public | Purpose |
|--------|--------|---------|
| `analisis-satelital` | false | Stores satellite imagery (NDVI, NDMI, EVI, RGB maps) |

**Storage policies**: Only parcela owners can read their satellite images (path convention: `{parcela_id}/{filename}`). Storage INSERT restricted to `analisis-satelital` bucket for authenticated users. Overly permissive policies were cleaned up in `20260309191243`.

---

## 9. Migration Timeline

| Date | File | Summary |
|------|------|---------|
| 2025-11-09 | `20251109221340` | CREATE `leads` table |
| 2025-11-09 | `20251109222435` | Add unique indexes, duplicate check function for leads |
| 2025-11-09 | `20251109222938` | CREATE `user_roles`, `has_role()`, admin-only leads policy |
| 2025-11-09 | `20251109223422` | Add length/value constraints to leads |
| 2025-11-25 | `20251125060737` | CREATE `expenses`, `income` with RLS |
| 2025-11-25 | `20251125060748` | Fix search_path on trigger functions |
| 2025-11-25 | `20251125061647` | CREATE `reports`, `weather_history`, `notification_preferences`, `plot_cache` |
| 2025-11-25 | `20251125224806` | CREATE `profiles` (v1), add operador/consultor roles, handle_new_user trigger |
| 2025-11-27 | `20251127204558` | DROP profiles, handle_new_user |
| 2025-12-08 | `20251208222151` | Fix leads policies to use has_role() |
| 2025-12-08 | `20251208223842` | Drop overly permissive user_roles policy |
| 2026-03-08 | `20260308182451` | Re-CREATE leads, expenses, income (fresh start) |
| 2026-03-08 | `20260308220718` | Re-CREATE user_roles, app_role enum, has_role() |
| 2026-03-08 | `20260308231624` | CREATE profiles (v2), parcelas, sensores, lecturas, alertas, tareas, finanzas + full RLS |
| 2026-03-08 | `20260308231640` | (Duplicate?) Same as above |
| 2026-03-09 | `20260309023121` | Fix search_path on handle_new_user |
| 2026-03-09 | `20260309035550` | CREATE `historial` |
| 2026-03-09 | `20260309082317` | CREATE `analisis_satelital`, add plan to profiles, alertas INSERT policy |
| **2026-03-09** | **`20260309182212`** | **GOLDEN: consolidated re-creation of ALL core tables** |
| 2026-03-09 | `20260309191243` | Clean up overly permissive policies, scope storage policies |
| 2026-03-10 | `20260310013659` | CREATE `pipeline_triggers` |
| 2026-03-10 | `20260310023139` | Add `cultivo` column to leads |
| 2026-03-11 | `20260311070605` | Add ON DELETE CASCADE to all child table FKs |
| 2026-03-11 | `20260311072355` | Add `plan_updated_at` to profiles |
| 2026-03-14 | `20260314004309` | Deduplicate analisis_satelital, add unique constraint |
| 2026-03-16 | `20260316003543` | Add geo columns (zona_lat, zona_lng, zona_radio) to alertas |
| 2026-03-16 | `20260316021918` | Rename NDWI to NDMI columns in analisis_satelital |
| 2026-03-18 | `20260318204521` | CREATE `integraciones`, `integraciones_usuario`, `datos_integracion`, `bloques_dashboard` + seed catalog |
| 2026-03-18 | `20260318210635` | Rename SoilX integration to Sensores IoT |
| 2026-03-18 | `20260318211949` | CREATE `notificaciones_enviadas`, WhatsApp alert trigger + pg_net |
| 2026-03-18 | `20260318220000` | Add `vista` column to bloques_dashboard |
| 2026-03-18 | `20260318230000` | CREATE `automatizaciones` |
| 2026-03-19 | `20260319100000` | CREATE `vistas`, add `vista_id` to bloques_dashboard, slug generation |
| 2026-03-20 | `20260320100000` | Public-view RLS policies for shared vistas |
| 2026-03-29 | `20260329000000` | Add whatsapp_enabled, whatsapp_config to profiles |
| 2026-04-01 | `20260401000000` | CREATE gamification tables (7 tables) |
| 2026-04-01 | `20260401000001` | Seed 25 achievements + 15 missions |

---

## 10. Table-to-Hook Cross-Reference

| Table | Frontend Hook(s) |
|-------|-----------------|
| profiles | `useProfile`, `AuthContext`, Onboarding.tsx, Auth.tsx, Profile.tsx |
| parcelas | `useParcelas`, `useGenerarMemoriaAI`, `useGenerarReporte` |
| sensores | `useSensores` |
| lecturas | (none directly) |
| alertas | `useAlertas`, `useGenerarMemoriaAI`, `useGenerarReporte`, Alerts.tsx, RemoteSensing.tsx |
| analisis_satelital | `useAnalisisSatelital`, `useGenerarMemoriaAI`, `useGenerarReporte`, Reports.tsx, Alerts.tsx |
| tareas | `useTareas` |
| finanzas | (none -- Finances.tsx uses expenses/income instead) |
| historial | `useHistorial` |
| expenses | Finances.tsx |
| income | Finances.tsx |
| leads | Contact.tsx |
| user_roles | (none directly -- used via has_role() in RLS) |
| pipeline_triggers | (none -- edge function only) |
| integraciones | `useIntegraciones` |
| integraciones_usuario | `useIntegraciones` |
| datos_integracion | `useDatosIntegracion`, Reports.tsx |
| bloques_dashboard | `useBloquesDashboard`, `useVistas` |
| notificaciones_enviadas | (none) |
| automatizaciones | `useAutomatizaciones` |
| vistas | `useVistas`, `useGenerarMemoriaAI`, `useGenerarReporte` |
| progresion_usuario | `useProgresion` |
| logros_definicion | `useLogros` |
| logros_usuario | `useLogros` |
| misiones_definicion | `useMisiones` |
| misiones_usuario | `useMisiones` |
| eventos_narrativos | `useEventosNarrativos` |
| tabla_clasificacion | `useTablaClasificacion` |
| **economia_usuario** | `useEconomia` -- **MISSING TABLE** |
| **tienda_items** | `useTienda` -- **MISSING TABLE** |
| **compras_usuario** | `useTienda` -- **MISSING TABLE** |
| **minijuego_resultado** | `useMinijuegos` -- **MISSING TABLE** |
| **diagnosticos** | `useCampoAI` -- **MISSING TABLE** |
| **arcgis_storymaps** | `generate-storymap` edge fn -- **MISSING TABLE** |
| **reporte_secciones** | `useReporteNarrativo`, `useGenerarMemoriaAI`, `useGenerarReporte` -- **MISSING TABLE** |
