# Registry: Custom Hooks

> Generated 2026-03-30 by Agent 0B (Registry Hooks)

## Summary

| Metric | Value |
|---|---|
| Total hook files | 35 (34 in `src/hooks/` + 1 re-export in `src/components/ui/`) |
| Total lines of code | 4,181 |
| Functional hooks (1+ consumer) | 33 |
| Orphaned hooks (0 consumers) | 1 (`useGenerarMemoriaAI`) |
| Supabase tables touched | 20 |
| Circular dependencies | None detected |

### Hook-to-hook dependency graph (internal)

```
useNarrativa -> useProgresion, useEventosNarrativos, useMisiones, useLogros
useAlertasSatelitales -> useParcelas, useAnalisisSatelital, usePlan
useCampoAI -> useAnalisisSatelital, useAlertas
useGenerarMemoriaAI -> useGenerarReporte (helper fns only)
useGridCombinado -> useAnalisisSatelital (type import only)
```

No circular chains exist.

---

## Detailed Hook Registry

### 1. useIsMobile

| Field | Value |
|---|---|
| File | `src/hooks/use-mobile.tsx` |
| Lines | 19 |
| Supabase tables | None |
| Returns | `boolean` (true when viewport < 768px) |
| Consumers (4) | `AppLayout.tsx`, `Header.tsx`, `CampoAI.tsx`, `sidebar.tsx` |
| Status | Functional |

---

### 2. useToast / toast

| Field | Value |
|---|---|
| File | `src/hooks/use-toast.ts` |
| Lines | 186 |
| Supabase tables | None |
| Returns | `{ toasts, toast(), dismiss() }` |
| Re-exported from | `src/components/ui/use-toast.ts` (3 lines, barrel) |
| Consumers (15) | `Tienda.tsx`, `Contact.tsx`, `ModularDashboard.tsx`, `Alerts.tsx`, `GamificacionContext.tsx`, `TareasBlock.tsx`, `AlertasBlock.tsx`, `CreateTaskModal.tsx`, `Tasks.tsx`, `Profile.tsx`, `BulkImportModal.tsx`, `AddEditParcelaModal.tsx`, `Settings.tsx`, `toaster.tsx`, `DeleteParcelaDialog.tsx` |
| Status | Functional |

---

### 3. useAlertas

| Field | Value |
|---|---|
| File | `src/hooks/useAlertas.ts` |
| Lines | 90 |
| Supabase tables | `alertas` (read + update) |
| Returns | `{ alertas, alertasActivas, alertasResueltas, isLoading, acknowledgeAlerta }` |
| Consumers (14) | `PerfilHub.tsx`, `Explorar.tsx`, `MiCampoHoy.tsx`, `AlertBriefingCard.tsx`, `Header.tsx`, `Alerts.tsx`, `AlertasBlock.tsx`, `Dashboard.tsx`, `PlotContext.tsx`, `QuadrantMap.tsx`, `PlotDetail.tsx`, `Reports.tsx`, `WeatherCard.tsx`, `AlertDetailDrawer.tsx` + internal use by `useCampoAI` |
| Status | Functional |

---

### 4. useAlertasSatelitales

| Field | Value |
|---|---|
| File | `src/hooks/useAlertasSatelitales.ts` |
| Lines | 266 |
| Supabase tables | None directly (derives from `useParcelas`, `useAnalisisSatelital`, `usePlan`) |
| Returns | `{ alertas, grouped, uniqueParcelasConAlerta, isLoading }` |
| Also exports | `groupAlertsByParcela()`, `getRecomendacionDia()`, `getWeatherSatRecommendation()`, interfaces `AlertaSatelital`, `AlertaGrouped` |
| Internal deps | `useParcelas`, `useAnalisisMultipleParcelas`, `usePlan` |
| Consumers (2) | `Dashboard.tsx`, `WeatherCard.tsx` |
| Status | Functional |

---

### 5. useAnalisisSatelital / useAnalisisMultipleParcelas

| Field | Value |
|---|---|
| File | `src/hooks/useAnalisisSatelital.ts` |
| Lines | 78 |
| Supabase tables | `analisis_satelital` (read) |
| Returns (`useAnalisisSatelital`) | `{ analisis[], ultimo, anterior, isLoading }` |
| Returns (`useAnalisisMultipleParcelas`) | `{ data: Record<parcelaId, AnalisisSatelital>, isLoading }` |
| Consumers (18+) | `SaludPlantaBlock.tsx`, `RemoteSensing.tsx`, `Dashboard.tsx`, `PlotContext.tsx`, `SeccionMapa.tsx`, `SeccionMapaMultiespectral.tsx`, `ReporteEditor.tsx`, `MapaSatelitalBlock.tsx`, `PlotDetail.tsx`, `Reports.tsx`, `GraficaTemporalBlock.tsx`, `IndicesResumenBlock.tsx`, `WeatherBlock.tsx`, `Plots.tsx`, + internal use by `useCampoAI`, `useAlertasSatelitales`, `useGenerarReporte`, `useGenerarMemoriaAI`, `useGridCombinado` |
| Status | Functional -- most-imported data hook |

---

### 6. useAutomatizaciones

| Field | Value |
|---|---|
| File | `src/hooks/useAutomatizaciones.ts` |
| Lines | 138 |
| Supabase tables | `automatizaciones` (CRUD) |
| Returns | `{ automatizaciones, isLoading, createAutomatizacion, updateAutomatizacion, deleteAutomatizacion, seedDemoAutomatizaciones }` |
| Consumers (1) | `Automations.tsx` |
| Status | Functional |

---

### 7. useBloquesDashboard

| Field | Value |
|---|---|
| File | `src/hooks/useBloquesDashboard.ts` |
| Lines | 202 |
| Supabase tables | `bloques_dashboard` (CRUD + reorder) |
| Returns | `{ bloques, isLoading, addBloque, insertBloqueAt, updateBloque, removeBloque, seedDefaultBloques, reorderBloques }` |
| Consumers (1) | `ModularDashboard.tsx` |
| Status | Functional |

---

### 8. useCampoAI

| Field | Value |
|---|---|
| File | `src/hooks/useCampoAI.ts` |
| Lines | 125 |
| Supabase tables | None directly (calls Edge Function `campo-ai-chat`, uploads to Storage bucket `diagnosticos`) |
| Internal deps | `useAnalisisSatelital`, `useAlertas` |
| Returns | `{ messages, send(), sendImage(), isLoading }` |
| Consumers (2) | `PhotoDiagnosis.tsx`, `ChatPanel.tsx` |
| Status | Functional |

---

### 9. useDatosIntegracion (+ typed wrappers)

| Field | Value |
|---|---|
| File | `src/hooks/useDatosIntegracion.ts` |
| Lines | 234 |
| Supabase tables | `datos_integracion` (read) |
| Exported hooks | `useDatosIntegracion`, `useDatosClimaInvernadero`, `useDatosGPS`, `useDatosProduccionLeche`, `useDatosSuelo` |
| Returns (core) | `{ data: DatoIntegracion[], isLoading }` |
| Returns (typed) | Adds typed value fields: `ultimo`, `serie`, `ultimaPosicion`, `rutaDelDia`, etc. |
| Consumers (4) | `GpsTractoresBlock.tsx`, `ProduccionLecheBlock.tsx`, `ClimaInvernaderoBlock.tsx`, `SueloBlock.tsx` |
| Status | Functional |

---

### 10. useEconomia

| Field | Value |
|---|---|
| File | `src/hooks/useEconomia.ts` |
| Lines | 128 |
| Supabase tables | `economia_usuario` (read + upsert + update) |
| Returns | `{ economia, isLoading, canSpin, initEconomia, updateEconomia, spendCorazones, gainCorazones, gainMonedas, spendMonedas, activateEscudo, markRuletaUsed }` |
| Consumers (10) | `Tienda.tsx`, `AppLayout.tsx`, `RightSidebar.tsx`, `PerfilHub.tsx`, `MisionesHub.tsx`, `MiCampoHoy.tsx`, `Header.tsx`, `Alerts.tsx`, `GamificacionContext.tsx`, `GameHUD.tsx` |
| Status | Functional |

---

### 11. useEventosNarrativos

| Field | Value |
|---|---|
| File | `src/hooks/useEventosNarrativos.ts` |
| Lines | 77 |
| Supabase tables | `eventos_narrativos` (read + insert + update) |
| Returns | `{ eventos, noLeidos, isLoading, crearEvento, marcarLeido, marcarTodosLeidos }` |
| Consumers (2+1) | `GamificacionContext.tsx`, `NarrativaBlock.tsx`, + internal use by `useNarrativa` |
| Status | Functional |

---

### 12. useGenerarMemoriaAI

| Field | Value |
|---|---|
| File | `src/hooks/useGenerarMemoriaAI.ts` |
| Lines | 268 |
| Supabase tables | `parcelas` (read), `analisis_satelital` (read), `alertas` (read), `vistas` (insert), `reporte_secciones` (insert) + Edge Function `generate-narrativa` |
| Returns | `useMutation` returning `{ shareToken, vistaId }` |
| Consumers | **0 -- ORPHANED** |
| Status | ORPHANED -- never imported by any component or page |
| Notes | AI-powered report generation variant. Likely superseded or not yet wired. |

---

### 13. useGenerarReporte

| Field | Value |
|---|---|
| File | `src/hooks/useGenerarReporte.ts` |
| Lines | 535 |
| Supabase tables | `parcelas` (read), `analisis_satelital` (read), `alertas` (read), `vistas` (insert), `reporte_secciones` (insert) |
| Returns | `useMutation` returning `{ shareToken, vistaId }` |
| Also exports | Helper functions: `getValue()`, `getZonas()`, `generateZonasTendencia()`, `generatePronostico()`, `generateRecomendaciones()` |
| Consumers (2+1) | `RemoteSensing.tsx`, `GenerarReporteButton.tsx`, + internal use by `useGenerarMemoriaAI` |
| Status | Functional -- largest hook file (535 LOC) |

---

### 14. useGridCombinado / useIndexOverlayUrl

| Field | Value |
|---|---|
| File | `src/hooks/useGridCombinado.ts` |
| Lines | 191 |
| Supabase tables | None (reads from Supabase Storage bucket `analisis-satelital`) |
| Returns (`useGridCombinado`) | `{ data: GridCombinado \| null, isLoading }` |
| Returns (`useIndexOverlayUrl`) | `{ url: string \| null, isLoading, bounds }` |
| Also exports | `fetchGridFromStorage()` |
| Consumers (7) | `RemoteSensing.tsx`, `Dashboard.tsx`, `SeccionMapa.tsx`, `SeccionMapaMultiespectral.tsx`, `ReporteEditor.tsx`, `MapaSatelitalBlock.tsx`, `PlotDetail.tsx` |
| Status | Functional |

---

### 15. useHistorial

| Field | Value |
|---|---|
| File | `src/hooks/useHistorial.ts` |
| Lines | 55 |
| Supabase tables | `historial` (read + insert) |
| Returns | `{ events, isLoading, addEvent }` |
| Consumers (1) | `DecisionHistory.tsx` |
| Status | Functional |

---

### 16. useInView

| Field | Value |
|---|---|
| File | `src/hooks/useInView.ts` |
| Lines | 32 |
| Supabase tables | None |
| Returns | `[ref, visible: boolean]` (IntersectionObserver, fires once) |
| Consumers (1) | `BlockSection.tsx` |
| Status | Functional |

---

### 17. useIntegraciones (multi-hook file)

| Field | Value |
|---|---|
| File | `src/hooks/useIntegraciones.ts` |
| Lines | 140 |
| Supabase tables | `integraciones` (read), `integraciones_usuario` (CRUD) |
| Exported hooks | `useIntegracionesCatalogo`, `useIntegracionesUsuario`, `useActivarIntegracion`, `useDesactivarIntegracion`, `useHasIntegracion` |
| Consumers (6) | `GpsTractoresBlock.tsx`, `Integrations.tsx`, `ProduccionLecheBlock.tsx`, `ClimaInvernaderoBlock.tsx`, `IntegrationConfigModal.tsx`, `SueloBlock.tsx` |
| Status | Functional |

---

### 18. useKeyboardShortcuts

| Field | Value |
|---|---|
| File | `src/hooks/useKeyboardShortcuts.ts` |
| Lines | 50 |
| Supabase tables | None |
| Returns | `void` (registers global keyboard handlers) |
| Shortcuts | `/` = focus search, `g+d` = dashboard, `g+p` = plots, `g+s` = integrations, `g+r` = remote sensing, `g+a` = automations, `g+t` = tasks |
| Consumers (1) | `Dashboard.tsx` |
| Status | Functional |

---

### 19. useLogros

| Field | Value |
|---|---|
| File | `src/hooks/useLogros.ts` |
| Lines | 75 |
| Supabase tables | `logros_definicion` (read), `logros_usuario` (read + insert) |
| Returns | `{ logros: LogroCompleto[], desbloqueados, isLoading, unlockLogro }` |
| Consumers (4+1) | `Logros.tsx`, `MisionesHub.tsx`, `GamificacionContext.tsx`, `ProgresionBlock.tsx`, + internal use by `useNarrativa` |
| Status | Functional |

---

### 20. useMinijuegos

| Field | Value |
|---|---|
| File | `src/hooks/useMinijuegos.ts` |
| Lines | 53 |
| Supabase tables | `minijuego_resultado` (insert) |
| Returns | `{ mapAlertToGame(), calculateReward(), saveResult }` |
| Consumers (2) | `AlertBriefingCard.tsx`, `Alerts.tsx` |
| Status | Functional |

---

### 21. useMisiones

| Field | Value |
|---|---|
| File | `src/hooks/useMisiones.ts` |
| Lines | 119 |
| Supabase tables | `misiones_definicion` (read), `misiones_usuario` (read + insert + update) + Edge Function `assign-daily-missions` |
| Returns | `{ misiones, diarias, semanales, isLoading, completarMision, updateProgreso, assignMissions }` |
| Consumers (9+1) | `RightSidebar.tsx`, `MisionesHub.tsx`, `MiCampoHoy.tsx`, `Alerts.tsx`, `GamificacionContext.tsx`, `TareasBlock.tsx`, `AlertasBlock.tsx`, `Tasks.tsx`, `MisionesBlock.tsx`, + internal use by `useNarrativa` |
| Status | Functional |

---

### 22. useNarrativa

| Field | Value |
|---|---|
| File | `src/hooks/useNarrativa.ts` |
| Lines | 45 |
| Supabase tables | None directly (composes `useProgresion`, `useEventosNarrativos`, `useMisiones`, `useLogros`) |
| Returns | `{ greeting, streakMessage, companionMessage, nivel, xp, progress, toNext, racha, rachaMax, eventosRecientes, noLeidos, misionesActivas, diariasCompletas, diariasTotal, semanalesCompletas, semanalesTotal, logrosDesbloqueados, logrosTotal }` |
| Consumers (11) | `Leaderboard.tsx`, `Logros.tsx`, `AppLayout.tsx`, `RightSidebar.tsx`, `PerfilHub.tsx`, `MisionesHub.tsx`, `MiCampoHoy.tsx`, `Header.tsx`, `ModularDashboard.tsx`, `GameHUD.tsx`, `ProgresionBlock.tsx` |
| Status | Functional -- central gamification narrative aggregator |

---

### 23. useNominatim

| Field | Value |
|---|---|
| File | `src/hooks/useNominatim.ts` |
| Lines | 95 |
| Supabase tables | None (calls OpenStreetMap Nominatim API) |
| Returns | `{ suggestions, isSearching, reverseGeocode(), forwardGeocode(), clearSuggestions() }` |
| Consumers (1) | `OnboardingStep2.tsx` |
| Status | Functional |

---

### 24. useParcelas

| Field | Value |
|---|---|
| File | `src/hooks/useParcelas.ts` |
| Lines | 92 |
| Supabase tables | `parcelas` (CRUD) |
| Returns | `{ parcelas, isLoading, createParcela, updateParcela, deleteParcela }` |
| Consumers (31) | Most-consumed hook. Used across virtually all pages and many dashboard blocks. Key consumers: `Dashboard.tsx`, `PlotDetail.tsx`, `RemoteSensing.tsx`, `ModularDashboard.tsx`, `Alerts.tsx`, `Tasks.tsx`, `Reports.tsx`, `Plots.tsx`, `Integrations.tsx`, `Automations.tsx`, `Finances.tsx`, `Onboarding.tsx`, `VistaCompartida.tsx`, plus multiple blocks and modals. + internal use by `useAlertasSatelitales`. |
| Status | Functional -- most-consumed hook in the project |

---

### 25. usePlan

| Field | Value |
|---|---|
| File | `src/hooks/usePlan.ts` |
| Lines | 72 |
| Supabase tables | None (reads from `useAuth().profile.plan`) |
| Returns | `{ plan, planLabel, canAccessNDMI, canAccessEVI, canAccessTermico, canAccessPredicciones, maxHistorialMeses }` |
| Also exports | `getNextPlan()`, `PLAN_LABELS`, type `PlanType` |
| Consumers (12+1) | `Pricing.tsx`, `Auth.tsx`, `RemoteSensing.tsx`, `Profile.tsx`, `Dashboard.tsx`, `Reports.tsx`, `WeatherBlock.tsx`, `Plots.tsx`, `UpgradeLock.tsx`, `UpgradeModal.tsx` (x2), `PlanCard.tsx`, + internal use by `useAlertasSatelitales` |
| Status | Functional |

---

### 26. useProfile

| Field | Value |
|---|---|
| File | `src/hooks/useProfile.ts` |
| Lines | 68 |
| Supabase tables | `profiles` (read + update) |
| Returns | `{ profile, isLoading, updateProfile }` |
| Consumers (5) | `ModularDashboard.tsx`, `Profile.tsx`, `Dashboard.tsx`, `PlotDetail.tsx`, `Settings.tsx` |
| Status | Functional |

---

### 27. useProgresion

| Field | Value |
|---|---|
| File | `src/hooks/useProgresion.ts` |
| Lines | 124 |
| Supabase tables | `progresion_usuario` (read + upsert) |
| Returns | `{ progresion, isLoading, initProgresion, awardXP, updateStreak }` |
| Consumers (1+1) | `GamificacionContext.tsx`, + internal use by `useNarrativa` |
| Status | Functional |

---

### 28. useReporteNarrativo (multi-hook file)

| Field | Value |
|---|---|
| File | `src/hooks/useReporteNarrativo.ts` |
| Lines | 166 |
| Supabase tables | `reporte_secciones` (CRUD + reorder) |
| Exported hooks | `useReporteSecciones`, `useAgregarSeccion`, `useActualizarSeccion`, `useEliminarSeccion`, `useReordenarSecciones`, `useSeccionesCompartidas` |
| Consumers (2) | `ReportePublico.tsx`, `ReporteEditor.tsx` |
| Status | Functional |

---

### 29. useScrollProgress

| Field | Value |
|---|---|
| File | `src/hooks/useScrollProgress.ts` |
| Lines | 54 |
| Supabase tables | None |
| Returns | `number` (0-1 scroll progress for a section) |
| Consumers (1) | `ScrollSection.tsx` |
| Status | Functional |

---

### 30. useSensores

| Field | Value |
|---|---|
| File | `src/hooks/useSensores.ts` |
| Lines | 31 |
| Supabase tables | `sensores` (read) |
| Returns | `{ data: Sensor[], isLoading }` |
| Consumers (2) | `Dashboard.tsx`, `Reports.tsx` |
| Status | Functional |

---

### 31. useTablaClasificacion

| Field | Value |
|---|---|
| File | `src/hooks/useTablaClasificacion.ts` |
| Lines | 24 |
| Supabase tables | `tabla_clasificacion` (read) |
| Returns | `{ ranking, isLoading }` |
| Consumers (3) | `Leaderboard.tsx`, `RightSidebar.tsx`, `MiCampoHoy.tsx` |
| Status | Functional |

---

### 32. useTareas

| Field | Value |
|---|---|
| File | `src/hooks/useTareas.ts` |
| Lines | 79 |
| Supabase tables | `tareas` (read + insert + update) |
| Returns | `{ tareas, isLoading, createTarea, updateTarea }` |
| Consumers (3) | `TareasBlock.tsx`, `CreateTaskModal.tsx`, `Tasks.tsx` |
| Status | Functional |

---

### 33. useTienda

| Field | Value |
|---|---|
| File | `src/hooks/useTienda.ts` |
| Lines | 63 |
| Supabase tables | `tienda_items` (read), `compras_usuario` (read + insert) |
| Returns | `{ items, itemsDisponibles, itemsComprados, compradosIds, isLoading, comprar }` |
| Consumers (1) | `Tienda.tsx` |
| Status | Functional |

---

### 34. useVistas (multi-hook file)

| Field | Value |
|---|---|
| File | `src/hooks/useVistas.ts` |
| Lines | 204 |
| Supabase tables | `vistas` (CRUD + reorder + duplicate), `bloques_dashboard` (read + insert for duplicate) |
| Exported hooks | `useVistas`, `useVistaCompartida`, `useBloquesCompartidos` |
| Consumers (6) | `ModularDashboard.tsx`, `RemoteSensing.tsx`, `ReportePublico.tsx`, `DashboardRouter.tsx`, `ReporteEditor.tsx`, `VistaCompartida.tsx` |
| Status | Functional |

---

## Supabase Tables Summary

| Table | Hooks that access it | Operations |
|---|---|---|
| `alertas` | useAlertas, useGenerarReporte, useGenerarMemoriaAI | R/U |
| `analisis_satelital` | useAnalisisSatelital, useGenerarReporte, useGenerarMemoriaAI | R |
| `automatizaciones` | useAutomatizaciones | CRUD |
| `bloques_dashboard` | useBloquesDashboard, useVistas (duplicate) | CRUD |
| `compras_usuario` | useTienda | R/C |
| `datos_integracion` | useDatosIntegracion | R |
| `economia_usuario` | useEconomia | R/U/Upsert |
| `eventos_narrativos` | useEventosNarrativos | R/C/U |
| `historial` | useHistorial | R/C |
| `integraciones` | useIntegraciones | R |
| `integraciones_usuario` | useIntegraciones | CRUD |
| `logros_definicion` | useLogros | R |
| `logros_usuario` | useLogros | R/C |
| `minijuego_resultado` | useMinijuegos | C |
| `misiones_definicion` | useMisiones | R |
| `misiones_usuario` | useMisiones | R/C/U |
| `parcelas` | useParcelas, useGenerarReporte, useGenerarMemoriaAI | CRUD |
| `profiles` | useProfile | R/U |
| `progresion_usuario` | useProgresion | R/Upsert |
| `reporte_secciones` | useReporteNarrativo, useGenerarReporte, useGenerarMemoriaAI | CRUD |
| `sensores` | useSensores | R |
| `tabla_clasificacion` | useTablaClasificacion | R |
| `tareas` | useTareas | R/C/U |
| `tienda_items` | useTienda | R |
| `vistas` | useVistas, useGenerarReporte, useGenerarMemoriaAI | CRUD |

Legend: R = Read, C = Create, U = Update, D = Delete

### Edge Functions called by hooks

| Edge Function | Hook |
|---|---|
| `campo-ai-chat` | useCampoAI |
| `assign-daily-missions` | useMisiones |
| `generate-narrativa` | useGenerarMemoriaAI |

### Storage buckets used by hooks

| Bucket | Hook |
|---|---|
| `analisis-satelital` | useGridCombinado, useGenerarReporte, useGenerarMemoriaAI |
| `diagnosticos` | useCampoAI |

---

## Issues Found

### 1. Orphaned hook: `useGenerarMemoriaAI`

- **File:** `src/hooks/useGenerarMemoriaAI.ts` (268 lines)
- **Problem:** Exported but never imported by any component or page.
- **Analysis:** This is an AI-enhanced variant of `useGenerarReporte` that calls the `generate-narrativa` Edge Function. It was likely created as a next iteration but never wired into the UI. It does import helpers from `useGenerarReporte`, so the dependency is one-directional and not circular.
- **Recommendation:** Either wire it into a "Generate AI Memoria" button or remove it to reduce dead code.

### 2. Low-consumer hooks (single consumer)

The following hooks each have only 1 consumer. They may be candidates for inlining if their functionality is not expected to be reused:

| Hook | Single Consumer |
|---|---|
| `useAutomatizaciones` | `Automations.tsx` |
| `useBloquesDashboard` | `ModularDashboard.tsx` |
| `useHistorial` | `DecisionHistory.tsx` |
| `useInView` | `BlockSection.tsx` |
| `useKeyboardShortcuts` | `Dashboard.tsx` |
| `useNominatim` | `OnboardingStep2.tsx` |
| `useScrollProgress` | `ScrollSection.tsx` |
| `useTienda` | `Tienda.tsx` |

Note: Single-consumer hooks are not necessarily a problem -- they provide good separation of concerns. This is listed for awareness only.

### 3. No broken imports detected

All hook imports resolve to existing files. No dangling references found.

### 4. No circular dependencies detected

The hook-to-hook dependency graph is a DAG (directed acyclic graph). The deepest chain is:
```
useNarrativa -> useProgresion -> (Supabase)
useNarrativa -> useMisiones -> (Supabase)
useNarrativa -> useLogros -> (Supabase)
useNarrativa -> useEventosNarrativos -> (Supabase)
```
