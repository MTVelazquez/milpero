# SmartGrow Micro-Interactions

> 20 micro-interactions that make the Guardian del Campo experience feel alive.
>
> Animation library: **Framer Motion** (already in use).
> Tokens: All durations from `ANIMATION`, easings from `EASING`, press effects from `BUTTON_PRESS` in `src/lib/tokens.ts`.
> Rule: Every animation must have a `prefers-reduced-motion: reduce` fallback.

---

## Token Reference (Quick Access)

```ts
ANIMATION.fast        = 200ms
ANIMATION.normal      = 500ms
ANIMATION.celebration = 1000ms

EASING.default        = cubic-bezier(0.16, 1, 0.3, 1)
EASING.springBouncy   = { type: 'spring', stiffness: 300, damping: 15 }
EASING.springSnappy   = { type: 'spring', stiffness: 400, damping: 25 }

BUTTON_PRESS          = { y: 5, boxShadow: '0 0px 0 transparent' }
```

---

## 1. Pull-to-Refresh — PlantaGuardiana Watering

**Trigger**: User pulls down on the MiCampoHoy screen (touch) or clicks a refresh button (desktop).

**Animation**:
1. As the user pulls down, PlantaGuardiana appears from the top, descending into view.
2. A watering can icon tilts and pours water droplets onto the plant.
3. Water droplets are 3-4 small blue circles (`BRAND.blue`) that fall with gravity and splash on contact.
4. PlantaGuardiana shakes happily (2-3 oscillations).
5. On release, content refreshes and the plant slides back up out of view.

**Duration**: Pull phase is user-controlled. Release animation: `ANIMATION.normal` (500ms).
**Easing**: `EASING.springBouncy` for the plant bounce, `EASING.default` for droplets.
**Reduced-motion fallback**: Simple spinner icon replaces the entire animation. No plant, no droplets.

---

## 2. Skeleton Loaders — Card Shapes

**Trigger**: Any card or data section is loading (network request pending).

**Animation**:
1. Skeleton shapes match the exact dimensions of the content they replace:
   - Stat cards: rounded rectangle matching `DIMENSIONS.borderRadius` (16px), height of the card.
   - Chart areas: full-width rectangle with rounded corners.
   - Avatar circles: circle matching avatar size (`DIMENSIONS.avatarLeaderboardRow` = 36px, etc.).
   - Text lines: thin rounded rectangles (8px height) at 60%, 80%, 40% width to simulate text variation.
2. Shimmer gradient sweeps left-to-right continuously.
   - Dark mode: gradient from `DARK.card` (#1B2B36) through `DARK.border` (#233845) back to `DARK.card`.
   - Light mode: gradient from `LIGHT.border` (#E2E8F0) through `#F8FAFC` back to `LIGHT.border`.
3. Shimmer cycle: 1500ms per sweep.

**Duration**: Shimmer loops until data arrives. Fade-out on data load: `ANIMATION.fast` (200ms).
**Easing**: Linear for shimmer sweep. `EASING.default` for fade-out.
**Reduced-motion fallback**: Static gray rectangles (no shimmer). Content fades in when ready.

---

## 3. Button Press — 3D Effect

**Trigger**: User presses any primary or secondary button.

**Animation**:
1. Button has a `SHADOWS.button` (`0 5px 0`) bottom shadow in the button's shadow color (from `BRAND_SHADOWS`).
2. On press (`whileTap`), the button translates down by `BUTTON_PRESS.y` (5px) and the shadow collapses to `BUTTON_PRESS.boxShadow` (`0 0px 0 transparent`).
3. This creates a physical "push into the surface" effect, identical to Duolingo's buttons.
4. On release, the button springs back up.

**Duration**: Press: instant (frame-perfect). Release: `ANIMATION.fast` (200ms).
**Easing**: `EASING.springSnappy` for the release bounce-back.
**Reduced-motion fallback**: Opacity change to 0.7 on press instead of movement. No shadow manipulation.

### Framer Motion Code

```tsx
<motion.button
  whileTap={BUTTON_PRESS}
  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
  style={{ boxShadow: `${SHADOWS.button} ${BRAND_SHADOWS.green}` }}
>
  {children}
</motion.button>
```

---

## 4. Toast Slide-In

**Trigger**: System event — XP gain, achievement unlock, error, info notification.

**Animation**:
1. Toast appears from the top of the screen, sliding down from `y: -100` to `y: 0`.
2. Left side: icon (checkmark for success in `BRAND.green`, warning for error in `BRAND.red`, info in `BRAND.blue`, trophy for achievement in `BRAND.gold`).
3. Icon scales from 0.5 to 1.0 with a slight overshoot.
4. Text fades in 100ms after the slide completes.
5. Auto-dismiss after 3 seconds: slides back up to `y: -100` and fades to `opacity: 0`.
6. User can swipe up to dismiss early.

**Duration**: Enter: `ANIMATION.fast` (200ms). Visible: 3000ms. Exit: `ANIMATION.fast` (200ms).
**Easing**: Enter: `EASING.springSnappy`. Exit: `EASING.default`.
**Reduced-motion fallback**: No slide. Toast appears instantly (`opacity: 0` to `1`), disappears instantly.

---

## 5. Tab Switch — Underline Animation

**Trigger**: User taps a tab in any tab bar (Misiones daily/weekly, Logros categories, etc.).

**Animation**:
1. The active tab underline (3px height, `BRAND.green` color, `borderRadiusPill`) slides horizontally from the previously active tab to the new one.
2. The underline width morphs to match the new tab's text width.
3. Simultaneously, the old tab text fades from `DARK.text`/`LIGHT.text` to `DARK.textSecondary`/`LIGHT.textSecondary`, and the new tab text does the reverse.

**Duration**: `ANIMATION.fast` (200ms).
**Easing**: `EASING.springSnappy`.
**Reduced-motion fallback**: Instant switch, no sliding underline. Colors change immediately.

### Implementation

Use Framer Motion `layoutId="tab-underline"` on the underline element so it automatically animates between positions.

---

## 6. Card Expand/Collapse

**Trigger**: User taps an expandable card (alert detail, mission detail, achievement detail).

**Animation**:
1. Card height animates from collapsed (showing title + summary) to expanded (showing full content).
2. Chevron icon rotates 180 degrees.
3. Expanded content fades in with a slight upward slide (`y: 8` to `y: 0`).
4. Card shadow transitions from `SHADOWS.cardSubtle` to `SHADOWS.cardHover`.

**Duration**: Expand: `ANIMATION.fast` (200ms). Collapse: `ANIMATION.fast` (200ms).
**Easing**: `EASING.default`.
**Reduced-motion fallback**: Instant expand/collapse. No height animation. Content appears immediately.

### Implementation

Use `AnimatePresence` + `motion.div` with `layout` prop for smooth height transitions.

---

## 7. Number Counter Animation

**Trigger**: Any stat number updates — XP total, coin balance, streak count, NDVI value, alert count.

**Animation**:
1. The old number "rolls" to the new number, counting through intermediate values.
2. For increases: text briefly flashes `BRAND.green` then returns to theme text color.
3. For decreases: text briefly flashes `BRAND.red` then returns.
4. A small `+N` or `-N` badge floats upward from the number and fades out (like RPG damage numbers).

**Duration**: Counter roll: `ANIMATION.normal` (500ms). Floating badge: `ANIMATION.normal` (500ms) then fade.
**Easing**: Counter: `EASING.default`. Floating badge: `EASING.default` for movement, linear for opacity fade.
**Reduced-motion fallback**: Number updates instantly. No rolling, no floating badge. Brief color flash only.

### Implementation

Use a custom `useCountUp` hook with `requestAnimationFrame`. Floating badge via `motion.span` with `animate={{ y: -20, opacity: 0 }}`.

---

## 8. Progress Bar Fill with Glow

**Trigger**: Progress bar value updates — XP bar, mission progress, crop growth progress.

**Animation**:
1. Bar fills from its previous width to the new width.
2. The leading edge of the fill has a bright white glow (8px wide, 60% opacity) that travels with the fill edge.
3. When the bar reaches 100%, a brief pulse of light sweeps across the entire bar left-to-right.
4. Bar color: `BRAND.green` for XP, `BRAND.blue` for missions, `BRAND.orange` for streaks.
5. Bar height: `DIMENSIONS.progressBarHeight` (8px), border-radius: pill.

**Duration**: Fill: `ANIMATION.normal` (500ms). 100% pulse: `ANIMATION.fast` (200ms).
**Easing**: Fill: `EASING.default`. Pulse: linear.
**Reduced-motion fallback**: Bar updates width instantly. No glow, no pulse.

---

## 9. Badge Unlock with Particles

**Trigger**: User unlocks a new achievement (Logros).

**Animation**:
1. Screen dims slightly (overlay at 20% opacity).
2. Badge appears at center, starting at `scale: 0` and growing to `scale: 1` with a bounce overshoot to `scale: 1.15` then settling.
3. At peak scale, 12-16 particle dots explode outward from the badge center in a radial burst. Particle colors match the badge rarity tier: `RARITY.common` (gray), `RARITY.uncommon` (green), `RARITY.rare` (blue), `RARITY.epic` (purple), `RARITY.legendary` (gold).
4. Particles have random velocities, slight gravity, and fade to `opacity: 0` at their endpoint.
5. Badge shadow pulses once with `SHADOWS.cardHover`.
6. Achievement name text fades in below the badge.
7. "Logro desbloqueado" label appears above.
8. CTA button ("Ver logros") fades in last.

**Duration**: Total sequence: `ANIMATION.celebration` (1000ms). Badge scale: 400ms. Particles: 600ms. Text fade: 200ms.
**Easing**: Badge: `EASING.springBouncy`. Particles: `EASING.default` for outward motion.
**Reduced-motion fallback**: Badge appears at full size immediately. No particles. Text appears instantly. Overlay still dims.

---

## 10. Swipe to Dismiss Alert

**Trigger**: User swipes horizontally on an alert card in the Alerts screen.

**Animation**:
1. Card follows the user's finger/cursor horizontally.
2. As the card moves past 30% of screen width, background turns green-tinted (`BRAND.green` at 10%) and a checkmark icon fades in behind the card.
3. If released past 50% threshold: card accelerates off-screen, height collapses to 0, and the list re-flows.
4. If released before 50%: card springs back to center.
5. Haptic feedback on threshold crossing (if available via `navigator.vibrate`).

**Duration**: Snap-back: `ANIMATION.fast` (200ms). Dismiss: `ANIMATION.fast` (200ms). Height collapse: `ANIMATION.fast` (200ms).
**Easing**: Snap-back: `EASING.springBouncy`. Dismiss: `EASING.default`.
**Reduced-motion fallback**: No swipe. Show a dismiss button instead. Button tap removes card with instant height collapse.

---

## 11. PlantaGuardiana Emotion Transition

**Trigger**: PlantaGuardiana's emotion state changes (e.g., `neutral` to `excited` after XP gain).

**Animation**:
1. Plant body does a brief squash-and-stretch: scales to `(1.1, 0.9)` then `(0.95, 1.05)` then `(1.0, 1.0)`.
2. Eyes/face morph to the new expression over 300ms.
3. Emotion-specific particles: hearts for `happy`, ZZZs for `sleeping`, sweat drops for `worried`, stars for `excited`, sparkles for `celebrating`.
4. Particles follow the same radial burst pattern as badge unlock but smaller (6-8 particles).

**Duration**: Squash-stretch: `ANIMATION.fast` (200ms). Face morph: 300ms. Particles: `ANIMATION.normal` (500ms).
**Easing**: `EASING.springBouncy`.
**Reduced-motion fallback**: Face changes immediately. No squash-stretch. No particles.

---

## 12. Daily Mission Card Appear

**Trigger**: Missions list loads or new daily missions are assigned at midnight.

**Animation**:
1. Each mission card slides in from the right (`x: 40` to `x: 0`) and fades in (`opacity: 0` to `1`).
2. Cards are staggered: 80ms delay between each card.
3. The mission icon inside each card does a small rotation (0 to 360 degrees) as it enters.
4. If a mission is marked "NEW", a green dot pulses twice.

**Duration**: Per card: `ANIMATION.fast` (200ms). Icon rotation: `ANIMATION.normal` (500ms). Stagger: 80ms.
**Easing**: Cards: `EASING.springSnappy`. Icon: `EASING.default`.
**Reduced-motion fallback**: All cards appear immediately. No stagger, no slide, no rotation.

---

## 13. Coin Collect Animation

**Trigger**: User earns coins (mission complete, mini-game reward, daily spin).

**Animation**:
1. A coin icon (`BRAND.gold` #FFC800 circle with "$" or coin symbol) spawns at the source location (e.g., the completed mission card).
2. Coin arcs upward in a parabolic trajectory toward the coin counter in the GameHUD.
3. As it reaches the counter, it shrinks to 0 and the counter does the Number Counter Animation (#7).
4. Trail: faint gold sparkle trail behind the coin.
5. For multiple coins: 2-5 coins spawn with slightly randomized trajectories, staggered by 50ms.

**Duration**: Arc trajectory: `ANIMATION.normal` (500ms). Stagger: 50ms per coin.
**Easing**: `EASING.default` for the arc.
**Reduced-motion fallback**: No flying coin. Counter updates directly with the Number Counter fallback.

---

## 14. XP Bar Fill + Level Up Flash

**Trigger**: XP gained causes the XP bar in GameHUD to fill.

**Animation**:
1. XP bar fills using Progress Bar Fill with Glow (#8).
2. If the bar reaches 100% (level up):
   a. Bar flashes white twice.
   b. Bar resets to 0 and immediately begins filling to the overflow amount.
   c. Level number does a scale bounce (`1.0` to `1.3` to `1.0`).
   d. `LevelUpCelebration` modal triggers.

**Duration**: Bar fill: `ANIMATION.normal` (500ms). Flash: `ANIMATION.fast` (200ms) x2. Level bounce: `ANIMATION.fast` (200ms).
**Easing**: `EASING.springBouncy` for the level bounce.
**Reduced-motion fallback**: Bar fills instantly. No flash. Level number changes immediately.

---

## 15. Streak Flame Grow

**Trigger**: User completes their daily action, incrementing the streak counter.

**Animation**:
1. Streak flame icon (`BRAND.orange`) scales up from `1.0` to `1.4` then back to `1.0`.
2. At peak scale, 4-6 tiny ember particles float upward and fade out.
3. The streak number does the Number Counter Animation (#7).
4. At milestone streaks (7, 30, 100), the flame turns briefly from orange to `BRAND.gold` and the ember count doubles.

**Duration**: Scale: `ANIMATION.fast` (200ms). Embers: `ANIMATION.normal` (500ms).
**Easing**: `EASING.springBouncy`.
**Reduced-motion fallback**: Number updates immediately. No flame scale. No embers.

---

## 16. Heart Loss Shake

**Trigger**: User loses a heart (wrong answer in a mini-game).

**Animation**:
1. Heart icon in GameHUD turns from `BRAND.red` to gray (`DARK.textMuted` / `LIGHT.textMuted`).
2. The heart shrinks from `scale: 1.0` to `0` and a small crack line appears.
3. The GameHUD row shakes horizontally (3 oscillations, 3px amplitude).
4. Remaining hearts briefly glow brighter then return to normal.

**Duration**: Heart shrink: `ANIMATION.fast` (200ms). Shake: `ANIMATION.fast` (200ms). Glow: `ANIMATION.fast` (200ms).
**Easing**: Shake: `EASING.springSnappy`. Shrink: `EASING.default`.
**Reduced-motion fallback**: Heart turns gray immediately. No shake, no glow.

---

## 17. Daily Spin Wheel

**Trigger**: User taps the spin button on `RuletaDiaria`.

**Animation**:
1. Wheel begins spinning fast (multiple full rotations).
2. Gradually decelerates over the duration.
3. Lands on the winning segment.
4. Winning segment flashes 3 times with a white overlay.
5. Reward flies out of the wheel toward the relevant counter (coins to coin counter, XP to XP bar).
6. PlantaGuardiana reacts with excitement emotion.

**Duration**: Spin: `ANIMATION.celebration` (1000ms) + 500ms deceleration = 1500ms total. Flash: 300ms.
**Easing**: Deceleration: custom cubic-bezier(0.0, 0.0, 0.2, 1) (ease-out).
**Reduced-motion fallback**: Wheel does not spin. Winning segment is highlighted immediately. Reward appears directly in counter.

---

## 18. Navigation Page Transition

**Trigger**: User navigates between main screens (via BottomNav or sidebar).

**Animation**:
1. Outgoing page fades out and slides slightly in the direction of navigation (left if going forward, right if going back).
2. Incoming page fades in and slides from the opposite direction.
3. BottomNav icons: the active icon scales up from `1.0` to `1.2` and back to `1.0`, while the previously active icon scales down.

**Duration**: Page transition: `ANIMATION.fast` (200ms). Icon scale: `ANIMATION.fast` (200ms).
**Easing**: `EASING.default` for pages. `EASING.springSnappy` for icons.
**Reduced-motion fallback**: Instant page swap. No slide or fade. Icon highlight changes immediately.

### Implementation

Use `AnimatePresence` wrapping the route outlet. Detect navigation direction from route index.

---

## 19. Mini-Game Timer Pulse

**Trigger**: Mini-game timer reaches the last 10 seconds.

**Animation**:
1. Timer text color transitions from `DARK.text`/`LIGHT.text` to `BRAND.red`.
2. Timer text pulses in scale: `1.0` to `1.1` to `1.0`, once per second.
3. At 5 seconds: pulse frequency doubles (twice per second).
4. At 0: timer text does a final scale to `1.3` and fades to `opacity: 0.5`.
5. Optional: subtle screen edge vignette in `BRAND.red` at 5% opacity during last 5 seconds.

**Duration**: Each pulse: `ANIMATION.fast` (200ms). Vignette fade-in: `ANIMATION.normal` (500ms).
**Easing**: `EASING.springSnappy` for pulses.
**Reduced-motion fallback**: Timer changes color to red at 10 seconds. No pulsing. No vignette.

---

## 20. Leaderboard Position Change

**Trigger**: Leaderboard data refreshes and the user's position has changed.

**Animation**:
1. User's row is highlighted with a subtle background pulse (theme card color to `BRAND.green` at 10% and back).
2. If position improved: a small green arrow slides up next to the rank number, and the row slides upward to its new position in the list.
3. If position dropped: a small red arrow slides down, and the row slides downward.
4. Other affected rows smoothly re-order around the user's row.
5. The rank number does the Number Counter Animation (#7).

**Duration**: Row slide: `ANIMATION.normal` (500ms). Arrow appear: `ANIMATION.fast` (200ms). Background pulse: `ANIMATION.normal` (500ms).
**Easing**: Row movement: `EASING.springSnappy`. Background: `EASING.default`.
**Reduced-motion fallback**: Rows re-order instantly. Arrow appears without slide. Number changes immediately.

### Implementation

Use Framer Motion `layout` prop on each leaderboard row for automatic re-ordering animation.

---

## Implementation Checklist

### Global Setup

1. Create a `useReducedMotion()` hook that reads `window.matchMedia('(prefers-reduced-motion: reduce)')`.
2. Create an `AnimationProvider` context that exposes `{ shouldAnimate: boolean }` to all components.
3. All Framer Motion `animate` props should be conditionally set: if `!shouldAnimate`, set to the final state directly.
4. Ensure all durations reference the `ANIMATION` tokens — never hardcode millisecond values.
5. Ensure all easings reference the `EASING` tokens.

### Testing

- Test every interaction with `prefers-reduced-motion: reduce` enabled in browser dev tools.
- Test on low-end Android devices (target: Redmi 9C or equivalent) — animations must not cause frame drops below 30fps.
- Test with screen readers to ensure animations do not interfere with focus management.
