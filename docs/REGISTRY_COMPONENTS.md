# Component Registry -- SmartGrow

> Generated 2026-03-30 by Agent 0C
> Total custom components: **109** (excluding 36 shadcn/ui primitives)
> Theme-aware components: **6** (via `getTheme`/`useAppStore` for theme)
> Orphaned components (0 imports): **18**
> Duplicate names across directories: **1** (`UpgradeModal` in `parcelas/` and `pricing/`)

---

## Summary

| Category | Count | LOC (approx) |
|---|---|---|
| Gamification | 18 | 1,906 |
| Mini-games | 5 | 762 |
| Layout | 7 | 592 |
| Dashboard (legacy) | 8 | 645 |
| Dashboard-modular (core) | 7 | 1,551 |
| Dashboard-modular (blocks) | 15 | 1,719 |
| Alerts | 3 | 592 |
| Briefing | 1 | 90 |
| Campo-AI | 5 | 533 |
| Integraciones | 1 | 232 |
| Onboarding | 3 | 740 |
| Parcelas | 4 | 1,250 |
| Pricing | 10 | 860 |
| Remote-sensing | 1 | 473 |
| Reporte | 19 | 2,624 |
| Tasks | 1 | 156 |
| UI (custom) | 11 | 1,284 |
| Root-level | 4 | 369 |
| **Subtotal (custom)** | **123** | **~16,378** |
| UI (shadcn primitives) | 36 | 2,595 |
| **Grand total** | **159** | **~18,973** |

### Theme system adoption

The theme system lives in `src/lib/theme.ts` which exports `DARK`, `LIGHT`, `ThemeColors`, and `getTheme()`. The Zustand store (`useAppStore`) holds the current theme mode.

**Only the layout shell uses the theme system directly:**

| Component | How it uses theme |
|---|---|
| `AppLayout` | `useAppStore` + `getTheme` -> passes `t` to children |
| `LeftSidebar` | Receives `ThemeColors` prop `t`, uses `useAppStore` for toggle |
| `RightSidebar` | Receives `ThemeColors` prop `t` |
| `BottomNav` | Receives `ThemeColors` prop `t` |
| `PlotContext` (campo-ai) | `useAppStore` for `selectedPlotId` (not theme) |
| `ModularDashboard` | `useAppStore` for `selectedPlotId` (not theme) |

All other components rely on CSS variables / Tailwind semantic tokens (`bg-card`, `text-foreground`, `border-border`, etc.) rather than the JS theme object. This is acceptable for dark/light switching but means many gamification components use **hard-coded inline colors** that do not adapt to dark mode.

---

## Gamification Components

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| AchievementBadge | `src/components/gamificacion/AchievementBadge.tsx` | `icono, nombre, descripcion, desbloqueado, xp, onClick?` | AchievementShowcase, ProgresionBlock | No (hard-coded gradients) | 81 |
| AchievementShowcase | `src/components/gamificacion/AchievementShowcase.tsx` | `logros: LogroCompleto[]` | Logros page | No | 137 |
| AchievementToast | `src/components/gamificacion/AchievementToast.tsx` | `icono, nombre, xp, show` | **ORPHANED** | No (hard-coded colors) | 45 |
| CampoCompanion | `src/components/gamificacion/CampoCompanion.tsx` | `message, action?, onDismiss?` | **ORPHANED** | No | 130 |
| CorazonesDisplay | `src/components/gamificacion/CorazonesDisplay.tsx` | `corazones, max?, compact?` | GameHUD | No (hard-coded red) | 29 |
| GameHUD | `src/components/gamificacion/GameHUD.tsx` | (none -- reads hooks) | **ORPHANED** | No (hard-coded warm bg) | 70 |
| HealthPlant | `src/components/gamificacion/HealthPlant.tsx` | `ndvi, size?, showLabel?` | AlertasBlock, SaludPlantaBlock, Alerts page | No (SVG colors from ndvi) | 156 |
| LeaderboardWidget | `src/components/gamificacion/LeaderboardWidget.tsx` | `ranking, currentUserId?, isLoading?, periodo?, onChangePeriodo?, showPodium?` | Leaderboard page | No (hard-coded podium colors) | 200 |
| LevelUpCelebration | `src/components/gamificacion/LevelUpCelebration.tsx` | `nivel, nombre, show, onDismiss` | AppLayout | No | 123 |
| MissionCard | `src/components/gamificacion/MissionCard.tsx` | `mision: MisionActiva, onComplete?` | MissionPanel, MisionesHub page | No (Duolingo dark palette: #1B2B36) | 63 |
| MissionPanel | `src/components/gamificacion/MissionPanel.tsx` | `diarias, semanales, onCompleteMision?` | MisionesBlock | No | 58 |
| MonedasDisplay | `src/components/gamificacion/MonedasDisplay.tsx` | `monedas, compact?` | GameHUD, Tienda page | No (hard-coded gold) | 28 |
| NarrativeEvent | `src/components/gamificacion/NarrativeEvent.tsx` | `tipo, titulo, narrativa, severidad, leido, createdAt, onClick?` | NarrativeFeed | No (hard-coded severity colors) | 83 |
| NarrativeFeed | `src/components/gamificacion/NarrativeFeed.tsx` | `eventos, onMarkRead?, onMarkAllRead?, maxEvents?` | NarrativaBlock | No | 108 |
| PlantaGuardiana | `src/components/gamificacion/PlantaGuardiana.tsx` | `nivel, emotion, size?, onClick?, showSpeech?, speechText?` | Header, MiCampoHoy, PerfilHub | No (SVG art) | 248 |
| RuletaDiaria | `src/components/gamificacion/RuletaDiaria.tsx` | `open, onClose, onClaim` | AppLayout | No | 189 |
| StreakCounter | `src/components/gamificacion/StreakCounter.tsx` | `days, maxDays?, compact?` | ProgresionBlock, Logros page | No (hard-coded orange) | 58 |
| XPBar | `src/components/gamificacion/XPBar.tsx` | `xp, nivel, progress, toNext, compact?, recentGain?` | ProgresionBlock, Leaderboard, Logros, MiCampoHoy, MisionesHub, PerfilHub | No | 100 |

---

## Mini-game Components

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| JuegoDiagnostico | `src/components/minijuegos/JuegoDiagnostico.tsx` | `onComplete: (result) => void` | MiniGameModal | No | 139 |
| JuegoFertilizacion | `src/components/minijuegos/JuegoFertilizacion.tsx` | `onComplete: (result) => void` | MiniGameModal | No | 147 |
| JuegoPlaga | `src/components/minijuegos/JuegoPlaga.tsx` | `onComplete: (result) => void` | MiniGameModal | No | 164 |
| JuegoRiego | `src/components/minijuegos/JuegoRiego.tsx` | `onComplete: (result) => void` | MiniGameModal | No | 165 |
| MiniGameModal | `src/components/minijuegos/MiniGameModal.tsx` | `tipo, alertTitle?, onComplete, onCancel` | AlertBriefingCard, Alerts page | No | 147 |

---

## Layout Components

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| AppLayout | `src/components/layout/AppLayout.tsx` | `children: ReactNode` | App.tsx | **Yes** (`useAppStore` + `getTheme`) | 112 |
| BottomNav | `src/components/layout/BottomNav.tsx` | `t: ThemeColors` | AppLayout | **Yes** (receives `ThemeColors`) | 48 |
| FloatingContactButton | `src/components/layout/FloatingContactButton.tsx` | (none) | App.tsx, About, Contact pages | No (Tailwind tokens) | 16 |
| Header | `src/components/layout/Header.tsx` | (none -- reads hooks) | (many pages -- some false positives from `CardHeader`) | No (reads hooks directly) | 104 |
| LeftSidebar | `src/components/layout/LeftSidebar.tsx` | `t: ThemeColors` | AppLayout | **Yes** (`useAppStore` + `ThemeColors` prop) | 77 |
| PublicHeader | `src/components/layout/PublicHeader.tsx` | `currentPage, variant?` | About, Contact, Pricing, Privacy pages | No | 105 |
| RightSidebar | `src/components/layout/RightSidebar.tsx` | `t: ThemeColors` | AppLayout | **Yes** (receives `ThemeColors`) | 130 |

---

## Dashboard Components (legacy)

These are from the original dashboard -- most are **orphaned** since the modular dashboard replaced them.

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| AnimatedMetric | `src/components/dashboard/AnimatedMetric.tsx` | `icon, label, value, unit, status, iconColor` | **ORPHANED** | No | 61 |
| BarChartCard | `src/components/dashboard/BarChartCard.tsx` | `title, data` | **ORPHANED** | No | 83 |
| DashboardSection | `src/components/dashboard/DashboardSection.tsx` | `children, className?, delay?` | **ORPHANED** | No | 52 |
| GaugeChart | `src/components/dashboard/GaugeChart.tsx` | `value, maxValue, color, label, unit?` | **ORPHANED** | No | 60 |
| MetricCard | `src/components/dashboard/MetricCard.tsx` | `title, value, icon, trend?, sparklineData?, className?` | **ORPHANED** | No | 84 |
| RangeSelector | `src/components/dashboard/RangeSelector.tsx` | `value, onChange` | **ORPHANED** | No | 34 |
| TrendLineChart | `src/components/dashboard/TrendLineChart.tsx` | `title, data, color` | **ORPHANED** | No | 97 |
| WeatherCard | `src/components/dashboard/WeatherCard.tsx` | `embedded?, lat?, lng?, ubicacion?, ndvi?, ndmi?, canAccessNDMI?` | WeatherBlock, Dashboard page | No | 174 |

---

## Dashboard-Modular (core)

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| BlockSelector | `src/components/dashboard-modular/BlockSelector.tsx` | `existingTypes, onAdd` | **ORPHANED** (replaced by InsertDivider) | No | 130 |
| DashboardBlock | `src/components/dashboard-modular/DashboardBlock.tsx` | `block, children, onUpdate, onRemove, parcelaName?` (forwardRef) | ModularDashboard, SortableBlock, useBloquesDashboard, VistaCompartida | No | 250 |
| DashboardRouter | `src/components/dashboard-modular/DashboardRouter.tsx` | (none -- reads params) | App.tsx | No | 40 |
| DashboardViewTabs | `src/components/dashboard-modular/DashboardViewTabs.tsx` | `parcelas, activeVista, customVistas, onChangeVista, onAddCustomVista, onRemoveCustomVista` | **ORPHANED** (superseded by Vista tabs in ModularDashboard) | No | 129 |
| InsertDivider | `src/components/dashboard-modular/InsertDivider.tsx` | `existingTypes, parcelas, onInsert` | ModularDashboard | No | 219 |
| ModularDashboard | `src/components/dashboard-modular/ModularDashboard.tsx` | (none -- reads hooks/params) | DashboardRouter | No (uses `useAppStore` for selectedPlotId only) | 730 |
| SortableBlock | `src/components/dashboard-modular/SortableBlock.tsx` | `block, children, onUpdate, onRemove, parcelaName?` | ModularDashboard | No | 53 |
| types.ts | `src/components/dashboard-modular/types.ts` | (type exports, not a component) | Multiple | N/A | 244 |

---

## Dashboard-Modular Blocks

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| AlertasBlock | `src/components/dashboard-modular/blocks/AlertasBlock.tsx` | (none) | ModularDashboard, VistaCompartida | No | 123 |
| ClimaInvernaderoBlock | `src/components/dashboard-modular/blocks/ClimaInvernaderoBlock.tsx` | `parcelaId?, integracionUsuarioId?` | ModularDashboard, VistaCompartida | No | 162 |
| GpsTractoresBlock | `src/components/dashboard-modular/blocks/GpsTractoresBlock.tsx` | `parcelaId?, integracionUsuarioId?` | ModularDashboard, VistaCompartida | No | 232 |
| GraficaTemporalBlock | `src/components/dashboard-modular/blocks/GraficaTemporalBlock.tsx` | `parcelaId?` | ModularDashboard, VistaCompartida | No | 108 |
| IndicesResumenBlock | `src/components/dashboard-modular/blocks/IndicesResumenBlock.tsx` | `parcelaId?` | ModularDashboard, VistaCompartida | No | 136 |
| MapaSatelitalBlock | `src/components/dashboard-modular/blocks/MapaSatelitalBlock.tsx` | `parcelaId?` | ModularDashboard, VistaCompartida | No | 91 |
| MisionesBlock | `src/components/dashboard-modular/blocks/MisionesBlock.tsx` | (none) | ModularDashboard | No | 14 |
| NarrativaBlock | `src/components/dashboard-modular/blocks/NarrativaBlock.tsx` | (none) | ModularDashboard | No | 15 |
| ProduccionLecheBlock | `src/components/dashboard-modular/blocks/ProduccionLecheBlock.tsx` | `parcelaId?, integracionUsuarioId?` | ModularDashboard, VistaCompartida | No | 159 |
| ProgresionBlock | `src/components/dashboard-modular/blocks/ProgresionBlock.tsx` | (none) | ModularDashboard | No | 97 |
| SaludPlantaBlock | `src/components/dashboard-modular/blocks/SaludPlantaBlock.tsx` | `parcelaId?` | ModularDashboard | No | 29 |
| SueloBlock | `src/components/dashboard-modular/blocks/SueloBlock.tsx` | `parcelaId?` | ModularDashboard, VistaCompartida | No | 139 |
| TareasBlock | `src/components/dashboard-modular/blocks/TareasBlock.tsx` | (none) | ModularDashboard, VistaCompartida | No | 134 |
| TextoLibreBlock | `src/components/dashboard-modular/blocks/TextoLibreBlock.tsx` | `config, onSave, onInsertWidget?, onRemoveEmpty?` | ModularDashboard, VistaCompartida | No | 250 |
| WeatherBlock | `src/components/dashboard-modular/blocks/WeatherBlock.tsx` | `parcelaId?` | ModularDashboard, VistaCompartida | No | 30 |

---

## Alerts Components

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| AlertDetailDrawer | `src/components/alerts/AlertDetailDrawer.tsx` | `alert, parcela, onClose, onResolve` | **ORPHANED** | No | 228 |
| GridHeatmapMap | `src/components/alerts/GridHeatmapMap.tsx` | `geojson, gridUrl, indice, height?, areaHectareas?, onStats?` | AlertDetailDrawer, Alerts page | No | 150 |
| QuadrantMap | `src/components/alerts/QuadrantMap.tsx` | `geojson, centroLat, centroLng, zonaAfectada, indiceAfectado, ...` | AlertDetailDrawer | No | 214 |

---

## Briefing Components

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| AlertBriefingCard | `src/components/briefing/AlertBriefingCard.tsx` | `alerta, parcelaNombre?, onResolve?` | MiCampoHoy page | No | 90 |

---

## Campo-AI Components

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| ChatPanel | `src/components/campo-ai/ChatPanel.tsx` | (none) | CampoAI page | No | 103 |
| MessageBubble | `src/components/campo-ai/MessageBubble.tsx` | `role, content, isLoading?` | ChatPanel | No | 47 |
| PhotoDiagnosis | `src/components/campo-ai/PhotoDiagnosis.tsx` | (none) | CampoAI page | No | 162 |
| PlotContext | `src/components/campo-ai/PlotContext.tsx` | (none) | CampoAI page | No (`useAppStore` for selectedPlotId only) | 97 |
| WhatsAppPanel | `src/components/campo-ai/WhatsAppPanel.tsx` | (none) | CampoAI page | No | 124 |

---

## Integraciones Components

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| IntegrationConfigModal | `src/components/integraciones/IntegrationConfigModal.tsx` | `integracion, open, onClose` | Integrations page | No | 232 |

---

## Onboarding Components

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| OnboardingStep2 | `src/components/onboarding/OnboardingStep2.tsx` | (complex -- wizard step) | Onboarding page | No | 474 |
| MapDrawer | `src/components/onboarding/MapDrawer.tsx` | `onGeoJSONChange, initialGeoJSON?` | **ORPHANED** | No | 208 |
| MiniPolygonMap | `src/components/onboarding/MiniPolygonMap.tsx` | `geojson, center, className?` | OnboardingStep2, Onboarding page | No | 58 |

---

## Parcelas Components

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| AddEditParcelaModal | `src/components/parcelas/AddEditParcelaModal.tsx` | (complex -- edit parcela form) | PlotDetail, Plots pages | No | 504 |
| BulkImportModal | `src/components/parcelas/BulkImportModal.tsx` | (complex -- GeoJSON importer) | Plots page | No | 516 |
| DeleteParcelaDialog | `src/components/parcelas/DeleteParcelaDialog.tsx` | `open, onClose, parcelaId, parcelaNombre` | PlotDetail page | No | 75 |
| UpgradeModal (parcelas) | `src/components/parcelas/UpgradeModal.tsx` | `open, onClose, currentPlanLabel, currentParcelas, maxParcelas, currentPlan?` | Plots, Pricing pages | No | 155 |

---

## Pricing Components

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| AddonCard | `src/components/pricing/AddonCard.tsx` | `addon, formatPrice, onContactClick?` | **ORPHANED** | No | 106 |
| CompareTable | `src/components/pricing/CompareTable.tsx` | (none) | Pricing page | No | 80 |
| FAQ | `src/components/pricing/FAQ.tsx` | (none) | Pricing page | No | 23 |
| HectareSelector | `src/components/pricing/HectareSelector.tsx` | `value, onChange` | Pricing page | No | 33 |
| PlanCard | `src/components/pricing/PlanCard.tsx` | `plan, billingPeriod, index, horizontal?` | Pricing page | No | 267 |
| PremiumServicesSection | `src/components/pricing/PremiumServicesSection.tsx` | (none) | **ORPHANED** | No | 58 |
| PriceToggle | `src/components/pricing/PriceToggle.tsx` | `value, onChange` | PlanCard, Pricing page | No | 34 |
| ROICalculator | `src/components/pricing/ROICalculator.tsx` | `hectareTier` | Pricing page | No | 51 |
| SensorKitsSection | `src/components/pricing/SensorKitsSection.tsx` | (none) | **ORPHANED** | No | 38 |
| UpgradeModal (pricing) | `src/components/pricing/UpgradeModal.tsx` | (dialog for plan upgrade) | Plots, Pricing pages | No | 170 |

---

## Remote-Sensing Components

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| SatelliteOverlayMap | `src/components/remote-sensing/SatelliteOverlayMap.tsx` | `geojson?, overlayUrl?, overlayBounds?, ndviGridUrl?, pixelGrid?, indice?, opacity?` | MapaSatelitalBlock, SeccionMapa, SeccionMapaMultiespectral, Dashboard, PlotDetail, RemoteSensing pages | No | 473 |

---

## Reporte (Report) Components

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| AnimatedNumber | `src/components/reporte/AnimatedNumber.tsx` | `value, decimals?, suffix?, className?` | SeccionEstadisticas, SeccionIndice | No | 25 |
| BlockSection | `src/components/reporte/BlockSection.tsx` | `children, index, totalSections, fullBleed?, className?, id?, variant?` | ReportePublico page | No | 72 |
| ProgressIndicator | `src/components/reporte/ProgressIndicator.tsx` | `sections: SectionMeta[]` | ReportePublico page | No | 238 |
| ReporteFooter | `src/components/reporte/ReporteFooter.tsx` | `fecha?, progress?` | ReporteEditor, ReportePublico pages | No | 66 |
| ScrollSection | `src/components/reporte/ScrollSection.tsx` | `height?, children: (progress) => ReactNode, className?, fullBleed?, id?` | **ORPHANED** | No | 47 |
| SectionSelector | `src/components/reporte/SectionSelector.tsx` | `onSelect, onClose, subtle?` | ReporteEditor page | No | 57 |
| SeccionCTA | `src/components/reporte/SeccionCTA.tsx` | `contenido: { texto?, url?, estilo? }, progress?` | ReporteEditor, ReportePublico | No | 126 |
| SeccionEstadisticas | `src/components/reporte/SeccionEstadisticas.tsx` | `contenido: { stats?, titulo? }, progress?` | ReporteEditor, ReportePublico | No | 199 |
| SeccionGrafica | `src/components/reporte/SeccionGrafica.tsx` | `contenido: { datos?, indices?, caption? }, progress?` | ReporteEditor, ReportePublico | No | 181 |
| SeccionImagen | `src/components/reporte/SeccionImagen.tsx` | `contenido: { url?, caption?, alt?, imagenes? }, progress?` | ReporteEditor, ReportePublico | No | 192 |
| SeccionIndice | `src/components/reporte/SeccionIndice.tsx` | `contenido: { indices?, parcela_nombre? }, progress?` | ReporteEditor, ReportePublico | No | 195 |
| SeccionMapa | `src/components/reporte/SeccionMapa.tsx` | `contenido: { geojson?, overlay_url?, parcela_id?, indice?, caption? }, progress?` | ReporteEditor, ReportePublico | No | 124 |
| SeccionMapaMultiespectral | `src/components/reporte/SeccionMapaMultiespectral.tsx` | `contenido: { geojson?, parcela_id?, indices? }, progress?` | ReportePublico | No | 322 |
| SeccionPortada | `src/components/reporte/SeccionPortada.tsx` | `contenido: { ... }, progress?` | ReporteEditor, ReportePublico | No | 327 |
| SeccionPronostico | `src/components/reporte/SeccionPronostico.tsx` | `contenido: { datos?, titulo?, climaDisponible? }, progress?` | ReportePublico | No | 325 |
| SeccionRecomendaciones | `src/components/reporte/SeccionRecomendaciones.tsx` | `contenido: { recomendaciones?, titulo? }, progress?` | ReportePublico | No | 181 |
| SeccionSeparador | `src/components/reporte/SeccionSeparador.tsx` | `contenido: { estilo? }, progress?` | ReporteEditor, ReportePublico | No | 36 |
| SeccionTexto | `src/components/reporte/SeccionTexto.tsx` | `contenido: { markdown? }, progress?` | ReporteEditor, ReportePublico | No | 108 |
| SeccionZonas | `src/components/reporte/SeccionZonas.tsx` | `contenido: { zonas?, titulo? }, progress?` | ReportePublico | No | 190 |

---

## Tasks Components

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| CreateTaskModal | `src/components/tasks/CreateTaskModal.tsx` | `open, onOpenChange` | Tasks page | No | 156 |

---

## UI Components (Custom / Project-Specific)

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| AnimatedSection | `src/components/ui/AnimatedSection.tsx` | `children, variant?, delay?, className?` | CompareTable, PlanCard, PremiumServicesSection, ROICalculator, SensorKitsSection, About, Contact, Pricing pages | No | 64 |
| CounterNumber | `src/components/ui/CounterNumber.tsx` | `value, suffix?, prefix?, decimals?, duration?, className?` | About page | No | 46 |
| GlassCard | `src/components/ui/GlassCard.tsx` | `children, className?, variant?, hoverGlow?, onClick?` | PhotoDiagnosis, PlotContext, WhatsAppPanel | No (hard-coded rgba colors) | 48 |
| GlassSurface | `src/components/ui/GlassSurface.tsx` | `children?, width?, height?, borderRadius?, blur?, ...` (SVG filter component) | SeccionMapaMultiespectral | No | 355 |
| GlowButton | `src/components/ui/GlowButton.tsx` | `children, className?, variant?, size?, onClick?, disabled?, type?` | PublicHeader, About, Contact pages | No | 47 |
| LoadingOverlay | `src/components/ui/loading-overlay.tsx` | (none) | **ORPHANED** | No | 9 |
| ParcelaMap | `src/components/ui/ParcelaMap.tsx` | `geojson?, height?, interactive?, showControls?, fitPadding?, className?` (forwardRef) | Dashboard, PlotDetail pages | No | 142 |
| ParcelaMapDraw | `src/components/ui/ParcelaMapDraw.tsx` | `onPolygonCreated, onMultiFeatureDetected?, initialGeoJSON?, height?, className?` | **ORPHANED** | No | 240 |
| SectionHeading | `src/components/ui/SectionHeading.tsx` | `badge?, title, subtitle?, className?, align?` | Pricing page | No | 31 |
| UpgradeLock | `src/components/ui/UpgradeLock.tsx` | `requiredPlan, currentPlan, feature, children` | **ORPHANED** | No | 50 |
| weather-icons | `src/components/ui/weather-icons.tsx` | `size?, className?` (exports: SunIcon, MoonIcon, CloudIcon, etc.) | WeatherCard | No | 252 |

---

## Root-Level Components

| Component | File | Key Props | Importers | Uses Theme | LOC |
|---|---|---|---|---|---|
| AuthDialog | `src/components/AuthDialog.tsx` | `open: boolean` | **ORPHANED** (was likely used in a previous routing setup) | No | 244 |
| GenerarReporteButton | `src/components/GenerarReporteButton.tsx` | `parcelaId, parcelaNombre?, variant?` | Integrations page | No | 83 |
| ProtectedRoute | `src/components/ProtectedRoute.tsx` | `children: ReactNode` | App.tsx | No | 27 |
| ScrollToTop | `src/components/ScrollToTop.tsx` | (none) | App.tsx | No | 15 |

---

## shadcn/ui Primitives (36 components)

These are standard shadcn/ui components in `src/components/ui/`. They follow the shadcn convention and use CSS variables for theming. Not individually audited for custom changes.

`accordion`, `alert-dialog`, `alert`, `aspect-ratio`, `avatar`, `badge`, `button`, `calendar`, `card`, `chart`, `checkbox`, `collapsible`, `dialog`, `drawer`, `dropdown-menu`, `form`, `hover-card`, `input`, `label`, `popover`, `scroll-area`, `select`, `separator`, `sheet`, `sidebar`, `skeleton`, `slider`, `sonner`, `switch`, `table`, `tabs`, `textarea`, `toast`, `toaster`, `toggle`, `tooltip`, `use-toast` (hook)

Total LOC: ~2,595

---

## Issues Found

### 1. Orphaned Components (0 external imports -- 18 total)

| Component | Path | Recommendation |
|---|---|---|
| AchievementToast | `gamificacion/` | Wire into GamificacionContext or remove |
| CampoCompanion | `gamificacion/` | Was a floating companion widget -- wire in or remove |
| GameHUD | `gamificacion/` | Superseded by Header's built-in stats bar -- remove |
| AlertDetailDrawer | `alerts/` | Was the original alert drawer -- likely replaced; verify and remove |
| MapDrawer | `onboarding/` | Map drawing in onboarding now handled inline by OnboardingStep2 -- remove |
| AnimatedMetric | `dashboard/` | Legacy dashboard -- remove |
| BarChartCard | `dashboard/` | Legacy dashboard -- remove |
| DashboardSection | `dashboard/` | Legacy dashboard -- remove |
| GaugeChart | `dashboard/` | Legacy dashboard -- remove |
| MetricCard | `dashboard/` | Legacy dashboard -- remove |
| RangeSelector | `dashboard/` | Legacy dashboard -- remove |
| TrendLineChart | `dashboard/` | Legacy dashboard -- remove |
| BlockSelector | `dashboard-modular/` | Superseded by InsertDivider -- remove |
| DashboardViewTabs | `dashboard-modular/` | Superseded by Vista tabs in ModularDashboard -- remove |
| AddonCard | `pricing/` | Not used in Pricing page -- wire in or remove |
| PremiumServicesSection | `pricing/` | Not imported by Pricing page -- wire in or remove |
| SensorKitsSection | `pricing/` | Not imported by Pricing page -- wire in or remove |
| ScrollSection | `reporte/` | Replaced by BlockSection -- remove |
| LoadingOverlay | `ui/` | Not used anywhere -- remove |
| ParcelaMapDraw | `ui/` | AddEditParcelaModal uses inline Leaflet draw instead -- remove |
| UpgradeLock | `ui/` | Not used anywhere -- remove |
| AuthDialog | root | Not imported by any file -- remove or re-wire to Auth page |

### 2. Duplicate Component Names

| Name | Location 1 | Location 2 | Notes |
|---|---|---|---|
| UpgradeModal | `src/components/parcelas/UpgradeModal.tsx` | `src/components/pricing/UpgradeModal.tsx` | Different components but same name. `parcelas/` shows plan limit reached; `pricing/` shows plan upgrade dialog. Rename one for clarity. |

### 3. Theme Adoption Gaps

**Critical:** Only the layout shell (AppLayout, LeftSidebar, BottomNav, RightSidebar) uses the `getTheme`/`ThemeColors` system. All gamification components use **hard-coded inline colors** (e.g., `#1B2B36`, `#58CC02`, `rgba(255,75,75,0.12)`) that will not adapt to dark/light mode switching. The MissionCard explicitly uses the Duolingo dark palette (`#1B2B36`), which will look wrong in light mode.

**Recommendation:** Either:
- (a) Convert gamification components to accept `ThemeColors` as a prop (like BottomNav/LeftSidebar), or
- (b) Define dark/light CSS variables for gamification colors and use Tailwind classes instead of inline styles.

### 4. Legacy Dashboard Directory

The entire `src/components/dashboard/` directory (8 components, ~645 LOC) is largely orphaned. Only `WeatherCard` is still actively used. The modular dashboard (`dashboard-modular/`) has replaced it. The 6 orphaned files in `dashboard/` can be safely deleted.
