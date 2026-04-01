# SmartGrow Animation Specification

> Agent X12 -- Lottie Animation Designer
> Date: 2026-03-31
> Source tokens: `src/lib/tokens.ts` (ANIMATION, EASING, BRAND, DARK/LIGHT)
> Source context: `docs/MASTER_PLAN.md` Section 7 (Animation Tokens) + Section 3 (Retention Stack)

---

## Token Reference (quick lookup)

```
DURATIONS:
  ANIMATION.fast         = 200ms    (feedback: press, toggle, hover)
  ANIMATION.normal       = 500ms    (satisfaction: progress fill, state change)
  ANIMATION.celebration  = 1000ms   (celebration: level up, achievement, confetti)

EASING:
  EASING.default         = cubic-bezier(0.16, 1, 0.3, 1)
  EASING.springBouncy    = { type: "spring", stiffness: 300, damping: 15 }
  EASING.springSnappy    = { type: "spring", stiffness: 400, damping: 25 }

RULES:
  - Never use linear easing.
  - Never exceed 3s for continuous (infinite) animations.
  - Infinite animations allowed ONLY for: streak fire, progress shine, plant idle.
  - Everything else plays once.
```

---

## 1. Level Up Celebration

**Trigger:** User accumulates enough XP to advance to the next level.

### Duration
- Total sequence: `1000ms` (ANIMATION.celebration)
- Confetti burst phase: 0ms--600ms
- Number counter roll phase: 200ms--700ms
- PlantaGuardiana dance phase: 400ms--1000ms

### Easing
- Confetti particles: `EASING.springBouncy` (stiffness 300, damping 15) for initial burst; gravity-based fall after peak.
- Number counter: `EASING.default` cubic-bezier(0.16, 1, 0.3, 1).
- PlantaGuardiana dance: `EASING.springBouncy` for bouncy energy.

### Keyframes

**Confetti burst:**
- Start: 20--40 particles spawn at center of level badge, scale 0, opacity 1.
- Middle (300ms): Particles radiate outward in a 360-degree pattern, scale 1, random rotation 0--360deg. Radius expands to 120px.
- End (600ms): Particles continue outward, opacity fades to 0, y increases (gravity pull). Radius reaches 200px.
- Particle shapes: circles (4px), rectangles (3x8px), stars (6px). Random assignment.

**Number counter:**
- Start: Old level number displayed. Scale 1.
- Middle (350ms): Number blurs vertically (motion blur effect), rolls through intermediate digits. Scale pulses to 1.3.
- End (700ms): New level number sharp. Scale settles to 1.0 via spring. Glow ring pulses once.

**PlantaGuardiana dance:**
- Start: Normal idle position.
- 450ms: Y translate -8px (jump up), rotate 5deg.
- 600ms: Y translate 0, rotate -5deg (bounce land).
- 750ms: Y translate -4px, rotate 3deg (smaller bounce).
- 1000ms: Return to idle, transition to `celebrando` emotion state.

### Colors
- Confetti particles: `BRAND.green` (#58CC02), `BRAND.blue` (#1CB0F6), `BRAND.gold` (#FFC800), `BRAND.purple` (#A855F7), `BRAND.pink` (#FF86D0). Random per particle.
- Number glow ring: `BRAND.gold` (#FFC800) at 50% opacity.
- Background overlay: `DARK.bg` (#131F24) at 80% opacity (dark mode) or `LIGHT.bg` (#F0F3F5) at 80% (light mode).

### Size / Position
- Full-screen overlay. Confetti origin: center of level badge element.
- Number counter: centered, font size `SPECIAL_TEXT.levelDisplay.size` (36px), weight 800.
- PlantaGuardiana: centered below number, size `DIMENSIONS.avatarProfileHero` (80px).

### Sound Timing
- 0ms: Burst SFX (short ascending chime, 300ms duration).
- 200ms: Counter tick SFX (rapid soft clicks for 500ms).
- 700ms: Completion chime (triumphant two-note, 300ms).

### Reduced Motion Fallback
- No confetti, no counter roll, no dance.
- Instant number change with a single 200ms opacity crossfade (old number fades out, new fades in).
- Static "Level Up!" text appears for 2s then fades.

### Implementation
- **Framer Motion** for confetti particles (AnimatePresence + motion.div array), number counter (animate), PlantaGuardiana dance (animate).
- Confetti uses `Array(30).map()` with randomized initial velocities via `springBouncy`.
- Overlay uses `motion.div` with `initial={{ opacity: 0 }}` / `animate={{ opacity: 1 }}`.

---

## 2. Coin Collect

**Trigger:** User earns coins from any action (mission complete, daily spin, shop refund).

### Duration
- Coin flight: `500ms` (ANIMATION.normal).
- Counter bump: `200ms` (ANIMATION.fast).

### Easing
- Coin flight path: `EASING.default` cubic-bezier(0.16, 1, 0.3, 1). Arc trajectory.
- Counter bump: `EASING.springSnappy` (stiffness 400, damping 25).

### Keyframes

**Coin flight:**
- Start: Coin icon appears at the source element position. Scale 1, opacity 1.
- Middle (250ms): Coin follows a parabolic arc (bezier curve upward then toward wallet). Scale 0.7. Coin rotates on Y-axis 0--360deg (3D flip effect).
- End (500ms): Coin arrives at wallet/coin counter position in the HUD. Scale 0.3, opacity 0 (absorbed into counter).

**Counter bump:**
- Start (at coin arrival, 500ms): Counter text at scale 1.
- Peak (600ms): Counter scale 1.2, color flashes `BRAND.gold` (#FFC800).
- End (700ms): Counter scale 1.0, color returns to normal text color.
- Number value increments at the 500ms mark (when coin arrives).

### Colors
- Coin: `BRAND.gold` (#FFC800) fill, `BRAND_SHADOWS.gold` (#D4A800) shadow/edge.
- Counter flash: `BRAND.gold` (#FFC800).
- Coin trail (optional): `BRAND.gold` at 30% opacity, 2px wide, fades over 200ms.

### Size / Position
- Coin: 24px diameter (`DIMENSIONS.iconMd`) at source, shrinks to 16px at destination.
- Flight path: Absolute positioning. Source = bounding rect of trigger element. Destination = bounding rect of coin counter in header/HUD.
- Arc peak: midpoint X between source and destination, Y = min(sourceY, destY) - 40px.

### Sound Timing
- 0ms: Coin pop SFX (short metallic "ting", 100ms).
- 500ms: Counter clink SFX (cash register tap, 100ms).

### Reduced Motion Fallback
- No flight animation. Counter increments instantly with a single `200ms` opacity pulse (flash `BRAND.gold` then revert).

### Implementation
- **Framer Motion** with `motion.div` for the coin element. Use `animate` with custom keyframes for X/Y/scale/rotate.
- Use `getBoundingClientRect()` on source and destination elements to calculate flight path.
- Counter bump is a separate `motion.span` with `animate={{ scale: [1, 1.2, 1] }}`.
- Portal the coin to `document.body` to avoid overflow clipping.

---

## 3. XP Gain

**Trigger:** Any XP-granting action (mission, alert response, mini-game, patrol).

### Duration
- Bar fill: `500ms` (ANIMATION.normal).
- Number float-up: `500ms` (ANIMATION.normal).
- Glow pulse: `500ms` (ANIMATION.normal), starts at 200ms.

### Easing
- Bar fill: `EASING.default` cubic-bezier(0.16, 1, 0.3, 1).
- Number float: `EASING.default`.
- Glow: `EASING.default`.

### Keyframes

**XP bar fill:**
- Start: Bar width at previous XP percentage.
- End (500ms): Bar width at new XP percentage. Smooth left-to-right fill.
- Shine overlay: A white highlight (20% opacity) sweeps left-to-right across the filled portion, delayed 200ms, duration 400ms.

**Number float-up (+XP):**
- Start: Text "+{amount} XP" appears at the XP bar position. Opacity 1, Y offset 0, scale 1.
- Middle (250ms): Y offset -20px, opacity 1, scale 1.05.
- End (500ms): Y offset -40px, opacity 0, scale 1.

**Glow pulse:**
- Start (200ms): Box-shadow on XP bar = none.
- Peak (350ms): Box-shadow = `0 0 12px 4px` `BRAND.blue` (#1CB0F6) at 40% opacity.
- End (500ms): Box-shadow = none.

### Colors
- XP bar fill: `BRAND.blue` (#1CB0F6).
- XP bar background: `DARK.border` (#233845) dark / `LIGHT.border` (#E2E8F0) light.
- Float text: `BRAND.blue` (#1CB0F6), font weight 700, size `SPECIAL_TEXT.xpCounter.size` (18px).
- Shine overlay: `#FFFFFF` at 20% opacity.
- Glow: `BRAND.blue` (#1CB0F6) at 40% opacity.

### Size / Position
- XP bar: full width of its container, height `DIMENSIONS.progressBarHeight` (8px), border-radius pill (9999px).
- Float text: Anchored above the XP bar, horizontally centered. Floats upward 40px total.

### Sound Timing
- 0ms: Soft "whoosh" SFX (200ms, coincides with bar fill start).
- 300ms: Subtle sparkle SFX (100ms, at glow peak).

### Reduced Motion Fallback
- Bar width jumps instantly to new value (no fill animation).
- "+XP" text appears statically above bar for 1.5s, then fades out over 200ms. No float.
- No glow.

### Implementation
- **Framer Motion** `motion.div` for bar fill (`animate={{ width: newPercent + '%' }}`).
- Float text: `motion.span` with `animate={{ y: -40, opacity: 0 }}` from `initial={{ y: 0, opacity: 1 }}`.
- Glow: CSS `box-shadow` transition on the bar container, triggered via className toggle or inline style.
- Shine: CSS `@keyframes` with `background: linear-gradient(...)` translateX animation on a pseudo-element.

---

## 4. Heart Lost

**Trigger:** User loses a heart (wrong mini-game answer, missed daily mission, etc.).

### Duration
- Crack + fragment: `500ms` (ANIMATION.normal).
- Counter decrease: `200ms` (ANIMATION.fast).

### Easing
- Crack: `EASING.springSnappy` (stiffness 400, damping 25) -- sharp and punchy.
- Fragments: simulated gravity (custom keyframes with accelerating Y).
- Counter: `EASING.springSnappy`.

### Keyframes

**Heart crack:**
- Start: Full heart icon, scale 1, `BRAND.red` (#FF4B4B).
- 100ms: Heart shakes (X oscillation: 0 -> -3px -> 3px -> -2px -> 0). Scale 1.1.
- 200ms: Crack line appears down center of heart (SVG path draws from top to bottom, stroke `DARK.bg`).
- 300ms: Heart splits into 5--7 fragments. Each fragment has random initial velocity (outward + upward).
- 500ms: Fragments fall below viewport (gravity Y acceleration). Opacity 0. Heart icon gone.

**Counter decrease:**
- Start (at 300ms, when heart splits): Counter shows old value. Color normal.
- 350ms: Counter scale 0.8, color flashes `BRAND.red` (#FF4B4B).
- 500ms: Counter scale 1.0, new (decremented) value shown. Color returns to normal.

### Colors
- Heart: `BRAND.red` (#FF4B4B).
- Crack line: `DARK.bg` (#131F24) dark / `LIGHT.bg` (#F0F3F5) light (contrasts with heart).
- Fragments: `BRAND.red` (#FF4B4B), each with `BRAND_SHADOWS.red` (#D83B3B) edge shadow.
- Counter flash: `BRAND.red` (#FF4B4B).

### Size / Position
- Heart icon: `DIMENSIONS.iconMd` (24px).
- Fragments: 4--8px each, originate from heart icon position.
- Counter: adjacent to hearts display in HUD.

### Sound Timing
- 0ms: Glass crack SFX (sharp, 150ms).
- 300ms: Fragment scatter SFX (soft tinkling, 200ms).

### Reduced Motion Fallback
- Heart icon fades out over 200ms (opacity 1 to 0). No crack, no fragments.
- Counter decrements with a 200ms color flash (`BRAND.red`), no scale change.

### Implementation
- **Framer Motion** for shake (`animate={{ x: [-3, 3, -2, 0] }}`), scale, and fragment physics.
- Heart SVG splits into clip-path fragments using pre-defined polygon paths.
- Fragments are `motion.div` elements with `animate` using custom gravity keyframes.
- Crack line: animated SVG `<path>` with `pathLength` from 0 to 1.

---

## 5. Heart Gained

**Trigger:** Heart regenerates over time, or user purchases/earns a heart.

### Duration
- Materialization: `500ms` (ANIMATION.normal).
- Sparkle: `200ms` overlay starting at 300ms.

### Easing
- Heart appear: `EASING.springBouncy` (stiffness 300, damping 15) -- soft and celebratory.
- Sparkles: `EASING.default`.

### Keyframes

**Heart materialization:**
- Start: Heart outline only (stroke `BRAND.red` at 30% opacity), scale 0.3, opacity 0.5.
- 200ms: Outline fully visible, fill begins from bottom to top (clip-path or gradient mask). Scale 0.8.
- 400ms: Fill complete. Scale overshoots to 1.15 (spring bounce).
- 500ms: Scale settles to 1.0. Full `BRAND.red` fill.

**Sparkle overlay:**
- 300ms: 4--6 sparkle particles appear around heart. Each is a 4-pointed star, 6px, `BRAND.gold` (#FFC800).
- 400ms: Sparkles expand outward 12px from center, scale 1.2, rotation 45deg.
- 500ms: Sparkles fade out, opacity 0, scale 0.5.

**Counter increase:**
- 400ms: Counter bumps scale to 1.15, color flashes `BRAND.red`.
- 500ms: Counter settles to scale 1.0, new value shown.

### Colors
- Heart fill: `BRAND.red` (#FF4B4B).
- Heart outline (initial): `BRAND.red` at 30% opacity.
- Sparkles: `BRAND.gold` (#FFC800).
- Counter flash: `BRAND.red` (#FF4B4B).

### Size / Position
- Heart icon: `DIMENSIONS.iconMd` (24px), same position as heart display in HUD.
- Sparkles: 6px each, radiate from center of heart icon, max radius 18px.

### Sound Timing
- 0ms: Soft chime rising (200ms).
- 300ms: Sparkle twinkle SFX (100ms).

### Reduced Motion Fallback
- Heart appears instantly at full opacity. Counter increments with a 200ms opacity pulse. No sparkles.

### Implementation
- **Framer Motion** `motion.svg` for the heart with `animate={{ scale: [0.3, 1.15, 1], opacity: [0.5, 1, 1] }}`.
- Fill effect: animated `clipPath` on the heart SVG fill element (inset from bottom).
- Sparkles: array of `motion.div` with staggered delay (`staggerChildren: 0.03`).

---

## 6. Streak Fire

**Trigger:** User completes a daily action, maintaining or extending their streak. Special intensification at milestones (7, 30, 100 days).

### Duration
- Standard flame: `500ms` initial grow (ANIMATION.normal), then infinite idle at 1.5s cycle.
- Milestone burst: `1000ms` (ANIMATION.celebration).

### Easing
- Flame grow: `EASING.springBouncy`.
- Idle cycle: `EASING.default`.
- Milestone burst: `EASING.springBouncy`.

### Keyframes

**Standard flame grow (on streak increment):**
- Start: Flame icon at scale 1 (or scale 0 if first day).
- 250ms: Flame scale 1.3, Y translate -4px (jumps up).
- 500ms: Flame settles to scale 1.0, Y translate 0.

**Idle cycle (infinite, post-grow):**
- Per Master Plan: `scale [1, 1.2, 1]` / `duration 1.5s` / infinite.
- Additional: flame tip flickers via subtle Y oscillation on inner element: `y [0, -2, 0]`.

**Milestone intensification (7 days):**
- 0ms: Flame base grows wider. Outer glow appears: `0 0 16px 8px BRAND.orange at 30%`.
- 300ms: 6 ember particles shoot upward from flame tip. Each ember is 3px circle, `BRAND.gold`.
- 600ms: Embers float up 30px, fade out. Flame color shifts to brighter.
- 1000ms: Settle. Flame returns to idle with enhanced glow.

**Milestone intensification (30 days):**
- Same as 7-day but: 12 ember particles, glow radius doubles, flame gains a blue core (`BRAND.blue` at 30% opacity blended at base).

**Milestone intensification (100 days):**
- Same as 30-day but: 20 ember particles, flame icon receives a golden crown/ring overlay, glow color shifts to `BRAND.gold`. Confetti burst (reuse Level Up confetti, reduced count: 15 particles).

### Colors
- Flame base: `BRAND.orange` (#FF9600).
- Flame tip: `BRAND.gold` (#FFC800).
- Flame shadow: `BRAND_SHADOWS.orange` (#D47E00).
- Embers: `BRAND.gold` (#FFC800), fade to `BRAND.orange`.
- Glow: `BRAND.orange` at 30% opacity (7-day), 40% (30-day), `BRAND.gold` at 50% (100-day).
- Counter text: `SPECIAL_TEXT.streakCounter` (22px, weight 800).

### Size / Position
- Flame icon: `DIMENSIONS.iconMd` (24px) in HUD streak display.
- Embers: 3px circles, rise 30--50px above flame tip.
- Glow: box-shadow on the flame container element.

### Sound Timing
- 0ms: Flame whoosh SFX (200ms, for standard grow).
- Milestone 0ms: Intensified whoosh (400ms).
- Milestone 300ms: Ember crackle SFX (300ms).

### Reduced Motion Fallback
- No flame animation. Static flame icon. Counter increments with 200ms color flash (`BRAND.orange`).
- Milestones: static glow ring appears (no animation), badge icon changes to denote tier.

### Implementation
- **Lottie JSON** for the flame idle animation (complex looping organic motion suits Lottie well).
- **Framer Motion** for the grow-on-increment and milestone burst (triggered events).
- Ember particles: Framer Motion `motion.div` array with staggered upward animation.
- Three Lottie files: `streak-fire-base.json`, `streak-fire-30.json`, `streak-fire-100.json` (progressively more complex).

---

## 7. Achievement Unlock

**Trigger:** User meets the criteria for an achievement badge.

### Duration
- Total sequence: `1000ms` (ANIMATION.celebration).
- Badge slide-in: 0ms--400ms.
- Glow pulse: 400ms--700ms.
- Particles: 300ms--800ms.

### Easing
- Badge slide: `EASING.springBouncy` (stiffness 300, damping 15).
- Glow: `EASING.default`.
- Particles: `EASING.springBouncy`.

### Keyframes

**Badge slide-in:**
- Start: Badge card positioned off-screen right (X: +100%, opacity 0).
- 200ms: Badge slides to center (X: 0), opacity 1, scale 1.1 (slight overshoot).
- 400ms: Badge settles to scale 1.0.

**Glow pulse:**
- 400ms: Border glow activates. Box-shadow = `0 0 0 0 {rarity-color}`.
- 550ms: Box-shadow expands to `0 0 20px 8px {rarity-color} at 50%`. Badge brightness filter 1.2.
- 700ms: Box-shadow contracts to `0 0 8px 2px {rarity-color} at 20%` (persistent subtle glow). Brightness returns to 1.0.

**Particles:**
- 300ms: 8--12 particles spawn at badge perimeter. Each is a small shape (circle 4px or diamond 5px).
- 500ms: Particles expand outward 40px from center, rotation random.
- 800ms: Particles fade out, opacity 0.

### Colors
- Badge glow and particles colored by rarity tier:
  - Common: `RARITY.common` (#9CA3AF)
  - Uncommon: `RARITY.uncommon` (#22C55E)
  - Rare: `RARITY.rare` (#3B82F6)
  - Epic: `RARITY.epic` (#8B5CF6)
  - Legendary: `RARITY.legendary` (#F59E0B)
- Badge shadow base: `SHADOWS.badge` (0 3px 0).
- Background overlay: theme-appropriate at 85% opacity.

### Size / Position
- Badge card: centered in viewport, max width 280px, padding `DIMENSIONS.cardPadding` (16px), border-radius `DIMENSIONS.borderRadius` (16px).
- Particles: originate from badge card edges, expand to 40px radius.

### Sound Timing
- 0ms: Achievement unlock fanfare (ascending 3-note chime, 400ms).
- 400ms: Glow shimmer SFX (200ms).

### Reduced Motion Fallback
- Badge appears instantly at center, opacity crossfade 200ms. No slide, no particles.
- Subtle static border in rarity color. Persists for 3s, then fades out.

### Implementation
- **Framer Motion** for badge slide (`initial={{ x: '100%' }}` / `animate={{ x: 0 }}`), glow (animated `boxShadow`), particles.
- Achievement card component wraps existing badge design.
- Overlay: `AnimatePresence` portal for modal-like presentation.
- Particle color derived from `RARITY[achievement.rarity]` token.

---

## 8. Mission Complete

**Trigger:** User completes a daily mission.

### Duration
- Checkmark draw: `500ms` (ANIMATION.normal).
- Card glow: `500ms` (ANIMATION.normal), overlaps.
- Reward fly-out: `500ms` (ANIMATION.normal), starts at 400ms.

### Easing
- Checkmark: `EASING.default`.
- Card glow: `EASING.default`.
- Reward fly-out: `EASING.springSnappy` (stiffness 400, damping 25).

### Keyframes

**Checkmark draw:**
- Start: SVG circle (mission icon area) stroke-dashoffset = full circumference. Invisible.
- 200ms: Circle stroke draws fully (stroke-dashoffset 0). Stroke color `BRAND.green`.
- 200ms--500ms: Checkmark path inside circle draws from bottom-left to top-right. Stroke color `BRAND.green`, stroke width 3px.

**Card glow green:**
- 0ms: Mission card has normal border.
- 250ms: Border color transitions to `BRAND.green` (#58CC02). Box-shadow = `0 0 16px 4px` `BRAND.green` at 25%.
- 500ms: Glow fades to subtle `0 0 6px 2px` `BRAND.green` at 10%. Border stays green for 2s before reverting.

**Reward fly-out (XP coin + coin icon):**
- 400ms: "+{xp} XP" label and coin icon appear at card center. Scale 0, opacity 0.
- 500ms: Labels pop to scale 1.1, opacity 1. Positioned: XP label left, coin label right.
- 600ms: XP label floats up-left 30px, coin label floats up-right 30px. Both begin fading.
- 900ms: Both labels at opacity 0. (Then coin triggers the Coin Collect animation separately if applicable.)

### Colors
- Checkmark and circle: `BRAND.green` (#58CC02).
- Card glow: `BRAND.green` at 25% opacity.
- XP reward text: `BRAND.blue` (#1CB0F6).
- Coin reward text: `BRAND.gold` (#FFC800).
- Card background: `DARK.card` (#1B2B36) or `LIGHT.card` (#FFFFFF).

### Size / Position
- Checkmark circle: 32px diameter (`DIMENSIONS.iconLg`), positioned where the mission status icon sits.
- Card: existing mission card dimensions, in-place animation.
- Reward labels: font 14px (`TYPOGRAPHY.caption`), weight 700, originate from card center.

### Sound Timing
- 0ms: Checkmark draw SFX (pen stroke, 300ms).
- 400ms: Reward pop SFX (light "pop" + coin clink, 200ms).

### Reduced Motion Fallback
- Checkmark appears instantly (no draw). Card border changes to green instantly. Reward text appears statically for 1.5s, then fades over 200ms.

### Implementation
- **CSS + Framer Motion hybrid.**
- Checkmark: animated SVG with `stroke-dasharray` and `stroke-dashoffset` transition (CSS animation or Framer's `pathLength`).
- Card glow: Framer Motion `animate={{ boxShadow: '...' }}`.
- Reward labels: Framer Motion `motion.div` with staggered `animate`.

---

## 9. PlantaGuardiana Emotions

**Trigger:** Emotion state changes based on `plantaEmotionEngine.ts` output. 7 states: `feliz`, `triste`, `emocionada`, `dormida`, `preocupada`, `celebrando`, `neutral`.

### Duration
- Emotion transition: `500ms` (ANIMATION.normal).
- Each idle loop: per Master Plan specs (1.5s--3s depending on emotion).

### Easing
- Transitions: `EASING.springBouncy` (organic, alive feel).
- Idle loops: `EASING.default`.

### Keyframes per Emotion

**neutral (idle):**
- Gentle breathing: scale `[1, 1.02, 1]`, duration 2s, infinite.
- Subtle Y bob: `y [0, -1, 0]`, duration 2.5s, infinite, offset 0.5s from breathing.
- Eyes: normal open, occasional blink (every 3--5s, 150ms close/open).

**feliz (happy):**
- Per Master Plan: `y [0, -2, 0]` / duration 1.5s / infinite.
- Eyes: curved upward (smile eyes). Mouth: wide smile.
- Cheeks: two `BRAND.pink` (#FF86D0) circles at 30% opacity, scale pulse `[0.9, 1.1, 0.9]` / 2s.
- Occasional sparkle near eyes (1 in 4 cycles).

**triste (sad):**
- Per Master Plan: `rotate [-1, 1, -1]` / duration 3s / infinite.
- Plant droops: Y translate +3px (weighted down). Overall tilt -3deg.
- Eyes: downcast, half-closed. Mouth: small downward curve.
- Color: overall brightness filter 0.85 (slightly desaturated).
- Optional: single teardrop particle falls from eye every 4s. `BRAND.blue` at 40%.

**emocionada (excited):**
- Rapid bounce: `y [0, -4, 0]` / duration 0.8s / infinite.
- Eyes: wide open, pupils enlarged. Mouth: open smile.
- Sparkles: 2--3 star particles orbit around plant, `BRAND.gold`, 1.5s orbit cycle.
- Slight scale pulse: `[1, 1.05, 1]` / 0.8s.

**dormida (sleeping):**
- Per Master Plan: `y [0, 1, 0]` / duration 3s / infinite (gentle sinking breathing).
- Eyes: closed (curved lines). Mouth: slightly open.
- "Zzz" text bubbles: small "z" characters float up-right from plant, staggered every 1.5s.
  - Each "z": opacity `[0, 1, 1, 0]`, Y `[0, -15, -25, -35]`, scale `[0.6, 0.8, 1, 0.7]`, duration 3s.
- Overall brightness: 0.9 (dim).

**preocupada (worried):**
- Slight tremble: `x [-1, 1, -1, 0]` / duration 0.5s / infinite.
- Eyes: wide, eyebrows angled inward-up (concern).
- Sweat drop: appears on side of head, `BRAND.blue` at 40%, drips down 10px over 1s, repeats every 3s.
- Color tint: very slight `BRAND.orange` overlay at 5% (warm anxiety).

**celebrando (celebrating):**
- Full-body jump: `y [0, -8, 0, -4, 0]` / duration 1s / once, then transitions to `feliz` idle.
- Rotation: `rotate [0, -5, 5, -3, 0]` alongside jump.
- Eyes: star-shaped or extra wide. Mouth: big open smile.
- Mini confetti: 8 particles burst from plant center at 0ms, dissipate by 800ms.
- Glow: `BRAND.green` shadow `0 0 12px 4px` at 30%, fades over 1s.

### Transition Between Emotions
- Crossfade: outgoing idle animation fades out over 250ms while incoming emotion ramps in over 250ms.
- If transitioning to `celebrando`, the celebration plays first (1s), then auto-transitions to `feliz`.
- Scale pulse at midpoint of transition: `[1, 0.95, 1]` (subtle "blink" effect).

### Colors
- Plant body: `BRAND.green` (#58CC02) base, `BRAND_SHADOWS.green` (#45A700) shading.
- Cheek blush (feliz): `BRAND.pink` (#FF86D0) at 30%.
- Sleep Zzz: `DARK.textMuted` (#4A5C64) dark / `LIGHT.textMuted` (#94A3B8) light.
- Worry sweat: `BRAND.blue` (#1CB0F6) at 40%.
- Celebration confetti: same palette as Level Up (green, blue, gold, purple, pink).

### Size / Position
- Plant: sized per context -- `DIMENSIONS.avatarProfileHero` (80px) on profile, `DIMENSIONS.avatarSidebarMini` (32px) in sidebar, `DIMENSIONS.avatarNavIndicator` (24px) in nav.
- All idle animations scale proportionally to plant size.
- Particle effects (sparkles, confetti, Zzz) scale to 50% of plant size as their radius.

### Sound Timing
- Emotion transitions: no sound (too frequent, would be annoying).
- Exception: `celebrando` gets a single soft chime at 0ms (200ms duration).

### Reduced Motion Fallback
- No idle animations. Static pose per emotion (different facial expressions only).
- Emotion transitions: instant swap, no crossfade.
- `celebrando`: static star-eyes pose for 2s, then switches to `feliz` static.

### Implementation
- **Lottie JSON** -- one file per emotion with idle loop: `planta-neutral.json`, `planta-feliz.json`, `planta-triste.json`, `planta-emocionada.json`, `planta-dormida.json`, `planta-preocupada.json`, `planta-celebrando.json`.
- Transitions between Lottie files handled by `lottie-react` with crossfade wrapper.
- **Framer Motion** for the transition crossfade container and `celebrando` confetti particles.
- Lottie chosen because organic character animation with multiple body parts is far more efficient as pre-rendered JSON than runtime Framer Motion calculations.

---

## 10. Daily Spin Wheel

**Trigger:** User taps the daily spin wheel (available once per day, or purchasable with coins).

### Duration
- Spin rotation: 3000ms total (custom; exceeds token durations -- acceptable for interactive mini-game, NOT infinite).
- Pointer bounce: `200ms` (ANIMATION.fast) at each segment pass during deceleration.
- Prize reveal: `1000ms` (ANIMATION.celebration).

### Easing
- Spin: Custom deceleration curve -- starts at high angular velocity, decelerates following `cubic-bezier(0.15, 0.85, 0.3, 1)` (long tail deceleration). The wheel makes 3--5 full rotations before stopping.
- Pointer bounce: `EASING.springSnappy`.
- Prize reveal: `EASING.springBouncy`.

### Keyframes

**Wheel rotation:**
- Start: User taps spin button. Wheel begins rotating clockwise.
- 0--1000ms: Fast phase. ~2 full rotations (720deg). Angular velocity ~720deg/s.
- 1000--2000ms: Medium phase. ~1.5 rotations. Deceleration visible.
- 2000--2800ms: Slow phase. Final partial rotation to land on predetermined prize segment.
- 2800--3000ms: Final settle. Slight overshoot past target by 2--3deg, then springs back to exact position.

**Pointer bounce (during deceleration phase):**
- Each time a segment boundary passes the pointer (top-center):
  - Pointer rotates 8deg clockwise (pressed by segment peg), then springs back.
  - Frequency increases with wheel speed, decreases as wheel slows.
  - Last 3--4 bounces are most visible and impactful.

**Prize reveal (at 3000ms):**
- 3000ms: Winning segment highlights (brightness 1.3). Other segments dim (opacity 0.6).
- 3200ms: Prize icon and text scale from center of wheel. Scale 0 to 1.2 (spring overshoot).
- 3400ms: Prize settles at scale 1.0. Background glow in prize color.
- 3500ms--4000ms: Celebration particles (if rare prize) or simple sparkle (if common).
- Then: reward animations chain (Coin Collect, XP Gain, Heart Gained, etc. depending on prize).

### Colors
- Wheel segments alternate: `BRAND.green` / `BRAND.blue` / `BRAND.purple` / `BRAND.orange` / `BRAND.gold` / `BRAND.pink` / `BRAND.red` / white.
- Segment borders: 2px `DARK.border` (#233845) or `LIGHT.border` (#E2E8F0).
- Pointer: `BRAND.red` (#FF4B4B) triangle with `BRAND_SHADOWS.red` (#D83B3B) shadow.
- Center hub: `BRAND.gold` (#FFC800) circle with `BRAND_SHADOWS.gold` (#D4A800) shadow.
- Prize text: white on colored background matching winning segment color.
- Winning segment glow: segment color at 40% opacity, 16px blur.

### Size / Position
- Wheel: 280px diameter on mobile, 320px on desktop. Centered in modal overlay.
- Pointer: 24px triangle at top-center of wheel, overlapping the rim by 8px.
- Center hub: 40px diameter circle.
- Prize reveal: centered over wheel, max-width 200px.
- Modal overlay: theme-appropriate background at 85% opacity.

### Sound Timing
- 0ms: Spin start SFX (whirring/ratchet ascending, 800ms).
- During deceleration: tick SFX on each segment pass (10ms tick, frequency matches pointer bounces).
- 2800ms: Final tick (louder, 50ms).
- 3000ms: Prize reveal SFX -- varies by prize rarity:
  - Common: simple chime (200ms).
  - Rare: ascending fanfare (400ms).
  - Legendary: full celebration fanfare + crowd cheer (600ms).

### Reduced Motion Fallback
- No spin animation. Wheel displays briefly (500ms static), then immediately highlights winning segment.
- Prize reveal: simple 200ms scale-in from 0.8 to 1.0. No particles.
- Pointer is static (no bounce).

### Implementation
- **CSS transform rotate** for the wheel spin (better GPU performance than Framer for continuous rotation). Use `requestAnimationFrame` with custom easing function for deceleration.
- **Framer Motion** for pointer bounce (`animate={{ rotate: [0, 8, 0] }}`), prize reveal modal, and celebration particles.
- Wheel rendered as SVG with `<path>` segments for crisp scaling.
- Prize outcome predetermined server-side before spin starts; animation lands on that segment.
- The spin angle calculation: `targetAngle = (fullRotations * 360) + segmentAngle + segmentOffset`.

---

## Global Rules

### prefers-reduced-motion

All animations MUST check `window.matchMedia('(prefers-reduced-motion: reduce)')` or use Framer Motion's `useReducedMotion()` hook.

When reduced motion is preferred:
- Replace all motion with instant state changes or simple opacity crossfades (max 200ms).
- Remove all particles, confetti, physics simulations.
- Counter value changes are instant (no rolling, no scaling).
- Progress bars jump to final value.
- Looping/idle animations are fully disabled (static pose).
- Sound effects still play (accessibility does not typically disable audio).

### Performance Budget

| Animation Type | Max DOM elements | Max simultaneous |
|---|---|---|
| Confetti particles | 40 | 1 instance |
| Sparkle/ember particles | 12 | 2 instances |
| Flying reward icons | 3 | 3 instances |
| Lottie players | 1 per visible plant | 2 total on screen |

- All particle animations MUST use `will-change: transform` and animate only `transform` and `opacity` (compositor-only properties).
- Lottie files target < 50KB each (uncompressed JSON). Use bodymovin export with "Reduce Size" option.
- Clean up completed animation DOM nodes via `onAnimationComplete` callbacks or `AnimatePresence` exit.

### Sound Effect Guidelines

- All SFX are optional and controlled by a user preference toggle.
- SFX files: WebM/OGG format, < 20KB each, pre-loaded on app init.
- Use Web Audio API for low-latency playback, HTML5 Audio as fallback.
- Master volume: 0.3 (subtle, not jarring). Celebration SFX: 0.5.
- Never play SFX during `dormida` (sleeping) plant state (respect the narrative).

### File Inventory (to be created)

```
src/animations/
  confetti.tsx          -- Shared confetti burst component (used by Level Up, Streak 100, Celebrando)
  coin-fly.tsx          -- Coin Collect flight animation
  xp-popup.tsx          -- XP float-up label
  heart-crack.tsx       -- Heart Lost animation
  heart-gain.tsx        -- Heart Gained animation
  achievement-modal.tsx -- Achievement Unlock overlay
  mission-check.tsx     -- Mission Complete checkmark + rewards
  spin-wheel.tsx        -- Daily Spin Wheel full component
  streak-fire.tsx       -- Streak fire grow + milestone bursts

src/animations/lottie/
  streak-fire-base.json
  streak-fire-30.json
  streak-fire-100.json
  planta-neutral.json
  planta-feliz.json
  planta-triste.json
  planta-emocionada.json
  planta-dormida.json
  planta-preocupada.json
  planta-celebrando.json

src/hooks/
  useReducedMotion.ts   -- Wraps matchMedia check, returns boolean
  useSoundEffect.ts     -- Plays SFX with volume control + user pref check
```

### Dependencies

- `framer-motion` (already in project) -- primary animation runtime.
- `lottie-react` -- for PlantaGuardiana emotions and streak fire idle loops.
- No other animation libraries needed.
