# SmartGrow Chart Specifications

> 8 data visualizations for the Guardian del Campo experience.
>
> Library: **Recharts** (React wrapper over D3).
> Colors: All pulled from `src/lib/tokens.ts`.
> Themes: Every chart must render correctly in both dark and light mode using `getTokenTheme()`.

---

## General Rules

| Rule | Value |
|------|-------|
| Library | `recharts` (already React-compatible, SSR-safe, responsive) |
| Font family | `FONTS.body` for labels and tooltips, `FONTS.mono` for numeric axes |
| Font size — axis labels | `TYPOGRAPHY.label` (12px) |
| Font size — tooltip body | `TYPOGRAPHY.caption` (14px) |
| Font size — stat callouts | `SPECIAL_TEXT.statValue` (20px / 800) |
| Border radius on bars | `8px` (half of `DIMENSIONS.borderRadius`) |
| Card container | `DIMENSIONS.cardPadding` (16px), `DIMENSIONS.borderRadius` (16px), shadow `SHADOWS.cardSubtle` |
| Animation on mount | `ANIMATION.normal` (500ms), easing `EASING.default` |
| Responsive strategy | `<ResponsiveContainer width="100%" height={...}>` — height fixed per chart type, width fluid |
| Dark mode grid lines | `DARK.border` (#233845) |
| Light mode grid lines | `LIGHT.border` (#E2E8F0) |
| Dark mode background | `DARK.card` (#1B2B36) |
| Light mode background | `LIGHT.card` (#FFFFFF) |
| Tooltip background | `DARK.bg` / `LIGHT.bg` with 95% opacity |
| Reduced motion | When `prefers-reduced-motion: reduce`, disable all entry animations; render charts in final state immediately |

---

## 1. NDVI Timeline

**Purpose**: Show vegetation health index over weeks so the Guardian can track their field's vitality trend.

| Attribute | Value |
|-----------|-------|
| Chart type | `<LineChart>` with `<Area>` fill underneath |
| Data source | `useAnalisisSatelital()` — array of `{ fecha: string, ndvi: number }` per parcel |
| X-axis | Weeks (ISO week labels), `TYPOGRAPHY.label` |
| Y-axis | NDVI 0.0–1.0, step 0.2 |
| Line color | `BRAND.green` (#58CC02) |
| Area fill | `BRAND.green` at 15% opacity |
| Dot on hover | 8px circle, `BRAND.green` fill, white 2px stroke |
| Reference zones | 0–0.3 red tint (`BRAND.red` 8%), 0.3–0.6 yellow tint (`BRAND.orange` 8%), 0.6–1.0 green tint (`BRAND.green` 8%) |
| Tooltip | Date, NDVI value (2 decimals), zone label ("Bajo / Moderado / Saludable") |
| Responsive height | Mobile: 200px, Desktop: 280px |
| Dark/Light | Grid lines and text swap per theme. Area fill stays consistent. |
| Animation | Line draws left-to-right over `ANIMATION.normal` (500ms) |

### Data Shape

```ts
interface NDVIDataPoint {
  week: string;       // "Sem 12"
  date: string;       // "2026-03-23"
  ndvi: number;       // 0.72
  parcelaId: string;
}
```

---

## 2. Soil Moisture Gauge

**Purpose**: Circular gauge showing current soil moisture with three zones: Dry, Optimal, Saturated.

| Attribute | Value |
|-----------|-------|
| Chart type | `<PieChart>` configured as a 270-degree arc gauge (not a full circle) |
| Data source | Real-time sensor data from `useParcelas()` — `humedad_suelo` field (0–100%) |
| Zones | 0–30%: Dry (`BRAND.red` #FF4B4B), 30–70%: Optimal (`BRAND.green` #58CC02), 70–100%: Saturated (`BRAND.blue` #1CB0F6) |
| Inactive zone fill | Dark: `DARK.border` (#233845), Light: `LIGHT.border` (#E2E8F0) |
| Needle | SVG custom needle using `<Customized>` — points to current value |
| Center text | Current value in `SPECIAL_TEXT.statValue` (20px/800) + "%" suffix |
| Center sublabel | Zone name ("Seco" / "Optimo" / "Saturado") in `TYPOGRAPHY.caption` |
| Responsive size | Mobile: 160x160px, Desktop: 200x200px |
| Dark/Light | Background arc color swaps. Zone colors remain the same. Center text uses `DARK.text` / `LIGHT.text`. |
| Animation | Needle sweeps from 0 to value over `ANIMATION.normal` (500ms), easing `EASING.default` |

### Data Shape

```ts
interface SoilMoistureData {
  parcelaId: string;
  humedadActual: number;  // 0–100
  timestamp: string;
  zone: 'seco' | 'optimo' | 'saturado';
}
```

---

## 3. Weather Forecast Cards

**Purpose**: 5-day forecast displayed as a horizontal scrollable card strip with temperature, rain probability, and weather icons.

| Attribute | Value |
|-----------|-------|
| Chart type | Not a traditional chart — a row of 5 mini-cards. Each card contains a `<BarChart>` sparkline for rain probability. |
| Data source | External weather API via `generate-briefing` edge function — returns 5-day forecast |
| Card dimensions | 100px wide x 140px tall per day, `SPACING.sm` (8px) gap, `DIMENSIONS.borderRadius` (16px) |
| Card background | Dark: `DARK.card`, Light: `LIGHT.card` |
| Card border | Dark: `DARK.border`, Light: `LIGHT.border`, 1px solid |
| Day label | `TYPOGRAPHY.label` (12px/700), day name abbreviated ("Lun", "Mar", etc.) |
| Temperature | High in `SPECIAL_TEXT.statValue` (20px/800), Low in `TYPOGRAPHY.caption` (14px), `DARK.textSecondary` / `LIGHT.textSecondary` |
| Weather icon | 32px (`DIMENSIONS.iconLg`), mapped to condition (sun, cloud, rain, storm, etc.) |
| Rain probability bar | Single tiny `<BarChart>` — height 4px (`DIMENSIONS.progressBarMiniHeight`), `BRAND.blue` fill, percentage label below |
| Scroll | `overflow-x: auto` on mobile, `flex-wrap: nowrap`. Desktop shows all 5 without scroll. |
| Dark/Light | Card bg/border swap. Icons tinted to match theme text color. |
| Animation | Cards slide in from right, staggered by 80ms each, duration `ANIMATION.fast` (200ms) |

### Data Shape

```ts
interface ForecastDay {
  dayLabel: string;        // "Lun"
  date: string;            // "2026-04-01"
  tempHigh: number;        // 32
  tempLow: number;         // 18
  condition: 'sunny' | 'cloudy' | 'rainy' | 'stormy' | 'partly-cloudy';
  rainProbability: number; // 0–100
  iconName: string;        // mapped from condition
}
```

---

## 4. Crop Growth Timeline

**Purpose**: Visual progress through crop growth stages — from planting to harvest — with the current stage highlighted.

| Attribute | Value |
|-----------|-------|
| Chart type | Custom horizontal stepper built with SVG + Recharts `<ReferenceLine>` concepts. Not a standard chart. |
| Data source | `useParcelas()` — `cultivo`, `fecha_siembra`, `etapa_actual` fields + crop database with expected durations |
| Stages | 6 stages: Siembra, Germinacion, Crecimiento, Floracion, Fructificacion, Cosecha |
| Stage nodes | 24px circles connected by 4px-height bars |
| Completed stages | Circle fill: `BRAND.green` (#58CC02), bar fill: `BRAND.green` |
| Current stage | Circle fill: `BRAND.green` with pulsing glow (`BRAND.green` 30% opacity, `ANIMATION.celebration` 1000ms loop), bar fill: gradient from `BRAND.green` to `DARK.border`/`LIGHT.border` |
| Future stages | Circle fill: Dark `DARK.border`, Light `LIGHT.border`. Bar: same. |
| Stage labels | Below each node, `TYPOGRAPHY.label` (12px/700) |
| Date labels | Below stage labels, `TYPOGRAPHY.label`, `textMuted` color |
| Progress percentage | Above the bar, centered, `SPECIAL_TEXT.statValue` — e.g. "68%" |
| Responsive | Mobile: vertical layout (stages stacked top-to-bottom). Desktop: horizontal. Breakpoint at 640px. |
| Dark/Light | Node and bar inactive colors swap. Labels use theme text colors. |
| Animation | Stages fill sequentially from left to right on mount, 100ms delay per stage, `ANIMATION.fast` (200ms) each |

### Data Shape

```ts
interface CropStage {
  name: string;          // "Germinacion"
  startDate: string;
  endDate: string;
  status: 'completed' | 'current' | 'future';
  progressPercent: number;
}

interface CropTimeline {
  cultivo: string;       // "Maiz"
  stages: CropStage[];
  overallProgress: number;
}
```

---

## 5. Alert History Heatmap

**Purpose**: Calendar heatmap showing alert frequency per day over the past 12 weeks. Lets the Guardian spot patterns.

| Attribute | Value |
|-----------|-------|
| Chart type | Custom grid rendered with Recharts `<ScatterChart>` or manual SVG grid (GitHub-contribution-style) |
| Data source | `useAlertas()` — aggregated count of alerts per day |
| Grid layout | 7 rows (days of week: Lun–Dom) x 12 columns (weeks). Each cell is a rounded square. |
| Cell size | 16px square, 3px gap, `border-radius: 4px` |
| Color scale (0 alerts) | Dark: `DARK.border` (#233845), Light: `LIGHT.border` (#E2E8F0) |
| Color scale (1-2 alerts) | `BRAND.green` at 40% opacity |
| Color scale (3-4 alerts) | `BRAND.orange` at 60% opacity |
| Color scale (5+ alerts) | `BRAND.red` at 80% opacity |
| Tooltip on hover | Date, alert count, top alert type |
| Day labels | Left column, `TYPOGRAPHY.label` (12px), show Mon/Wed/Fri only |
| Month labels | Top row, `TYPOGRAPHY.label` |
| Responsive | Mobile: last 8 weeks. Desktop: last 12 weeks. Cell size stays 16px; grid simply shows fewer columns. |
| Dark/Light | Empty cell color and text colors swap per theme. Alert colors remain the same. |
| Animation | Cells fade in with staggered delay (5ms per cell, left-to-right, top-to-bottom), `ANIMATION.fast` (200ms) |

### Data Shape

```ts
interface AlertHeatmapDay {
  date: string;          // "2026-03-15"
  count: number;         // 3
  topAlertType: string;  // "humedad"
  dayOfWeek: number;     // 0–6
  weekIndex: number;     // 0–11
}
```

---

## 6. Yield Comparison Bar Chart

**Purpose**: Side-by-side bar chart comparing this year's yield vs last year's, broken down by crop.

| Attribute | Value |
|-----------|-------|
| Chart type | `<BarChart>` with grouped bars (2 bars per crop) |
| Data source | `useParcelas()` aggregated yield data + historical records from Supabase |
| X-axis | Crop names ("Maiz", "Frijol", "Tomate", etc.), `TYPOGRAPHY.label` |
| Y-axis | Yield in kg/ha, auto-scaled, `TYPOGRAPHY.label` |
| This year bar | `BRAND.green` (#58CC02), `border-radius: 8px` top corners |
| Last year bar | `BRAND.blue` (#1CB0F6), same radius |
| Bar width | 24px each, 4px gap between paired bars |
| Legend | Top-right, two items: colored circle (8px) + label in `TYPOGRAPHY.caption` |
| Tooltip | Crop name, this year value, last year value, percentage change (green if positive, red if negative) |
| Responsive height | Mobile: 220px, Desktop: 300px |
| Dark/Light | Grid, axis labels, and tooltip swap per theme. Bar colors stay constant. |
| Animation | Bars grow from bottom upward, `ANIMATION.normal` (500ms), easing `EASING.default` |

### Data Shape

```ts
interface YieldComparison {
  cultivo: string;       // "Maiz"
  currentYear: number;   // 4200 (kg/ha)
  previousYear: number;  // 3800 (kg/ha)
  changePercent: number; // +10.5
}
```

---

## 7. Resource Usage Pie Chart

**Purpose**: Donut chart showing distribution of water, fertilizer, and pesticide usage for the selected parcel.

| Attribute | Value |
|-----------|-------|
| Chart type | `<PieChart>` as donut (innerRadius 60%, outerRadius 100%) |
| Data source | `useParcelas()` — resource usage logs aggregated per category |
| Segments | Water: `BRAND.blue` (#1CB0F6), Fertilizer: `BRAND.green` (#58CC02), Pesticide: `BRAND.orange` (#FF9600) |
| Segment border | 2px white (light) or `DARK.bg` (dark) stroke between segments |
| Center text | Total cost in `SPECIAL_TEXT.statValue` (20px/800), subtitle "este mes" in `TYPOGRAPHY.caption` with `textSecondary` |
| Labels | Outside the donut, connected by thin lines. Category name + percentage. `TYPOGRAPHY.caption`. |
| Active segment | On hover/tap: segment expands by 8px outward, shadow `SHADOWS.cardHover` |
| Responsive size | Mobile: 200x200px, Desktop: 260x260px |
| Dark/Light | Center text, label lines, and background swap. Segment colors stay constant. |
| Animation | Segments draw clockwise from 12 o'clock, `ANIMATION.normal` (500ms) |

### Data Shape

```ts
interface ResourceUsage {
  category: 'agua' | 'fertilizante' | 'pesticida';
  amount: number;        // liters or kg
  cost: number;          // MXN
  percentage: number;    // 0–100
  color: string;         // from BRAND tokens
}
```

---

## 8. Financial Summary Area Chart

**Purpose**: Stacked area chart showing income vs expenses over the past 6–12 months.

| Attribute | Value |
|-----------|-------|
| Chart type | `<AreaChart>` with two `<Area>` layers |
| Data source | Financial records from Supabase — monthly aggregated income and expenses |
| X-axis | Month labels ("Ene", "Feb", etc.), `TYPOGRAPHY.label` |
| Y-axis | MXN currency, formatted with `$` prefix and comma separators, `TYPOGRAPHY.label` |
| Income area | `BRAND.green` (#58CC02) stroke, fill at 20% opacity |
| Expenses area | `BRAND.red` (#FF4B4B) stroke, fill at 20% opacity |
| Net profit line | Dashed line, `BRAND.gold` (#FFC800), only visible on desktop |
| Dot on hover | 8px circle matching area color |
| Legend | Top-right: Ingresos (green), Gastos (red), Ganancia Neta (gold dashed) |
| Tooltip | Month, income, expenses, net (with color: green if positive, red if negative) |
| Responsive height | Mobile: 200px (hide net profit line), Desktop: 300px (show all three) |
| Dark/Light | Grid, axis, tooltip, legend text swap. Area colors remain constant. |
| Animation | Areas draw left-to-right, `ANIMATION.normal` (500ms), easing `EASING.default` |

### Data Shape

```ts
interface FinancialMonth {
  month: string;        // "Mar 2026"
  monthShort: string;   // "Mar"
  income: number;       // 45000
  expenses: number;     // 28000
  netProfit: number;    // 17000
}
```

---

## Implementation Notes

### Recharts Wrapper Component

Create a shared `<ChartCard>` wrapper that handles:

1. **Theme**: Reads current theme via `getTokenTheme(mode)` and passes colors to Recharts components.
2. **Responsive height**: Accepts `mobileHeight` and `desktopHeight` props; uses `useMediaQuery` or container query.
3. **Card styling**: Applies `DIMENSIONS.cardPadding`, `DIMENSIONS.borderRadius`, `SHADOWS.cardSubtle`, and theme-appropriate `bg`/`border`.
4. **Loading state**: Shows skeleton loader (see `MICROINTERACTIONS.md`) matching chart dimensions.
5. **Empty state**: Shows appropriate PlantaGuardiana empty state (see `EMPTY_STATES.md`) when data array is empty.
6. **Reduced motion**: Detects `prefers-reduced-motion` and disables Recharts `isAnimationActive` prop.

### Accessibility

- All charts must have an `aria-label` describing the data being shown.
- Color is never the only differentiator — use patterns/shapes for colorblind users in the heatmap and bar chart.
- Tooltip content must be keyboard-accessible (tab to data points).
