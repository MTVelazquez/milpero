# SmartGrow Easter Eggs

> 10 hidden surprises designed to delight users who explore deeply. Each one creates a shareable moment, reinforces engagement, and rewards curiosity.
>
> Compiled: 2026-03-31
> Depends on: MASTER_PLAN.md (components, design tokens, gamification types)

---

## Table of Contents

1. [Baile de la Planta (Tap Dance)](#1-baile-de-la-planta)
2. [La Respuesta (42 Streak)](#2-la-respuesta)
3. [Buho Nocturno (Midnight Owl)](#3-buho-nocturno)
4. [Sabio del Campo (Trivia Master)](#4-sabio-del-campo)
5. [Risa Verde (420 Coins)](#5-risa-verde)
6. [Explorador Curioso (Visit All Pages)](#6-explorador-curioso)
7. [Terremoto (Phone Shake)](#7-terremoto)
8. [Lluvia Magica (CampoAI Secret)](#8-lluvia-magica)
9. [Corona del Titan (Titan League)](#9-corona-del-titan)
10. [Pionero (First to Level 5)](#10-pionero)
11. [Implementation Summary](#implementation-summary)

---

## 1. BAILE DE LA PLANTA

**"Tap PlantaGuardiana 10 times and it dances."**

### Trigger Condition

User taps the PlantaGuardiana component 10 times within 5 seconds. A Konami-code-style rapid input that most users will discover accidentally or through word of mouth.

### Visual Effect

1. **Taps 1-5**: PlantaGuardiana wobbles slightly left-right with each tap (scale bounces 1.0 -> 1.05 -> 1.0)
2. **Taps 6-9**: Wobble intensifies. Small musical notes appear around the plant. Plant starts bobbing rhythmically.
3. **Tap 10**: Full dance sequence triggers:
   - PlantaGuardiana does a 3-second dance: side-to-side sway, spin 360 degrees, leaf wave, final pose
   - Confetti particles burst from behind the plant (use existing celebration particle system)
   - Upbeat 2-second sound effect plays (maracas + guitar strum)
   - Small text appears below: "A tu PlantaGuardiana le gusta bailar!"

### Reward

- **Badge**: "Bailarin Secreto" (Secret Dancer) -- Uncommon (green) rarity
- **Coins**: +25 coins (one-time only)
- **Cosmetic**: Unlocks "Maracas" accessory for PlantaGuardiana in the Tienda (free)
- Badge is awarded only on first discovery. Subsequent triggers replay the dance animation but give no additional reward.

### Implementation Notes

**File to modify**: `src/components/gamificacion/PlantaGuardiana.tsx`

```
Changes:
1. Add tap counter state with 5-second timeout window
   - const [tapCount, setTapCount] = useState(0)
   - const tapTimeoutRef = useRef<NodeJS.Timeout>()

2. On each tap:
   - Increment counter
   - Reset 5-second timeout
   - If tapCount < 10: apply wobble CSS animation (scale transform)
   - If tapCount === 10: trigger dance sequence

3. Dance sequence:
   - CSS keyframe animation: sway -> spin -> wave -> pose (3s total)
   - Spawn confetti particles (reuse LevelUpCelebration particle logic)
   - Play audio (Web Audio API, short base64-encoded clip)
   - After animation: check if badge already earned
   - If not earned: award badge via useLogros, award coins via useEconomia
   - Show AchievementToast with "Bailarin Secreto" badge

4. CSS animation class:
   @keyframes plantaDance {
     0% { transform: translateX(0) rotate(0deg); }
     15% { transform: translateX(-10px) rotate(-5deg); }
     30% { transform: translateX(10px) rotate(5deg); }
     45% { transform: translateX(-10px) rotate(-5deg); }
     60% { transform: rotate(360deg) scale(1.1); }
     80% { transform: translateY(-5px); }
     100% { transform: translateX(0) rotate(0deg) scale(1.0); }
   }
```

**Depends on**: `AchievementToast.tsx`, `useLogros`, `useEconomia`

---

## 2. LA RESPUESTA

**"Streak reaches 42: The Answer to Life, the Universe, and Everything."**

### Trigger Condition

User's active streak counter hits exactly 42 days. Triggers once, the moment the streak reaches 42 (on the morning of the 42nd consecutive day).

### Visual Effect

1. **Streak counter display**: When counter ticks from 41 to 42, it does not increment normally. Instead:
   - Counter briefly shows "41... 42!" with a glow effect
   - The number 42 pulses in `accent-gold` (#FFC800) for 3 seconds
   - Small floating text appears: "No entres en panico." ("Don't panic." -- Hitchhiker's Guide reference)
2. **PlantaGuardiana reaction**: Plant produces a tiny towel accessory (another Hitchhiker's reference) and looks upward at the stars
3. **Background**: Subtle starfield appears behind the streak counter for 5 seconds
4. **Toast notification**: "Has descubierto La Respuesta. 42 dias de dedicacion."

### Reward

- **Badge**: "La Respuesta" -- Rare (blue) rarity
- **Icon**: The number 42 in a galaxy/star background
- **Coins**: +42 coins
- **Cosmetic**: "Toalla Intergalactica" (Intergalactic Towel) accessory for PlantaGuardiana -- wraps a small towel around the plant. Permanent unlock.

### Implementation Notes

**File to modify**: `src/components/gamificacion/StreakCounter.tsx`

```
Changes:
1. In the streak display render logic, add a check:
   if (currentStreak === 42 && !hasEarnedEasterEgg('la-respuesta')) {
     triggerEasterEgg42()
   }

2. triggerEasterEgg42():
   - Apply gold pulse animation to streak number
   - Show floating "No entres en panico." text (absolutely positioned, fades after 3s)
   - Trigger starfield background (CSS radial gradient with white dots, animated)
   - Award badge via useLogros
   - Award 42 coins via useEconomia
   - Unlock towel cosmetic in useTienda
   - Show AchievementToast

3. Store discovery state in Supabase:
   easter_eggs_descubiertos table or a JSONB column on user profile
```

**Also modify**: `src/hooks/useProgresion.ts` -- add easter egg check when streak updates

**Depends on**: `AchievementToast.tsx`, `useLogros`, `useEconomia`, `useTienda`

---

## 3. BUHO NOCTURNO

**"Open the app between midnight and 4 AM: earn the night owl badge."**

### Trigger Condition

User opens the app (any page loads) between 00:00 and 03:59 local time. Triggers only once per user.

### Visual Effect

1. **Screen tint**: A brief moonlight blue overlay (#1CB0F6 at 10% opacity) washes over the current screen for 2 seconds
2. **Owl appearance**: A small cartoon owl (pixel art style, matching SmartGrow aesthetic) flies in from the right side of the screen, perches on top of PlantaGuardiana (or on the top nav bar if PlantaGuardiana is not visible), blinks twice, then fades out
3. **Sound**: Soft owl hoot (optional, respects device volume)
4. **PlantaGuardiana**: If visible, plant wakes up with `sorprendido` (surprised) emotion, then shows sleepy eyes with the owl on its head
5. **Toast**: "La noche tiene sus secretos, Guardian. Eres un Buho Nocturno."

### Reward

- **Badge**: "Buho Nocturno" (Night Owl) -- Uncommon (green) rarity
- **Icon**: Owl with crescent moon
- **Coins**: +30 coins
- **Cosmetic**: "Buho Companero" (Companion Owl) -- a tiny owl that perches on PlantaGuardiana permanently once equipped. Available in cosmetics inventory after unlock.

### Implementation Notes

**File to modify**: `src/App.tsx` or `src/components/layout/` (wherever the main authenticated layout wraps)

```
Changes:
1. Add a useEffect that runs once on app mount (authenticated users only):
   const hour = new Date().getHours()
   if (hour >= 0 && hour < 4 && !hasEarnedEasterEgg('buho-nocturno')) {
     triggerBuhoNocturno()
   }

2. triggerBuhoNocturno():
   - Render owl animation component (absolutely positioned overlay)
   - Owl SVG/sprite: fly-in from right (translateX animation), perch, blink, fade out
   - Apply moonlight tint to body (CSS transition)
   - Award badge, coins, cosmetic
   - Show AchievementToast
   - Mark as discovered in Supabase

3. New component: src/components/gamificacion/BuhoNocturnoOverlay.tsx
   - Self-contained overlay that renders owl animation
   - Auto-removes from DOM after 5 seconds
   - Uses CSS animations only (no heavy libraries)
```

**Depends on**: `AchievementToast.tsx`, `useLogros`, `useEconomia`

---

## 4. SABIO DEL CAMPO

**"Get all 5 trivia questions correct for 7 consecutive days."**

### Trigger Condition

User achieves a perfect score (5/5) on Trivia Agricola for 7 days in a row. The system tracks a "trivia perfect streak" counter. On the 7th consecutive perfect day, the easter egg triggers.

### Visual Effect

1. **On the 5th correct answer of the 7th day**: Instead of the normal trivia completion screen, the screen goes golden
2. **Golden transformation**:
   - Background shifts to gold gradient (#FFC800 at 20% over dark theme)
   - A golden halo appears around the trivia result grid
   - The result grid squares all glow gold instead of the normal green
   - Text: "7 dias de sabiduria perfecta. El campo te reconoce como sabio."
3. **PlantaGuardiana**: Bows respectfully (a small downward nod animation)
4. **Particle effect**: Golden sparkles rain down for 3 seconds
5. **Special sound**: A triumphant chord (brief, 1 second)

### Reward

- **Badge**: "Sabio del Campo" -- Epic (purple) rarity, with a permanent golden outline (unique among badges)
- **Icon**: Golden brain with leaves growing from it
- **Coins**: +200 coins
- **XP**: +500 XP bonus
- **Cosmetic**: "Aura Dorada" -- PlantaGuardiana gains a subtle golden glow effect when equipped. The only animated cosmetic.

### Implementation Notes

**File to modify**: `src/components/gamificacion/TriviaAgricola.tsx`

```
Changes:
1. Track trivia_perfect_streak in Supabase (or local + sync):
   - On trivia completion: if score === 5/5, increment trivia_perfect_streak
   - If score < 5/5, reset trivia_perfect_streak to 0

2. After incrementing, check:
   if (trivia_perfect_streak === 7 && !hasEarnedEasterEgg('sabio-del-campo')) {
     triggerSabioDelCampo()
   }

3. triggerSabioDelCampo():
   - Override trivia completion screen with golden variant
   - Apply gold background CSS
   - Render golden particle shower
   - Award badge (epic, with golden outline flag)
   - Award 200 coins + 500 XP
   - Unlock "Aura Dorada" cosmetic
   - Show special AchievementToast with gold styling
```

**Also modify**: `src/hooks/useMinijuegos.ts` -- add trivia_perfect_streak tracking

**Depends on**: `AchievementToast.tsx`, `useLogros`, `useEconomia`, `useProgresion`

**Database**: Add `trivia_perfect_streak` column to user progression table or `minijuego_resultado` tracking

---

## 5. RISA VERDE

**"Have exactly 420 coins: PlantaGuardiana giggles."**

### Trigger Condition

User's coin balance lands on exactly 420. Checked whenever coin balance changes (after earning or spending). Triggers every time the balance hits 420 (not just the first time), but the badge is awarded only once.

### Visual Effect

1. **PlantaGuardiana giggle**: Plant shakes rapidly side-to-side for 1.5 seconds with a bouncy easing
2. **Giggle particles**: Small "jaja" and "jeje" text bubbles float up from the plant (3-4 of them)
3. **Expression**: PlantaGuardiana shows a mischievous grin (new micro-expression, unique to this easter egg)
4. **Sound**: Short giggle sound effect (2 quick "hehe" tones)
5. **No toast on repeat triggers** -- only the animation plays. On first discovery, toast appears: "Tu PlantaGuardiana encuentra algo gracioso..."
6. **Coin counter**: Briefly flashes green (#58CC02) when it displays 420

### Reward

- **Badge**: "Risa Verde" (Green Laugh) -- Uncommon (green) rarity
- **Icon**: Laughing plant face
- **Coins**: +0 (intentionally no coins -- adding coins would change the balance away from 420)
- **Cosmetic**: "Hoja Sonriente" (Smiling Leaf) -- a leaf on PlantaGuardiana that has a permanent tiny smile

### Implementation Notes

**File to modify**: `src/components/gamificacion/MonedasDisplay.tsx` and `src/components/gamificacion/PlantaGuardiana.tsx`

```
Changes in MonedasDisplay.tsx:
1. Add effect that watches coin balance:
   useEffect(() => {
     if (coins === 420) {
       triggerRisaVerde()
     }
   }, [coins])

2. triggerRisaVerde():
   - Dispatch custom event: window.dispatchEvent(new Event('sg:risa-verde'))
   - Flash coin counter green (CSS animation)
   - If first time: award badge, show AchievementToast

Changes in PlantaGuardiana.tsx:
1. Listen for 'sg:risa-verde' event
2. On event: play giggle animation sequence
   - CSS: rapid translateX(-3px, 3px) oscillation for 1.5s
   - Spawn floating text bubbles ("jaja", "jeje")
   - Override emotion to mischievous grin for 3 seconds
```

**Depends on**: `useEconomia` (to watch balance), `useLogros`, `AchievementToast.tsx`

---

## 6. EXPLORADOR CURIOSO

**"Visit every core page in a single session."**

### Trigger Condition

User navigates to all core pages within a single app session (without closing/refreshing the app). Core pages (8 total, matching Duolingo-equivalent screen count):

1. MiCampoHoy (`/mi-campo`)
2. Explorar (`/explorar`)
3. MisionesHub (`/misiones`)
4. PerfilHub (`/perfil`)
5. Logros (`/logros`)
6. Leaderboard (`/leaderboard`)
7. Tienda (`/tienda`)
8. Alerts (`/alerts`)

When the 8th unique page is visited, the easter egg triggers.

### Visual Effect

1. **Map reveal animation**: A mini-map of the app (showing all 8 page icons in a circle) appears center-screen
2. **Connection lines**: Lines draw between all 8 icons (like a constellation), connecting them
3. **Constellation glow**: The connected icon map glows with `primary-blue` (#1CB0F6)
4. **Text**: "Has explorado cada rincon de SmartGrow. Nada escapa a tu curiosidad, Guardian."
5. **PlantaGuardiana**: Pulls out a tiny map and examines it, then gives a thumbs-up (leaf-up)
6. **Duration**: 4 seconds, then fades out

### Reward

- **Badge**: "Explorador Curioso" (Curious Explorer) -- Uncommon (green) rarity
- **Icon**: Compass with checkmark
- **Coins**: +50 coins
- **Cosmetic**: "Brujula" (Compass) accessory for PlantaGuardiana

### Implementation Notes

**File to modify**: `src/App.tsx` (router level) or create a new tracking hook

```
New file: src/hooks/usePageTracker.ts

Logic:
1. Maintain a Set<string> of visited page paths in session (useState, no persistence)
2. On each route change (useLocation from react-router):
   visitedPages.add(currentPath)

3. Define CORE_PAGES = ['/mi-campo', '/explorar', '/misiones', '/perfil', '/logros', '/leaderboard', '/tienda', '/alerts']

4. Check after each navigation:
   const allVisited = CORE_PAGES.every(p => visitedPages.has(p))
   if (allVisited && !hasEarnedEasterEgg('explorador-curioso')) {
     triggerExploradorCurioso()
   }

5. triggerExploradorCurioso():
   - Render constellation overlay component
   - Award badge + coins + cosmetic
   - Show AchievementToast
```

**New file**: `src/components/gamificacion/ExploradorOverlay.tsx` -- the constellation map animation

**Depends on**: `react-router-dom` (useLocation), `useLogros`, `useEconomia`, `AchievementToast.tsx`

---

## 7. TERREMOTO

**"Shake your phone on any screen: PlantaGuardiana gets dizzy."**

### Trigger Condition

Device shake detected via the DeviceMotion API. Threshold: acceleration > 15 m/s^2 sustained for 0.5 seconds (3+ shake events within the window). Works on mobile only (gracefully ignored on desktop).

### Visual Effect

1. **Screen shake**: The entire app viewport shakes for 1 second (CSS transform: small random translateX/Y offsets at 60fps)
2. **PlantaGuardiana dizzy**: If visible on current screen:
   - Eyes become spiral/swirl pattern (classic dizzy eyes)
   - Plant sways in circles for 2 seconds
   - Small stars orbit around PlantaGuardiana's head (3 stars, circular path)
   - After 2 seconds: plant steadies itself and shows `sorprendido` expression
3. **If PlantaGuardiana not visible**: Only the screen shake effect plays, plus a small toast: "Cuidado, Guardian! Casi tiras todo."
4. **Sound**: Cartoon wobble sound (optional)
5. **Cooldown**: Can only trigger once every 30 seconds to prevent spam

### Reward

- **Badge**: "Terremoto" -- Uncommon (green) rarity (awarded on first shake only)
- **Icon**: Shaking phone with motion lines
- **Coins**: +15 coins (first time only)
- **No cosmetic** -- this is a repeatable fun interaction, not a one-time unlock

### Implementation Notes

**New file**: `src/hooks/useShakeDetection.ts`

```
Logic:
1. Register DeviceMotion event listener on mount:
   window.addEventListener('devicemotion', handleMotion)

2. handleMotion(event):
   const { x, y, z } = event.accelerationIncludingGravity
   const totalAcceleration = Math.sqrt(x*x + y*y + z*z)
   if (totalAcceleration > 15) {
     shakeCount++
     if (shakeCount >= 3 within 500ms window) {
       triggerShake()
       reset cooldown (30s)
     }
   }

3. Permission handling (iOS 13+):
   DeviceMotionEvent.requestPermission() if available
   Request on first user interaction (button tap), not on page load

4. Return: { shakeDetected: boolean } -- consumed by layout component
```

**File to modify**: `src/components/gamificacion/PlantaGuardiana.tsx`

```
Changes:
1. Import useShakeDetection
2. When shakeDetected is true:
   - Apply dizzy animation class
   - Render orbiting stars SVGs (3 small yellow stars on circular CSS path)
   - Override emotion to 'dizzy' for 2 seconds, then 'sorprendido'
3. Screen shake: apply to nearest parent container
   @keyframes screenShake {
     0%, 100% { transform: translate(0, 0); }
     10% { transform: translate(-2px, 1px); }
     20% { transform: translate(3px, -1px); }
     30% { transform: translate(-1px, 2px); }
     40% { transform: translate(2px, -2px); }
     50% { transform: translate(-3px, 1px); }
     60% { transform: translate(1px, -1px); }
     70% { transform: translate(-2px, 3px); }
     80% { transform: translate(3px, 1px); }
     90% { transform: translate(-1px, -2px); }
   }
```

**Depends on**: DeviceMotion API, `PlantaGuardiana.tsx`, `useLogros` (first-time badge), `AchievementToast.tsx`

---

## 8. LLUVIA MAGICA

**"Type 'lluvia' in CampoAI: rain animation fills the screen for 5 seconds."**

### Trigger Condition

User types the exact word "lluvia" (case-insensitive) into the CampoAI chat input and sends the message. The word can be part of a longer message -- any message containing "lluvia" triggers it, but only the first time per session.

### Visual Effect

1. **Rain animation**: Full-screen overlay of animated rain drops falling from top to bottom
   - 40-60 rain drop elements (thin blue lines, 2px wide, 15-25px tall)
   - Falling at varied speeds (200-400ms per drop)
   - Slight diagonal angle (5-10 degrees, simulating wind)
   - Color: `#1CB0F6` at 60% opacity
   - Lightning flash: one brief white flash at the 2-second mark (screen goes white for 100ms, then back)
2. **CampoAI response**: Before the normal AI response, CampoAI inserts: "Parece que has invocado la lluvia, Guardian. Esperemos que sea buena para tus cultivos."
3. **PlantaGuardiana** (if visible in sidebar): Opens umbrella (if Lluvias season) or looks up at the rain with wonder
4. **Sound**: Gentle rain ambient sound for 5 seconds (fade in 0.5s, fade out 0.5s)
5. **Duration**: Exactly 5 seconds, then rain fades out over 1 second

### Reward

- **Badge**: "Invocador de Lluvia" (Rain Caller) -- Uncommon (green) rarity
- **Icon**: Cloud with rain drops and a magic wand
- **Coins**: +20 coins (first time only)
- **No cosmetic** -- the rain animation itself is the reward

### Implementation Notes

**File to modify**: `src/pages/CampoAI.tsx` (or the chat input component within it)

```
Changes:
1. In the message send handler, before sending to AI:
   if (message.toLowerCase().includes('lluvia') && !sessionRainTriggered) {
     triggerLluviaMagica()
     sessionRainTriggered = true
   }

2. triggerLluviaMagica():
   - Render RainOverlay component (portal to document.body)
   - Set 5-second timeout for removal
   - Prepend special response to CampoAI chat
   - If first-ever trigger: award badge + coins

3. RainOverlay component:
   - Generate 50 rain drop elements with random x positions, speeds, delays
   - Each drop: absolute positioned, CSS animation falling top to bottom
   - Lightning: setTimeout at 2000ms, apply white overlay for 100ms
   - After 5s: trigger fade-out (opacity 1 -> 0 over 1s), then unmount
```

**New file**: `src/components/gamificacion/RainOverlay.tsx`

```
- Self-contained rain animation overlay
- Props: duration (default 5000ms), onComplete callback
- Renders via React Portal to ensure full-screen coverage
- CSS-only animations (no canvas/WebGL needed for 50 drops)
- Each drop:
  @keyframes rainDrop {
    0% { transform: translateY(-20px) translateX(0); opacity: 0; }
    10% { opacity: 0.6; }
    90% { opacity: 0.6; }
    100% { transform: translateY(100vh) translateX(20px); opacity: 0; }
  }
```

**Depends on**: `useLogros`, `useEconomia`, `AchievementToast.tsx`

---

## 9. CORONA DEL TITAN

**"Reach the Titan (Leyenda) league: PlantaGuardiana gets a permanent crown."**

### Trigger Condition

User's league rank reaches "Leyenda" (the 10th and highest tier in the league system: Semilla > Brote > Tallo > Hoja > Flor > Fruto > Cosecha > Experto > Maestro > Leyenda). Triggers once upon promotion to Leyenda tier.

### Visual Effect

1. **Promotion ceremony** (extends the normal league promotion animation):
   - Screen dims to dark with golden spotlight on center
   - PlantaGuardiana rises to center screen (scale up animation)
   - A golden crown descends from above and lands on PlantaGuardiana (gravity bounce animation)
   - Crown sparkles with particle effects (golden stars)
   - Text: "Has alcanzado la cima, Guardian. La Leyenda del Campo tiene su corona."
   - Confetti burst (gold and purple particles)
   - Trumpets/fanfare sound (brief, 2 seconds)
2. **Permanent change**: From this moment forward, PlantaGuardiana always wears the crown (unless the user manually unequips it in cosmetics). The crown appears above any other seasonal accessory.
3. **Crown design**: Small golden crown with 3 points, each tipped with a tiny gem (green, blue, purple -- matching SmartGrow's primary colors)

### Reward

- **Badge**: "Leyenda del Campo" -- Legendary (gold) rarity (the only easter-egg-triggered Legendary badge)
- **Icon**: Golden crown on a shield with laurel wreath
- **Coins**: +500 coins
- **XP**: +1000 XP
- **Cosmetic**: "Corona del Guardian" -- permanent crown for PlantaGuardiana. This is the only cosmetic that stacks on top of seasonal accessories. Cannot be purchased -- only earned.

### Implementation Notes

**File to modify**: `src/pages/Leaderboard.tsx` and `src/components/gamificacion/LeagueBadge.tsx`

```
Changes in Leaderboard.tsx:
1. In the league promotion logic (when user tier updates):
   if (newTier === 'leyenda' && !hasEarnedEasterEgg('corona-del-titan')) {
     triggerCoronaDelTitan()
   }

2. triggerCoronaDelTitan():
   - Delay normal promotion UI
   - Render CrownCeremony overlay component
   - After ceremony (5 seconds): award badge, coins, XP, cosmetic
   - Mark crown as permanently equipped (special flag in user cosmetics)
   - Show AchievementToast (Legendary gold styling)
```

**File to modify**: `src/components/gamificacion/PlantaGuardiana.tsx`

```
Changes:
1. Check if user has earned corona-del-titan and has it equipped
2. If yes: render crown SVG above PlantaGuardiana, z-index above all other accessories
3. Crown renders independently of seasonal accessories (stacking)
4. Subtle idle animation: crown sparkles every 10 seconds (small star particle)
```

**New file**: `src/components/gamificacion/CrownCeremony.tsx` -- the full-screen promotion ceremony

**Depends on**: `useTablaClasificacion`, `useLogros`, `useEconomia`, `useProgresion`, `useTienda`, `AchievementToast.tsx`

---

## 10. PIONERO

**"First user to reach Level 5 in a cohort: earn a unique badge."**

### Trigger Condition

When a user reaches Level 5 (Maestro), the system checks if they are the FIRST user in their league cohort (group of 30 farmers) to reach this level. If yes, the Pionero easter egg triggers. This is a competitive, one-per-cohort reward.

### Visual Effect

1. **Trailblazer animation**:
   - A golden trail/path draws itself from the bottom of the screen to the top (like a rising line graph)
   - PlantaGuardiana walks along the path as it draws (walking animation)
   - At the top: a flag plants itself (SmartGrow flag with the user's name)
   - Text: "Eres el primero, Guardian. Tu nombre queda grabado como Pionero de tu grupo."
2. **Cohort notification**: All other users in the cohort see a subtle notification: "Un guardian de tu grupo ha alcanzado el nivel Maestro. Puedes alcanzarlo?"
3. **Profile marker**: A small golden "1st" badge appears permanently next to the user's name in the leaderboard for that cohort

### Reward

- **Badge**: "Pionero" -- Epic (purple) rarity with golden "1st" overlay
- **Icon**: Flag on mountain peak with "1" marker
- **Coins**: +300 coins
- **XP**: +750 XP
- **Cosmetic**: "Bandera del Pionero" (Pioneer Flag) -- a small flag that PlantaGuardiana carries. Unique to Pioneros (cannot be purchased).
- **Leaderboard**: Permanent "Pionero" tag next to username in cohort leaderboard

### Implementation Notes

**File to modify**: `src/hooks/useProgresion.ts`

```
Changes:
1. When level-up to 5 occurs, make a Supabase RPC call:
   const { data: isFirst } = await supabase.rpc('check_first_to_level', {
     p_user_id: userId,
     p_cohort_id: cohortId,
     p_level: 5
   })

2. If isFirst === true:
   triggerPionero()
```

**Database**: New RPC function `check_first_to_level`:

```sql
CREATE OR REPLACE FUNCTION check_first_to_level(
  p_user_id UUID,
  p_cohort_id UUID,
  p_level INT
) RETURNS BOOLEAN AS $$
DECLARE
  existing_count INT;
BEGIN
  -- Check if any other user in the cohort already reached this level
  SELECT COUNT(*) INTO existing_count
  FROM progresion_usuario
  WHERE cohort_id = p_cohort_id
    AND nivel >= p_level
    AND user_id != p_user_id;

  -- If nobody else has reached it, this user is the pioneer
  IF existing_count = 0 THEN
    -- Record the achievement atomically
    INSERT INTO pioneros (user_id, cohort_id, level, achieved_at)
    VALUES (p_user_id, p_cohort_id, p_level, NOW())
    ON CONFLICT DO NOTHING;

    RETURN TRUE;
  END IF;

  RETURN FALSE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

**New file**: `src/components/gamificacion/PioneroOverlay.tsx` -- trailblazer animation

**File to modify**: `src/pages/Leaderboard.tsx` -- render "Pionero" tag next to qualifying users

**Depends on**: Supabase RPC, `useProgresion`, `useLogros`, `useEconomia`, `useTienda`, `AchievementToast.tsx`

**Database**: New table `pioneros` (user_id, cohort_id, level, achieved_at) with unique constraint on (cohort_id, level)

---

## IMPLEMENTATION SUMMARY

### Easter Egg Discovery Tracking

All easter egg discoveries are tracked in a single Supabase table:

```sql
CREATE TABLE easter_eggs_descubiertos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  easter_egg_id TEXT NOT NULL,
  discovered_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, easter_egg_id)
);

-- RLS: users can only read/write their own discoveries
ALTER TABLE easter_eggs_descubiertos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own discoveries"
  ON easter_eggs_descubiertos FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own discoveries"
  ON easter_eggs_descubiertos FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

### New Hook: useEasterEggs

**File**: `src/hooks/useEasterEggs.ts`

```
Exports:
- hasEarnedEasterEgg(eggId: string): boolean
- discoverEasterEgg(eggId: string): Promise<void>
- discoveredEggs: string[]  (reactive list of all discovered egg IDs)

Easter egg IDs:
- 'baile-de-la-planta'
- 'la-respuesta'
- 'buho-nocturno'
- 'sabio-del-campo'
- 'risa-verde'
- 'explorador-curioso'
- 'terremoto'
- 'lluvia-magica'
- 'corona-del-titan'
- 'pionero'
```

### New Files Required

| File | Purpose |
|------|---------|
| `src/hooks/useEasterEggs.ts` | Central easter egg discovery tracking |
| `src/hooks/useShakeDetection.ts` | DeviceMotion shake detection |
| `src/hooks/usePageTracker.ts` | Session page visit tracking |
| `src/components/gamificacion/BuhoNocturnoOverlay.tsx` | Owl fly-in animation |
| `src/components/gamificacion/ExploradorOverlay.tsx` | Constellation map animation |
| `src/components/gamificacion/RainOverlay.tsx` | Full-screen rain effect |
| `src/components/gamificacion/CrownCeremony.tsx` | Crown promotion ceremony |
| `src/components/gamificacion/PioneroOverlay.tsx` | Trailblazer animation |

### Existing Files to Modify

| File | Easter Eggs Affected |
|------|---------------------|
| `src/components/gamificacion/PlantaGuardiana.tsx` | #1 (dance), #5 (giggle), #7 (dizzy), #9 (crown) |
| `src/components/gamificacion/StreakCounter.tsx` | #2 (42 streak) |
| `src/components/gamificacion/MonedasDisplay.tsx` | #5 (420 coins) |
| `src/components/gamificacion/TriviaAgricola.tsx` | #4 (perfect trivia streak) |
| `src/pages/CampoAI.tsx` | #8 (lluvia keyword) |
| `src/pages/Leaderboard.tsx` | #9 (titan crown), #10 (pionero tag) |
| `src/hooks/useProgresion.ts` | #2 (streak check), #10 (level-up check) |
| `src/App.tsx` or layout component | #3 (midnight check), #6 (page tracker) |

### Priority Order

1. **useEasterEggs hook + DB table** -- foundation for all others
2. **#1 Baile de la Planta** -- simplest to implement, immediate delight
3. **#7 Terremoto** -- mobile-first fun, easy to discover
4. **#8 Lluvia Magica** -- ties to CampoAI usage (drives feature adoption)
5. **#3 Buho Nocturno** -- passive discovery, no user action needed
6. **#6 Explorador Curioso** -- drives page exploration (helps users find features)
7. **#5 Risa Verde** -- economy interaction, drives coin awareness
8. **#2 La Respuesta** -- streak motivation (42 days is a strong retention target)
9. **#4 Sabio del Campo** -- trivia engagement driver (7-day perfect streak is hard)
10. **#9 Corona del Titan** -- end-game reward (few users will reach Leyenda quickly)
11. **#10 Pionero** -- requires cohort system to be active

### Total Reward Budget

| Easter Egg | Coins | XP | Badge Rarity |
|-----------|-------|----|-------------|
| Baile de la Planta | 25 | 0 | Uncommon |
| La Respuesta | 42 | 0 | Rare |
| Buho Nocturno | 30 | 0 | Uncommon |
| Sabio del Campo | 200 | 500 | Epic |
| Risa Verde | 0 | 0 | Uncommon |
| Explorador Curioso | 50 | 0 | Uncommon |
| Terremoto | 15 | 0 | Uncommon |
| Lluvia Magica | 20 | 0 | Uncommon |
| Corona del Titan | 500 | 1000 | Legendary |
| Pionero | 300 | 750 | Epic |
| **TOTAL** | **1,182** | **2,250** | 5 Uncommon, 1 Rare, 2 Epic, 1 Legendary |

The total reward is deliberately modest. Easter eggs are about delight and discovery, not economy-breaking coin injections. The real value is in the exclusive cosmetics and the shareable moments.
