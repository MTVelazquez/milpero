# SmartGrow Empty States

> Every screen that can be empty has a designed empty state.
> Each uses PlantaGuardiana in a specific emotional pose with contextual messaging.
>
> Design tokens: `src/lib/tokens.ts`.
> All text is in Spanish (the app's primary language).
> Illustrations are PlantaGuardiana in vector SVG, rendered at 120x120px on mobile and 160x160px on desktop.

---

## General Rules

| Rule | Value |
|------|-------|
| Container | Centered vertically and horizontally within the scrollable area |
| Max width | 320px on mobile, 400px on desktop |
| Illustration size | 120px mobile, 160px desktop |
| Headline | `TYPOGRAPHY.heading` (20px / 800), `DARK.text` / `LIGHT.text` |
| Body text | `TYPOGRAPHY.body` (16px / 600), `DARK.textSecondary` / `LIGHT.textSecondary`, max 2 lines |
| CTA button | Primary button style, `BRAND.green` bg, `BRAND_SHADOWS.green` 3D shadow, `BUTTON_PRESS` whileTap, `DIMENSIONS.buttonPrimary` height (52px) |
| Spacing | `SPACING.xl` (24px) between illustration and headline, `SPACING.md` (12px) between headline and body, `SPACING.lg` (16px) between body and CTA |
| Animation | PlantaGuardiana has a subtle idle animation (gentle breathing scale 1.0–1.02, 3s loop). On CTA hover, plant reacts with excitement. |
| Dark/Light | Illustration adapts line colors to theme. Text colors swap per theme. CTA stays `BRAND.green` in both. |
| Reduced motion | No idle breathing. Static illustration. |

---

## 1. MiCampoHoy — No Parcels Registered

**When**: User has zero parcelas in the database.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Curious** — tilted head, wide eyes, one leaf pointing upward like a question mark |
| Illustration description | PlantaGuardiana sits in a small empty pot, looking around curiously. Behind it, a dotted outline of a field with a "+" icon in the center. Soft earth tones in the background. |
| Headline | "Tu campo te espera" |
| Body text | "Registra tu primera parcela para que tu Guardiana pueda empezar a cuidarla." |
| CTA button text | "Registrar parcela" |
| CTA destination | `/parcelas/nueva` (new parcel creation flow) |

---

## 2. MiCampoHoy — Parcels Exist But No Sensor Data

**When**: User has parcels but no sensors are connected and no satellite data has been fetched yet.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Hopeful** — looking upward, small smile, leaves slightly open as if waiting for sun |
| Illustration description | PlantaGuardiana stands in a field with small green sprouts. A satellite icon floats above with a dotted line connecting to the ground. Signal waves emanate from the satellite. |
| Headline | "Conectando con tu campo" |
| Body text | "Tus datos satelitales se actualizan cada semana. Tu primera lectura llegara pronto." |
| CTA button text | "Ver mis parcelas" |
| CTA destination | `/parcelas` |

---

## 3. Misiones — No Missions Available

**When**: All daily missions are completed, or it is between reset windows and no missions are assigned.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Sleeping** — eyes closed, small "ZZZ" bubbles floating up, one leaf curled like a blanket |
| Illustration description | PlantaGuardiana sleeps peacefully on a crescent moon. Stars twinkle softly around it. A small clock icon shows the time until next mission reset. |
| Headline | "Misiones completadas" |
| Body text | "Descansa, Guardian. Manana a las 6:00 AM tendras nuevas misiones esperandote." |
| CTA button text | "Explorar academia" |
| CTA destination | `/explorar` |

---

## 4. Misiones — First Time (No Missions Ever)

**When**: User is brand new and the `assign-daily-missions` edge function hasn't run yet.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Excited** — bouncing slightly, eyes wide with sparkles, leaves spread open |
| Illustration description | PlantaGuardiana holds a tiny scroll/mission paper. Three floating mission icons (checkmark, water drop, magnifying glass) orbit around it. Morning light rays in the background. |
| Headline | "Tu primera mision llega pronto" |
| Body text | "Cada dia recibiras 3 misiones para proteger tu campo. Tu primera ronda esta en camino." |
| CTA button text | "Ir a mi campo" |
| CTA destination | `/mi-campo` |

---

## 5. Alerts — No Active Alerts

**When**: All alerts have been resolved or no alerts have ever been generated.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Happy/Peaceful** — closed-eye smile, both leaves relaxed downward, a small heart floats above |
| Illustration description | PlantaGuardiana sits in a lush green field under a clear blue sky. A shield icon with a checkmark hovers nearby. Small flowers bloom around the base. Everything signals "all is well." |
| Headline | "Todo tranquilo en tu campo" |
| Body text | "No hay alertas activas. Tu Guardiana esta feliz porque tu campo esta protegido." |
| CTA button text | "Revisar historial" |
| CTA destination | `/alerts?tab=historial` |

---

## 6. Alerts — No Alerts Ever (New User)

**When**: User is new and has no alert history at all.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Watchful** — standing tall, one leaf raised like a hand shielding eyes, scanning the horizon |
| Illustration description | PlantaGuardiana stands on a small hill, looking out over a field. A pair of binoculars icon sits nearby. Dotted sensor signal arcs spread from sensors in the ground upward. |
| Headline | "Tu Guardian esta vigilando" |
| Body text | "Cuando tus sensores o satelites detecten algo, las alertas apareciran aqui." |
| CTA button text | "Conocer tipos de alerta" |
| CTA destination | `/explorar?section=alertas` |

---

## 7. Logros — No Achievements Unlocked

**When**: User has zero unlocked achievements.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Determined** — slight frown of concentration, leaves flexed upward like fists, a fire in the eyes |
| Illustration description | PlantaGuardiana stands before a wall of locked badge outlines (gray rounded squares with lock icons). One badge at the bottom-left glows faintly, almost ready to unlock. An arrow points from PlantaGuardiana to the glowing badge. |
| Headline | "Tu primer logro te espera" |
| Body text | "Completa tu primera mision para desbloquear tu primer logro. Cada logro cuenta tu historia como Guardian." |
| CTA button text | "Ver misiones" |
| CTA destination | `/misiones` |

---

## 8. Leaderboard — Not Enough Users

**When**: The user's league has fewer than 5 participants, making the leaderboard feel empty.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Waving** — one leaf raised high waving, big friendly smile, eyes looking outward |
| Illustration description | PlantaGuardiana stands on a small podium (1st place), but the 2nd and 3rd place podiums are empty with dotted outlines of other plants. A megaphone icon floats nearby. Confetti is paused mid-air, waiting. |
| Headline | "Tu liga necesita mas guardianes" |
| Body text | "Invita a vecinos y amigos agricultores para competir en la tabla de clasificacion semanal." |
| CTA button text | "Invitar agricultores" |
| CTA destination | Share sheet / invite flow (native share API) |

---

## 9. Leaderboard — User Not Yet in a League

**When**: User hasn't reached Day 7 yet, so leagues are still locked.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Curious/Eager** — leaning forward, eyes looking at a trophy icon, reaching one leaf toward it |
| Illustration description | PlantaGuardiana peers through a window/portal at a trophy and leaderboard table on the other side. A progress bar below shows "Dia X / 7" with the Guardian Circle label. The window has a golden frame. |
| Headline | "Las ligas se desbloquean el Dia 7" |
| Body text | "Sigue patrullando tu campo. En pocos dias entraras al Circulo de Guardianes y competiras con otros." |
| CTA button text | "Continuar patrulla" |
| CTA destination | `/mi-campo` |

---

## 10. Tienda — No Coins

**When**: User has zero coins and cannot purchase anything.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Sheepish** — small embarrassed smile, leaves pulled in close like empty pockets turned out, a single coin icon with "0" above the head |
| Illustration description | PlantaGuardiana stands in front of a shop window showing cosmetic items (hats, accessories, skins) behind glass. Its leaf-pockets are turned inside out. A trail of dotted coins leads from the missions icon back to the shop. |
| Headline | "Tu bolsillo esta vacio" |
| Body text | "Completa misiones y minijuegos para ganar monedas. Cada mision completada te acerca a tu proximo accesorio." |
| CTA button text | "Ir a misiones" |
| CTA destination | `/misiones` |

---

## 11. Tienda — Items Purchased / Nothing New

**When**: User has purchased all available items or there is nothing new in the shop rotation.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Proud/Satisfied** — wearing one of its purchased cosmetics, confident pose, one leaf on hip |
| Illustration description | PlantaGuardiana is decked out in its cosmetics, standing confidently. A "SOLD OUT" banner hangs across empty shop shelves. A clock icon indicates when new items will arrive. |
| Headline | "Ya tienes todo lo disponible" |
| Body text | "Nuevos articulos llegan cada semana. Sigue acumulando monedas para estar listo." |
| CTA button text | "Ver mi coleccion" |
| CTA destination | `/perfil?tab=cosmetics` |

---

## 12. Timeline / NarrativeFeed — No Events

**When**: The narrative event feed is empty (new user, no actions recorded yet).

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Just Sprouted** — tiny seedling form, barely above the soil, one tiny leaf, big curious eyes looking up |
| Illustration description | A tiny seedling PlantaGuardiana peeks out of soil. Above it, a blank scroll/timeline unfurls upward with dotted placeholder entries. The first entry spot glows softly, ready to be filled. A quill pen hovers nearby. |
| Headline | "Tu historia como Guardian empieza hoy" |
| Body text | "Cada accion que tomes se registrara aqui. Tu linea de tiempo contara la historia de tu campo." |
| CTA button text | "Hacer mi primera patrulla" |
| CTA destination | `/mi-campo` |

---

## 13. Explorar / Academia — No Progress

**When**: User hasn't started any learning path nodes.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Student** — wearing a tiny graduation cap, holding a small book, attentive posture |
| Illustration description | PlantaGuardiana sits at a tiny school desk. A winding learning path stretches out behind it with colorful node circles (green, blue, purple) leading into the distance. The first node pulses with a "START" label. |
| Headline | "La Academia del Guardian" |
| Body text | "Aprende sobre suelo, riego, plagas y cosecha jugando. Cada leccion te hace un mejor Guardian." |
| CTA button text | "Comenzar primera leccion" |
| CTA destination | `/explorar?node=1` |

---

## 14. Mini-Games — No Active Alert to Play

**When**: User navigates to mini-games but there are no alerts triggering game suggestions.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Playful** — one leaf raised like a game controller, mischievous grin, bouncing slightly |
| Illustration description | PlantaGuardiana juggles three mini-game icons (water drop for Riego, bug for Plaga, stethoscope for Diagnostico). A "PLAY" button glows below. Casual, fun atmosphere with confetti dots. |
| Headline | "Practica tus habilidades" |
| Body text | "No hay alertas activas, pero puedes practicar cualquier minijuego para ganar XP y monedas." |
| CTA button text | "Jugar Trivia Agricola" |
| CTA destination | `/minijuegos/trivia` |

---

## 15. Profile / PerfilHub — No Activity Yet

**When**: User profile has no stats, no completed missions, no history.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Newborn** — round seed shape with tiny eyes, just cracked open, one micro-leaf emerging |
| Illustration description | A seed is cracking open, revealing PlantaGuardiana's eyes for the first time. A nameplate below reads "Guardian Novato". Stat boxes around it show "0" with upward arrows suggesting they will grow. |
| Headline | "Tu perfil de Guardian" |
| Body text | "A medida que cuides tu campo, tus estadisticas, logros y nivel de Guardian creceran aqui." |
| CTA button text | "Empezar primera mision" |
| CTA destination | `/misiones` |

---

## 16. Search Results — No Matches

**When**: User searches for something (parcels, alerts, missions) and gets zero results.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Confused** — tilted head, one eye squinted, a question mark floats above, leaf scratching head |
| Illustration description | PlantaGuardiana holds a magnifying glass, looking at an empty space. Dotted outlines suggest where results would appear. A small shrug gesture. |
| Headline | "No encontramos resultados" |
| Body text | "Intenta con otros terminos o revisa los filtros. Tu Guardiana sigue buscando." |
| CTA button text | "Limpiar busqueda" |
| CTA destination | Clear search field (in-page action, no navigation) |

---

## 17. Notifications — No Notifications

**When**: Notification center is empty.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Zen** — meditating pose, eyes closed peacefully, leaves folded, small aura glow |
| Illustration description | PlantaGuardiana sits cross-legged (if a plant can) in a meditation pose. A bell icon above has a small checkmark. Peaceful waves radiate outward. |
| Headline | "Sin notificaciones" |
| Body text | "Estas al dia con todo. Tu Guardiana esta en paz." |
| CTA button text | "Volver al campo" |
| CTA destination | `/mi-campo` |

---

## 18. Financial Summary — No Financial Data

**When**: User has no income or expense records.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Calculating** — wearing tiny glasses, holding an abacus or calculator, studious expression |
| Illustration description | PlantaGuardiana sits at a desk with a calculator and blank ledger. Coin stacks of various sizes are drawn as dotted outlines waiting to be filled. A growth chart arrow points upward. |
| Headline | "Registra tus primeros gastos" |
| Body text | "Lleva el control de ingresos y gastos de tu campo para ver tu rentabilidad mes a mes." |
| CTA button text | "Agregar registro" |
| CTA destination | `/finances/nuevo` |

---

## 19. Satellite / Remote Sensing — No Imagery Available

**When**: No satellite passes have captured the user's parcels yet, or imagery is processing.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Stargazing** — looking straight up at the sky, wide eyes full of wonder, one leaf pointing at a star |
| Illustration description | PlantaGuardiana stands in a field at twilight, looking up at a satellite passing overhead. Dotted scan lines descend from the satellite toward the ground but haven't reached the field yet. Stars twinkle. |
| Headline | "Esperando imagenes del satelite" |
| Body text | "Las imagenes satelitales se actualizan cada 5-7 dias. Tu primera captura llegara pronto." |
| CTA button text | "Ver estado de parcelas" |
| CTA destination | `/parcelas` |

---

## 20. Error State — Generic Data Fetch Failure

**When**: Any screen fails to load data due to network error or server error.

| Attribute | Value |
|-----------|-------|
| PlantaGuardiana emotion | **Worried** — furrowed brow, sweat drop, leaves drooping slightly, holding a broken cable/signal icon |
| Illustration description | PlantaGuardiana looks worried, holding a disconnected cable. A cloud icon above has a red X. Lightning bolts (small, decorative) suggest connectivity issues. The overall tone is gentle concern, not alarm. |
| Headline | "Algo salio mal" |
| Body text | "No pudimos cargar los datos. Revisa tu conexion a internet e intenta de nuevo." |
| CTA button text | "Reintentar" |
| CTA destination | In-page retry action (calls the failed fetch again) |

---

## Implementation Notes

### Shared EmptyState Component

```tsx
interface EmptyStateProps {
  emotion: PlantaEmotion;
  illustration: React.ReactNode;  // SVG component
  headline: string;
  body: string;
  ctaText: string;
  ctaAction: () => void;          // navigation or in-page action
  ctaVariant?: 'primary' | 'secondary';
}
```

Create a single `<EmptyState>` component that:

1. Centers content vertically using flexbox.
2. Renders the illustration at the correct responsive size.
3. Applies the spacing rules from the General Rules table.
4. Uses `BUTTON_PRESS` on the CTA for the 3D press effect.
5. Supports both dark and light themes via `getTokenTheme()`.
6. Passes the `emotion` prop to PlantaGuardiana for the correct facial expression and idle animation.
7. Respects `prefers-reduced-motion` for the idle breathing animation.

### Illustration Assets

Each empty state requires a unique PlantaGuardiana pose. These should be created as individual SVG components that accept a `theme` prop to swap line/fill colors between dark and light mode. Store in `src/components/illustrations/empty-states/`.
