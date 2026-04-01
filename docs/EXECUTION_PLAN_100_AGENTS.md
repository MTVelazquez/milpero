# SmartGrow — Plan de Ejecución: 100 Agentes / 10 Oleadas

> Prompt listo para copiar y pegar en una nueva ventana de Claude Code.
> Incluye contexto completo, tablas de oleadas, y reglas de ejecución.
> Compilado: 2026-03-30

---

## PROMPT DE EJECUCIÓN

```
Eres el Scrum Master y Arquitecto Jefe del proyecto SmartGrow. Vas a ejecutar un plan de 100 agentes en 10 oleadas para transformar esta web app de agricultura gamificada.

## CONTEXTO DEL PROYECTO

SmartGrow es una app React+Vite+Supabase+TailwindCSS de agricultura de precisión gamificada al estilo Duolingo. Está en la carpeta actual (git-importer). Ya tiene:
- 35 páginas (demasiadas, deben ser ~12)
- 34 hooks custom (33 funcionales, 1 huérfano: useGenerarMemoriaAI)
- 18 componentes de gamificación
- 5 mini-juegos funcionales (Riego, Plaga, Diagnóstico, Fertilización + MiniGameModal)
- 7 tablas de gamificación en Supabase + 16 edge functions
- Sistema de dark/light theme (lib/theme.ts con DARK y LIGHT constants)
- 31 iconos 3D Microsoft Fluent en src/assets/icons/
- PlantaGuardiana (mascota virtual con 7 emociones)
- Sistema de XP (5 niveles: Novato→Maestro), Hearts, Coins, Streaks
- 25 logros definidos, 15 misiones, ruleta diaria

## PROBLEMAS A RESOLVER

1. **Identidad fragmentada**: 3 apps compitiendo (herramienta agrícola + juego + mascota virtual). Necesita UNA narrativa: "Guardián del Campo"
2. **16+ páginas sin dark theme**: Plots, PlotDetail, RemoteSensing, CampoAI, Tasks, Reports, Finances, Settings, Profile, Onboarding, Auth, NotFound, Privacy, Contact, addons
3. **Código muerto**: useGenerarMemoriaAI (269 LOC, 0 usos), CampoCompanion.tsx, HealthPlant.tsx, DashboardLegacy
4. **10 inconsistencias de diseño**: avatars (8px-80px), iconos (20px-48px), sombras (3-5px), progress bars (8-16px), font weights mezclados
5. **35 páginas cuando Duolingo tiene ~8**: Feature overload
6. **Sin onboarding de 7 días**: El metric #1 de retención (7 días = 3.4x retención a 30 días)
7. **4 tablas DB no committeadas**: economia_usuario, tienda_items, compras_usuario, minijuego_resultado
8. **Bug**: useCampoAI importa useAlertas que no existe como hook standalone

## DOCUMENTOS DE REFERENCIA

Lee estos archivos ANTES de empezar:
- `docs/MASTER_PLAN.md` — El blueprint completo (731 líneas): diagnóstico, narrativa, retention stack, feature triage (KEEP/FIX/KILL/BUILD), 7-day hook, mini-game strategy, design tokens spec, implementation order
- `docs/GAMIFICATION_ARCHITECTURE_REPORT.md` — Octalysis framework, flow state, variable rewards, 12 commandments
- `docs/AUDIT_KEEP_VS_REBUILD.md` — Cada archivo clasificado: COPY (39), ADAPT (49), REBUILD (150+)
- `docs/V2_STRUCTURE.md` — Estructura ideal de 12 páginas con migration map
- `docs/AUDIT_DEPENDENCIES.md` — 78 deps se conservan, 3 se eliminan (react-is, ffmpeg-static, fluent-ffmpeg)

## ARCHIVOS CLAVE DEL PROYECTO

- `src/lib/theme.ts` — DARK y LIGHT color constants + getTheme()
- `src/lib/store.ts` — Zustand con theme: 'dark'|'light' + toggleTheme()
- `src/lib/xpConfig.ts` — Niveles, XP amounts, coin amounts, ruleta premios
- `src/lib/narrativeEngine.ts` — Templates narrativos en español
- `src/lib/plantaEmotionEngine.ts` — 7 emociones basadas en contexto
- `src/types/gamificacion.ts` — Tipos completos del sistema
- `src/contexts/AuthContext.tsx` — Auth con Supabase
- `src/contexts/GamificacionContext.tsx` — XP, coins, level-ups
- `src/assets/icons/index.ts` — 31 iconos 3D exportados

## DESIGN TOKENS (del Master Plan sección 7)

Colores brand: #58CC02 (green), #1CB0F6 (blue), #A855F7 (purple), #FF9600 (orange), #FF4B4B (red), #FFC800 (gold), #FF86D0 (pink)
Dark theme: bg #131F24, card #1B2B36, border #233845, text #FFFFFF, textSecondary #8BA4B2, textMuted #4A5C64
Light theme: bg #F0F3F5, card #FFFFFF, border #E2E8F0, text #1A202C, textSecondary #64748B, textMuted #94A3B8
Tipografía: 5 tamaños (display 28px, heading 20px, body 16px, caption 14px, label 12px)
Spacing: xs 4px, sm 8px, md 12px, lg 16px, xl 24px, 2xl 32px
Card padding: siempre 16px. Border radius: siempre 16px. Progress bars: siempre 8px.
Buttons: primary 52px, secondary 44px, pill 36px. Min touch target: 44px.
Shadows: buttons 5px, badges 3px.
3 duraciones de animación: fast 200ms, normal 500ms, celebration 1000ms.

## CÓMO USAR getTheme()

```tsx
import { useAppStore } from '@/lib/store';
import { getTheme } from '@/lib/theme';

export default function MiPagina() {
  const t = getTheme(useAppStore((s) => s.theme));
  return (
    <div style={{ background: t.card, border: `1px solid ${t.border}` }}>
      <h1 style={{ color: t.text }}>Título</h1>
      <p style={{ color: t.textSecondary }}>Subtítulo</p>
    </div>
  );
}
```

## REGLAS DE EJECUCIÓN

1. SIEMPRE lee el Master Plan antes de cualquier cambio
2. Cada oleada espera a que la anterior termine para evitar conflictos
3. Dentro de cada oleada, lanza TODOS los agentes en paralelo
4. Los agentes de investigación escriben a docs/, los de código modifican src/
5. Después de cada oleada de código, corre QA (tsc --noEmit + npm run build)
6. Si un agente de QA reporta errores, lanza fix agents antes de la siguiente oleada
7. Los agentes de personas UX (E8-E10, N6-N8) se reusan como reviewers en oleadas 4, 5
8. NUNCA hagas git push sin que el build pase
9. Commit después de cada oleada completada con mensaje descriptivo
10. El tema por default es dark (#131F24). Todas las páginas DEBEN usar getTheme()

## EMPIEZA

Arranca con la Oleada 0: lanza los 5 agentes de registro en paralelo. Cuando terminen, continúa con 0.5 y así sucesivamente hasta completar las 10 oleadas.
```

---

## TABLAS COMPLETAS DE LAS 10 OLEADAS

---

### Oleada 0 — Registro (5 agentes en paralelo)

| # | Nombre | Misión | Output |
|---|--------|--------|--------|
| 0A | Registry Pages | Parsear App.tsx, documentar las 35 rutas, qué se queda y qué se mata | `docs/REGISTRY_PAGES.md` |
| 0B | Registry Hooks | Leer los 34 hooks, documentar qué retorna cada uno, qué tabla usa, quién lo consume | `docs/REGISTRY_HOOKS.md` |
| 0C | Registry Components | Leer todos los componentes, documentar props, quién los importa, si usan theme | `docs/REGISTRY_COMPONENTS.md` |
| 0D | Registry Supabase | Leer migrations + edge functions, documentar tablas y columnas | `docs/REGISTRY_SUPABASE.md` |
| 0E | Registry Styles | Leer CSS, tailwind.config, iconos 3D, documentar todo | `docs/REGISTRY_STYLES.md` |

---

### Oleada 0.5 — Expertos + Personas + Contenido (28 agentes en paralelo)

**Expertos Videojuegos (12):**

| # | Nombre | Qué analiza | Output |
|---|--------|-------------|--------|
| E1 | Experto Duolingo | Streaks, hearts, leagues, path, notifications, retención | `docs/EXPERT_DUOLINGO.md` |
| E2 | Experto Clash Royale | Chest timers, elixir, clan wars, trophy system | `docs/EXPERT_CLASH.md` |
| E3 | Experto Candy Crush | Near-miss, cascades, level maps, boosters | `docs/EXPERT_CANDYCRUSH.md` |
| E4 | Experto Wordle | Daily challenge, shareable grid, FOMO, streaks | `docs/EXPERT_WORDLE.md` |
| E5 | Experto Forest | Metaphor-behavior, dead tree, nature theme | `docs/EXPERT_FOREST.md` |
| E6 | Experto Stardew Valley | Seasons, community, crop timers, cozy UX | `docs/EXPERT_COZYGAMES.md` |
| N3 | Experto Habitica | Party damage, task HP, social accountability | `docs/EXPERT_HABITICA.md` |
| N4 | Experto Pokemon GO | Geolocation, community days, buddy system | `docs/EXPERT_POKEMONGO.md` |
| N5 | Experto Farmville | Crop timers, neighbor help, harvest cycles | `docs/EXPERT_FARMVILLE.md` |
| X9 | Experto Waze | Road candy, community reporting, driving gamification | `docs/EXPERT_WAZE.md` |
| X10 | Experto Headspace | Gentle streaks, calm UX, no-pressure progression | `docs/EXPERT_HEADSPACE.md` |
| X11 | Experto Clash of Clans | Base building, long timers, clan management | `docs/EXPERT_COC.md` |

**Agricultura + Mercado (3):**

| # | Nombre | Misión | Output |
|---|--------|--------|--------|
| E7 | Sharon Thomas (Ag Precision) | Validar que cada feature tenga sentido agronómico real | `docs/EXPERT_AGPRECISION.md` |
| N1 | Espía Competencia | Investigar FieldView, Plantix, Cropio, FarmLogs | `docs/EXPERT_COMPETENCIA.md` |
| N2 | Analista App Store | Leer reviews de apps agrícolas, quejas y oportunidades | `docs/EXPERT_APPSTORE.md` |

**Personas UX (6):**

| # | Nombre | Perfil | Output |
|---|--------|--------|--------|
| E8 | Persona Joven (22) | Estudiante agronomía, TikTok, Clash Royale, 5 hectáreas | `docs/PERSONA_JOVEN.md` |
| E9 | Persona Medio (35) | Productor citrus Montemorelos, escéptico, WhatsApp | `docs/PERSONA_MEDIO.md` |
| E10 | Persona Mayor (50) | Ranchero tradicional, dedos grandes, baja literacidad digital | `docs/PERSONA_MAYOR.md` |
| N6 | Persona Agrónomo (28) | Consultor técnico, quiere NDVI real, no gamificación | `docs/PERSONA_AGRONOMO.md` |
| N7 | Persona Hijo (18) | Maneja tech de la familia, sin contexto agrícola | `docs/PERSONA_HIJO.md` |
| N8 | Persona Inversionista | Evalúa pitch en 3 min, quiere ver value prop | `docs/PERSONA_INVERSIONISTA.md` |

**Contenido (3):**

| # | Nombre | Misión | Output |
|---|--------|--------|--------|
| N13 | Copywriter Español MX | Revisar TODO el texto, mexicanizar (parcela no predio) | `docs/CONTENT_COPY.md` |
| N14 | Banco Preguntas Trivia | Crear 200+ preguntas agrícolas por tema y dificultad | `docs/CONTENT_TRIVIA.md` |
| N15 | Narrative Writer | Escribir textos onboarding 7 días, notificaciones, PlantaGuardiana | `docs/CONTENT_NARRATIVA.md` |

**Tutoriales (3):**

| # | Nombre | Misión | Output |
|---|--------|--------|--------|
| T1 | Tooltip Designer | Diseñar sistema de coach marks con flechas animadas | `docs/TUTORIAL_TOOLTIPS.md` |
| T2 | Tutorial UX | Diseñar flujo paso-a-paso post-registro | `docs/TUTORIAL_GUIDED.md` |
| T4 | Tooltip Writer | Escribir todos los textos de tooltips por pantalla | `docs/TUTORIAL_COPY.md` |

**Business + Strategy (4):**

| # | Nombre | Misión | Output |
|---|--------|--------|--------|
| X1 | Revenue Strategist | Diseñar modelo freemium, pricing MX, conversion funnel | `docs/BIZ_REVENUE.md` |
| X2 | Pitch Designer | Crear guión pitch 3 min, qué pantallas mostrar | `docs/BIZ_PITCH.md` |
| X5 | AI Prompt Engineer | Optimizar prompts de CampoAI, briefing, narrativa | `docs/TECH_PROMPTS.md` |
| X8 | Ethics Auditor | Revisar cada mecánica contra principios éticos | `docs/ETHICS_REPORT.md` |

---

### Oleada 1 — Cimientos (7 agentes)

| # | Nombre | Misión | Archivos |
|---|--------|--------|----------|
| 1 | Design Tokens | Crear `tokens.ts` con colores, tipografía, spacing, dimensiones, animaciones del Master Plan sección 7 | `src/lib/tokens.ts` (nuevo) |
| 2 | Dead Code Killer | Eliminar useGenerarMemoriaAI, CampoCompanion, HealthPlant, DashboardLegacy, LeafyChat redirect | 5+ archivos |
| 3 | DB Migrations | Crear migrations faltantes: economia_usuario, tienda_items, compras_usuario, minijuego_resultado | `supabase/migrations/` |
| 4 | Route Cleanup | Simplificar App.tsx: quitar rutas del KILL list del Master Plan, consolidar redirects | `App.tsx` |
| X14 | i18n Architect | Extraer strings hardcoded a archivos de traducción es-MX | `src/i18n/` (nuevo) |
| E11 | QA Build | `tsc --noEmit` + `npm run build`, reportar errores | Reporte |
| E12 | QA Consistency | Grep colores hardcoded, imports rotos, theme usage | Reporte |

---

### Oleada 2 — Dark Theme Universal (6 agentes)

| # | Nombre | Páginas | Archivos |
|---|--------|---------|----------|
| 5 | Dark Theme Batch 1 | Plots, PlotDetail, RemoteSensing | 3 archivos |
| 6 | Dark Theme Batch 2 | CampoAI, Tasks, Reports | 3 archivos |
| 7 | Dark Theme Batch 3 | Finances, Settings, Profile | 3 archivos |
| 8 | Dark Theme Batch 4 | Auth, Onboarding, NotFound, Privacy | 4 archivos |
| E11 | QA Build | Verificar 0 errores post-dark theme | Reporte |
| E12 | QA Consistency | Grep `bg-white`, `text-gray-800`, colores hardcoded restantes | Reporte |

---

### Oleada 3 — Design System Pass (9 agentes)

| # | Nombre | Misión | Archivos |
|---|--------|--------|----------|
| 9 | Std Core Components | Aplicar tokens a XPBar, MissionCard, StreakCounter, Corazones, Monedas, AlertCard | 6 componentes |
| 10 | Std Layout | Aplicar tokens a AppLayout, LeftSidebar, RightSidebar, BottomNav | 4 componentes |
| 11 | Std Main Pages | Aplicar tokens a MiCampoHoy, Explorar, MisionesHub, PerfilHub | 4 páginas |
| 12 | Std Secondary Pages | Aplicar tokens a Logros, Leaderboard, Tienda, Alerts | 4 páginas |
| N9 | Performance Auditor | Bundle size, PNG→WebP, lazy loading, code splitting | Optimizaciones |
| X12 | Lottie Designer | Diseñar spec de 10 animaciones: level up, coin collect, confetti, heart break | `docs/LOTTIE_SPEC.md` |
| X13 | Icon Architect | Auditar 31 iconos, crear reglas 3D vs emoji vs Lucide, sprite sheet | `docs/ICON_SYSTEM.md` |
| E11 | QA Build | Verificar build post-standardization | Reporte |
| E12 | QA Consistency | Verificar tokens compliance en todos los archivos | Reporte |

---

### Oleada 4 — Core Pages Rebuild (11 agentes)

| # | Nombre | Misión | Archivos |
|---|--------|--------|----------|
| 13 | MiCampoHoy Rebuild | Reconstruir como "Morning Patrol" según Master Plan sección 5 | `MiCampoHoy.tsx` |
| 14 | Explorar → Academy | Rediseñar como learning path Duolingo con nodos progresivos | `Explorar.tsx` |
| 15 | Landing Page | Actualizar con narrativa "Guardián del Campo", colores, CTA | `Landing.tsx` |
| 16 | PerfilHub → Journal | Rediseñar como timeline narrativa del guardián | `PerfilHub.tsx` |
| E7 | Sharon Thomas | Review: ¿tiene sentido agronómico cada cambio? | Feedback |
| E8 | Persona Joven | Review: ¿es divertido? ¿compartiría en redes? | Feedback |
| E9 | Persona Medio | Review: ¿es útil? ¿entiendo qué hacer? | Feedback |
| E10 | Persona Mayor | Review: ¿puedo ver los botones? ¿entiendo el idioma? | Feedback |
| N6 | Persona Agrónomo | Review: ¿me estorba la gamificación para mi trabajo serio? | Feedback |
| N8 | Persona Inversionista | Review: ¿invertirías después de ver esta demo de 3 min? | Feedback |
| E11+E12 | QA | Build + consistency check | Reporte |

---

### Oleada 5 — New Features (14 agentes)

| # | Nombre | Misión | Archivos |
|---|--------|--------|----------|
| 17 | Trivia Agrícola | Mini-juego Wordle: 5 preguntas diarias, grid compartible, streak | Nuevo componente + hook |
| 18 | Streak Freeze + Wager | 1 freeze gratis/semana, apostar monedas a mantener streak | useProgresion + useEconomia |
| 19 | 7-Day Onboarding | Flujo Day 0→Day 7 del Master Plan sección 5, progressive disclosure | Onboarding.tsx + hook nuevo |
| 20 | Discovery Engine | 1/5 checks revela contenido bonus, tiered rewards (Common 60%→Legendary 1%) | `src/lib/discoveryEngine.ts` (nuevo) |
| T3 | Tutorial Builder | Construir componente `<GuidedTour>` reutilizable con steps, spotlight, progress | Nuevo componente |
| X3 | Analytics Architect | Diseñar qué métricas trackear: D1/D7/D30, DAU/MAU, session length | `docs/ANALYTICS_SPEC.md` |
| X4 | A/B Test Designer | Diseñar 5 experimentos A/B: onboarding ±planta, 3 vs 5 misiones, etc | `docs/AB_TESTS.md` |
| X6 | Sound Designer | Diseñar audio UX spec: sonido XP, level up, correcto/incorrecto, streak | `docs/SOUND_SPEC.md` |
| X7 | Haptic Designer | Patrones de vibración: tap 10ms, correct 50ms, level up pattern | `docs/HAPTIC_SPEC.md` |
| N10 | Accessibility Auditor | WCAG 2.1 AA, contrast ratios dark mode, aria-labels, keyboard nav | `docs/A11Y_REPORT.md` |
| N11 | SEO & Meta Tags | OG tags, descriptions, structured data para cada página | Meta tags en index.html |
| N12 | PWA Optimization | Service worker, manifest.json, install prompt, splash screens | public/ |
| E11+E12 | QA | Build + consistency | Reporte |
| E8-E10, N6-N8 | Todas las personas | Critican las nuevas features desde sus perfiles | Feedback |

---

### Oleada 6 — Social + Endgame (4 agentes)

| # | Nombre | Misión | Archivos |
|---|--------|--------|----------|
| 21 | League Matchmaking | Cohorts de 30 farmers, matchmaking por actividad, 10 tiers agrícolas | Edge function + useTablaClasificacion |
| 22 | Shareable Cards | Cards compartibles: resultado Trivia, achievements, monthly report. Formato WhatsApp | Nuevo componente |
| 23 | Near-Miss + Endowed Progress | "85/90 ¡Casi!" en mini-juegos + pre-llenar 10-20% de misiones nuevas | Mini-juegos + useMisiones |
| X15 | WhatsApp Bot | Diseñar bot: briefing matutino, alertas críticas, resultados Trivia por chat | `docs/WHATSAPP_BOT.md` |

---

### Oleada 7 — QA Completo (7 agentes)

| # | Nombre | Misión |
|---|--------|--------|
| 24 | QA TypeScript | `tsc --noEmit` completo, reportar TODOS los errores |
| 25 | QA Visual | Grep ALL archivos: colores/dimensiones fuera de spec del tokens.ts |
| 26 | QA Routes | Verificar que TODAS las rutas en App.tsx funcionan, no imports rotos, no páginas huérfanas |
| 27 | QA Dark/Light | Navegar CADA página en ambos modos, reportar elementos que no respeten el tema |
| X16 | Slow Network | Simular 3G/2G, medir tiempos de carga, identificar qué se rompe con latencia alta |
| X17 | Device Compat | Testar viewports: 320px (iPhone SE), 375px (iPhone 12), 412px (Android), 768px (tablet), 1440px (desktop) |
| X18 | Stress Tester | 100 alertas, 500 misiones históricas, leaderboard 1000 usuarios, Trivia 365 días |

---

### Oleada 8 — Fixes (5 agentes)

| # | Nombre | Misión |
|---|--------|--------|
| 28 | Fix TypeScript | Arreglar todos los errores reportados por QA agent 24 |
| 29 | Fix Visual | Arreglar todas las inconsistencias visuales reportadas por QA agent 25 |
| 30 | Fix Routes+Theme | Arreglar rutas rotas y temas incorrectos reportados por QA agents 26-27 |
| E11 | QA Verify | Verificar que los fixes no rompieron nada nuevo |
| E12 | QA Final | Último grep de consistency — cero colores hardcoded, cero dimensiones fuera de spec |

---

### Oleada 9 — Nice-to-Have Content (7 agentes)

| # | Nombre | Misión | Output |
|---|--------|--------|--------|
| Y1 | Viral Loop Designer | Diseñar 5 momentos de sharing: trivia result, achievement, streak milestone, monthly report, league promotion | `docs/VIRAL_LOOPS.md` |
| Y2 | Referral System | "Invita a un vecino": qué recibe el que invita, qué recibe el invitado, cómo trackear | `docs/REFERRAL_SYSTEM.md` |
| Y4 | Chart Designer | Diseñar 8 visualizaciones de datos agrícolas (NDVI timeline, soil gauge, weather cards, etc) con colores del theme | `docs/CHART_SPEC.md` |
| Y6 | Micro-interaction Lib | Diseñar 20 micro-interacciones: pull-to-refresh con PlantaGuardiana, skeleton loaders, empty states, error states | `docs/MICROINTERACTIONS.md` |
| Y7 | Empty State Designer | Diseñar CADA empty state con ilustración PlantaGuardiana + copy motivacional + CTA claro | `docs/EMPTY_STATES.md` |
| Y10 | Seasonal Calendar | Calendario anual: qué challenges en siembra (Mar-Abr), lluvias (Jun-Sep), cosecha (Oct-Nov), heladas (Dic-Feb) | `docs/SEASONAL_CALENDAR.md` |
| Y11 | Easter Egg Designer | 10 easter eggs: tocar planta 10 veces = baila, streak 42 = Hitchhiker's ref, medianoche = badge "Búho Nocturno" | `docs/EASTER_EGGS.md` |

---

### Oleada 10 — Deploy + Final Review (2 agentes)

| # | Nombre | Misión |
|---|--------|--------|
| 31 | Final Build + Push | Build final, commit con mensaje descriptivo, push a GitHub, verificar que Cloudflare/Lovable deploy pasa |
| N8 | Persona Inversionista | Review final de la app completa: "¿Invertirías en este producto?" |

---

## RESUMEN EJECUTIVO

| Oleada | Agentes | Tipo | Paralelo |
|--------|---------|------|----------|
| 0 — Registro | 5 | Documentación | Todos |
| 0.5 — Investigación | 28 | Research + UX + Content + Business | Todos |
| 1 — Cimientos | 7 | Código + QA | Todos |
| 2 — Dark Theme | 6 | Código + QA | Todos |
| 3 — Design System | 9 | Código + QA + Perf + Visual | Todos |
| 4 — Core Rebuild | 11 | Código + Reviewers | Todos |
| 5 — New Features | 14 | Código + Tech + Reviewers | Todos |
| 6 — Social | 4 | Código | Todos |
| 7 — QA Final | 7 | Testing | Todos |
| 8 — Fixes | 5 | Código + QA Verify | Todos |
| 9 — Nice-to-Have | 7 | Content/Design | Todos |
| 10 — Deploy | 2 | DevOps + Review | Secuencial |
| **TOTAL** | **100** | | **10 oleadas** |

## AGENTES PERSISTENTES (se reusan en múltiples oleadas)

| Agente | Oleadas donde participa | Rol |
|--------|------------------------|-----|
| E7 (Sharon Thomas) | 0.5, 4, 5 | Validación agrícola |
| E8 (Joven 22) | 0.5, 4, 5 | Crítica UX joven |
| E9 (Medio 35) | 0.5, 4, 5 | Crítica UX agricultor |
| E10 (Mayor 50) | 0.5, 4, 5 | Crítica UX adulto mayor |
| E11 (QA Build) | 1, 2, 3, 4, 5, 8 | TypeScript + Build check |
| E12 (QA Consistency) | 1, 2, 3, 4, 5, 8 | Grep colores/dimensiones |
| N6 (Agrónomo 28) | 0.5, 4, 5 | Crítica técnica |
| N8 (Inversionista) | 0.5, 4, 5, 10 | Evaluación de pitch |

## FEATURE TRIAGE (del Master Plan)

### KEEP (17 features)
| Feature | Ruta | Razón |
|---------|------|-------|
| MiCampoHoy | /mi-campo | Home base, daily patrol |
| MisionesHub | /misiones | Core engagement loop |
| Alerts | /alerts | Defend the field + mini-games |
| Logros | /logros | Achievement showcase |
| Leaderboard | /leaderboard | Social competition |
| PlantaGuardiana | componente | Emotional anchor |
| GameHUD | componente | Hearts, XP, streak, coins |
| LevelUpCelebration | componente | Dopamine hit |
| AchievementToast | componente | Variable reward signal |
| MissionCard/Panel | componente | Core game loop UI |
| 5 mini-juegos | componentes | Connected to real alerts |
| RuletaDiaria | componente | Daily variable reward |
| NarrativeFeed | componente | Story timeline |
| XP system | xpConfig.ts | Foundation of progression |
| Narrative engine | narrativeEngine.ts | Voice of the app |
| PlantaEmotion engine | plantaEmotionEngine.ts | Soul of the companion |
| All gamification hooks | hooks/ | Data layer |

### KILL (11 features)
| Feature | Razón |
|---------|-------|
| DashboardLegacy | Deprecated, still has route |
| DecisionHistory | Enterprise feature, no game fit |
| Automations | Hide behind level gate |
| Finances | Move to Settings sub-section |
| Reports | Replace with Monthly Harvest Report |
| VistaCompartida | Replace with shareable cards |
| useGenerarMemoriaAI | 269 LOC orphan (wire into Monthly Report or delete) |
| CampoCompanion.tsx | Orphan, duplicates NarrativeFeed |
| HealthPlant.tsx | Dead code, not in any grep |
| 6 Addon pages | Consolidate into Tienda upgrade flow |
| LeafyChat redirect | Legacy name, clean up |

### BUILD (10 features)
| Feature | Prioridad | Oleada |
|---------|-----------|--------|
| 7-Day Onboarding | P0 | 5 |
| Notification Escalation (5 stages) | P0 | 5 |
| Trivia Agrícola (Wordle-style) | P1 | 5 |
| Learning Path (Explorar → Academy) | P1 | 4 |
| Streak Freeze + Wager | P1 | 5 |
| Savings Tracker | P2 | 6 |
| Monthly Harvest Report (AI) | P2 | 6 |
| WhatsApp Bot (critical alerts) | P2 | 6 |
| Offline-First Caching | P3 | Future |
| Mentor Mode | P3 | Future |
