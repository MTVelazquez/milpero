# SmartGrow Sound & Haptic Design Specification

> Audio and vibration feedback system for the "Guardian del Campo" experience.
>
> Created: 2026-03-31
> Design principle: Every sound and vibration must feel **organic, warm, and agricultural** -- not arcade-like. Think wooden instruments, water drops, leaves rustling. The palette should evoke a garden, not a casino.

---

## Constraints

- **Total audio budget**: < 500 KB (all 14 sounds combined, compressed as `.webm` + `.mp3` fallback).
- **Format**: WebM Opus (primary), MP3 (fallback for Safari < 17).
- **Implementation**: Web Audio API with `AudioContext` for low-latency playback.
- **Haptics**: Web Vibration API (`navigator.vibrate()`), Android only (iOS Safari does not support Vibration API; use CSS animations as visual fallback on iOS).
- **User control**: Global mute toggle stored in `localStorage` key `sg:mute`. Separate toggles for sound and haptics.

---

## Part 1: Audio Events (14 sounds)

### 1. XP Gain (`xp-gain`)

| Property | Value |
|---|---|
| **Trigger** | Any XP award event (`sg:xp` dispatch) |
| **Character** | Short ascending chime. Two notes: root + major third, like a wooden xylophone. Warm, organic. |
| **Duration** | 300ms |
| **Volume** | 0.4 (40%) |
| **File target** | < 15 KB |
| **Notes** | Pitch shifts up slightly for larger XP amounts (>50 XP). Use `playbackRate` 1.0 for normal, 1.1 for large gains. |

### 2. Level Up (`level-up`)

| Property | Value |
|---|---|
| **Trigger** | Level progression threshold reached |
| **Character** | Ascending arpeggio, 4 notes (major chord + octave). Rich, celebratory. Marimba or kalimba timbre. Slight reverb tail. |
| **Duration** | 1200ms |
| **Volume** | 0.6 (60%) |
| **File target** | < 50 KB |
| **Notes** | Plays simultaneously with the `LevelUpCelebration` confetti animation (1000ms token). Sound slightly outlasts the visual. |

### 3. Correct Answer (`correct`)

| Property | Value |
|---|---|
| **Trigger** | Correct response in any mini-game or trivia question |
| **Character** | Single bright ping. Clean, confident. Like a raindrop hitting a leaf. High register. |
| **Duration** | 200ms |
| **Volume** | 0.35 (35%) |
| **File target** | < 8 KB |
| **Notes** | Must feel distinct from `xp-gain`. Higher pitch, shorter decay. |

### 4. Wrong Answer (`wrong`)

| Property | Value |
|---|---|
| **Trigger** | Incorrect response in any mini-game or trivia question |
| **Character** | Low, soft "bonk." Muted wooden thud. Not punishing -- informational. Think: a coconut gently tapped. |
| **Duration** | 250ms |
| **Volume** | 0.3 (30%) |
| **File target** | < 10 KB |
| **Notes** | Must NOT feel harsh. The Master Plan emphasizes loss aversion without punishment. This sound says "try again" not "you failed." |

### 5. Streak Milestone (`streak`)

| Property | Value |
|---|---|
| **Trigger** | Streak counter increments (daily, on first qualifying action) |
| **Character** | Warm crackling fire sound + short ascending tone. Evokes the streak flame icon. |
| **Duration** | 800ms |
| **Volume** | 0.5 (50%) |
| **File target** | < 30 KB |
| **Notes** | At streak milestones (7, 30, 100), layer an additional harmonic. Use `playbackRate` to differentiate: 1.0 normal, 1.05 for 7-day, 1.1 for 30-day. |

### 6. Heart Lost (`heart-lost`)

| Property | Value |
|---|---|
| **Trigger** | Heart/life decremented |
| **Character** | Gentle descending two-note tone. Minor interval (root down to minor sixth). Slightly hollow, like a clay pot. |
| **Duration** | 400ms |
| **Volume** | 0.35 (35%) |
| **File target** | < 12 KB |
| **Notes** | Emotionally gentle but clearly communicates loss. Paired with haptic `heart-lost` pattern. |

### 7. Coin Earned (`coin`)

| Property | Value |
|---|---|
| **Trigger** | Coins added to user economy |
| **Character** | Metallic clink. One clean coin-drop sound. Satisfying but brief. Gold coin on wood. |
| **Duration** | 200ms |
| **Volume** | 0.3 (30%) |
| **File target** | < 8 KB |
| **Notes** | For bulk coin awards (>50 coins), play 3 rapid repetitions with 80ms spacing using `setTimeout`. |

### 8. Discovery (`discovery`)

| Property | Value |
|---|---|
| **Trigger** | Variable reward "Field Discovery" triggered during routine check |
| **Character** | Magical sparkle. Wind chime + subtle synth pad swell. Evokes finding something hidden in nature. |
| **Duration** | 900ms |
| **Volume** | 0.45 (45%) |
| **File target** | < 35 KB |
| **Notes** | This is the variable reward audio cue. Must feel special and rare. Longer and richer than routine sounds. |

### 9. Button Tap (`tap`)

| Property | Value |
|---|---|
| **Trigger** | Any primary or secondary button press (matching `BUTTON_PRESS` animation token) |
| **Character** | Micro-click. Soft, tactile. Like pressing a well-made physical button. Neutral timbre. |
| **Duration** | 50ms |
| **Volume** | 0.15 (15%) |
| **File target** | < 3 KB |
| **Notes** | This is the most frequently played sound. Must be subtle enough to not cause fatigue. Volume is intentionally low. |

### 10. Morning Briefing (`briefing`)

| Property | Value |
|---|---|
| **Trigger** | Morning Briefing screen opens |
| **Character** | Soft sunrise motif. Bird chirp + gentle ambient pad (2 notes, major second). Evokes dawn on a farm. |
| **Duration** | 1500ms |
| **Volume** | 0.4 (40%) |
| **File target** | < 55 KB |
| **Notes** | Plays once when the briefing screen mounts. Fades in over the first 200ms. This is the daily ritual sound -- it should become a Pavlovian trigger for engagement. |

### 11. Alert Received (`alert`)

| Property | Value |
|---|---|
| **Trigger** | New agricultural alert arrives |
| **Character** | Two-tone attention signal. Not alarming -- informational urgency. Like a gentle bell struck once. |
| **Duration** | 500ms |
| **Volume** | 0.5 (50%) |
| **File target** | < 15 KB |
| **Notes** | For high-severity alerts (`alta`), play at 0.6 volume and slightly lower pitch (`playbackRate: 0.95`). Must be audible but never panic-inducing. |

### 12. Mission Complete (`mission-complete`)

| Property | Value |
|---|---|
| **Trigger** | Daily or weekly mission marked complete |
| **Character** | Satisfying completion chord. Three notes ascending to a resolved major triad. Wooden mallet on tuned log. |
| **Duration** | 600ms |
| **Volume** | 0.45 (45%) |
| **File target** | < 20 KB |
| **Notes** | When all daily missions are complete (bonus chest), play `mission-complete` followed by `discovery` with 300ms gap for a layered celebration. |

### 13. Navigation (`nav`)

| Property | Value |
|---|---|
| **Trigger** | Bottom nav tab switch |
| **Character** | Ultra-subtle whoosh. Air movement. Almost subliminal. |
| **Duration** | 100ms |
| **Volume** | 0.1 (10%) |
| **File target** | < 4 KB |
| **Notes** | Optional -- some users find navigation sounds irritating. Default OFF; enable via sound settings. Stored in `localStorage` key `sg:nav-sound`. |

### 14. PlantaGuardiana Reaction (`plant-react`)

| Property | Value |
|---|---|
| **Trigger** | PlantaGuardiana emotion state changes (happy, excited, worried, etc.) |
| **Character** | Organic rustle. Leaves shaking gently. Slightly different pitch per emotion: higher = happy, lower = worried. |
| **Duration** | 400ms |
| **Volume** | 0.25 (25%) |
| **File target** | < 15 KB |
| **Notes** | Use `playbackRate` to differentiate emotions: happy=1.1, excited=1.2, neutral=1.0, worried=0.9, sad=0.85, sleeping=0.8 (very quiet, 0.1 volume). |

### Audio Budget Summary

| Sound | Target Size |
|---|---|
| xp-gain | 15 KB |
| level-up | 50 KB |
| correct | 8 KB |
| wrong | 10 KB |
| streak | 30 KB |
| heart-lost | 12 KB |
| coin | 8 KB |
| discovery | 35 KB |
| tap | 3 KB |
| briefing | 55 KB |
| alert | 15 KB |
| mission-complete | 20 KB |
| nav | 4 KB |
| plant-react | 15 KB |
| **Total** | **280 KB** (well within 500 KB budget) |

---

## Part 2: Haptic Patterns (9 vibrations)

All patterns use `navigator.vibrate()` with arrays of `[vibrate, pause, vibrate, ...]` in milliseconds.

### 1. XP Gain (`haptic-xp`)

| Property | Value |
|---|---|
| **Pattern** | `[15]` |
| **Intensity** | Light |
| **Description** | Single micro-pulse. Confirms the XP award without drawing attention. |

### 2. Level Up (`haptic-level-up`)

| Property | Value |
|---|---|
| **Pattern** | `[30, 50, 30, 50, 60]` |
| **Intensity** | Strong |
| **Description** | Three escalating pulses -- builds to a crescendo. Celebratory. |

### 3. Correct Answer (`haptic-correct`)

| Property | Value |
|---|---|
| **Pattern** | `[10, 30, 10]` |
| **Intensity** | Light |
| **Description** | Quick double-tap. Crisp confirmation. |

### 4. Wrong Answer (`haptic-wrong`)

| Property | Value |
|---|---|
| **Pattern** | `[40]` |
| **Intensity** | Medium |
| **Description** | Single longer pulse. Distinct from the short confirmation taps. Communicates "not quite" without harshness. |

### 5. Streak Milestone (`haptic-streak`)

| Property | Value |
|---|---|
| **Pattern** | `[20, 40, 20, 40, 20, 40, 40]` |
| **Intensity** | Medium-Strong |
| **Description** | Rhythmic triple-pulse that accelerates. Feels like a heartbeat quickening with excitement. |

### 6. Heart Lost (`haptic-heart-lost`)

| Property | Value |
|---|---|
| **Pattern** | `[50, 100, 30]` |
| **Intensity** | Medium |
| **Description** | One longer pulse, pause, one shorter pulse. A "deflating" feeling. |

### 7. Button Tap (`haptic-tap`)

| Property | Value |
|---|---|
| **Pattern** | `[8]` |
| **Intensity** | Very Light |
| **Description** | Barely perceptible micro-vibration. Physical confirmation of touch. |

### 8. Mission Complete (`haptic-mission`)

| Property | Value |
|---|---|
| **Pattern** | `[15, 30, 15, 30, 30]` |
| **Intensity** | Medium |
| **Description** | Two quick pulses followed by a slightly longer hold. Satisfying completion feel. |

### 9. Alert Received (`haptic-alert`)

| Property | Value |
|---|---|
| **Pattern** | `[30, 60, 30, 60, 50]` |
| **Intensity** | Medium-Strong |
| **Description** | Attention-getting double pulse. For `alta` severity, increase to `[40, 60, 40, 60, 70]`. |

---

## Part 3: Implementation Guide

### Audio System (`src/lib/soundEngine.ts`)

```typescript
// Sound engine — Web Audio API with preloading and mute support

const SOUNDS = {
  'xp-gain': '/sounds/xp-gain.webm',
  'level-up': '/sounds/level-up.webm',
  'correct': '/sounds/correct.webm',
  'wrong': '/sounds/wrong.webm',
  'streak': '/sounds/streak.webm',
  'heart-lost': '/sounds/heart-lost.webm',
  'coin': '/sounds/coin.webm',
  'discovery': '/sounds/discovery.webm',
  'tap': '/sounds/tap.webm',
  'briefing': '/sounds/briefing.webm',
  'alert': '/sounds/alert.webm',
  'mission-complete': '/sounds/mission-complete.webm',
  'nav': '/sounds/nav.webm',
  'plant-react': '/sounds/plant-react.webm',
} as const;

type SoundName = keyof typeof SOUNDS;

class SoundEngine {
  private ctx: AudioContext | null = null;
  private buffers = new Map<SoundName, AudioBuffer>();
  private muted = localStorage.getItem('sg:mute') === 'true';

  async init() {
    this.ctx = new AudioContext();
    // Preload all sounds in parallel
    const entries = Object.entries(SOUNDS) as [SoundName, string][];
    await Promise.all(entries.map(([name, url]) => this.load(name, url)));
  }

  private async load(name: SoundName, url: string) {
    if (!this.ctx) return;
    const res = await fetch(url);
    const buf = await res.arrayBuffer();
    this.buffers.set(name, await this.ctx.decodeAudioData(buf));
  }

  play(name: SoundName, opts?: { volume?: number; rate?: number }) {
    if (this.muted || !this.ctx) return;
    const buffer = this.buffers.get(name);
    if (!buffer) return;

    const source = this.ctx.createBufferSource();
    const gain = this.ctx.createGain();
    source.buffer = buffer;
    source.playbackRate.value = opts?.rate ?? 1.0;
    gain.gain.value = opts?.volume ?? 1.0;
    source.connect(gain).connect(this.ctx.destination);
    source.start();
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    localStorage.setItem('sg:mute', String(muted));
  }

  get isMuted() { return this.muted; }
}

export const soundEngine = new SoundEngine();
```

### Haptic System (`src/lib/hapticEngine.ts`)

```typescript
// Haptic engine — Web Vibration API wrapper

const PATTERNS = {
  'haptic-xp':         [15],
  'haptic-level-up':   [30, 50, 30, 50, 60],
  'haptic-correct':    [10, 30, 10],
  'haptic-wrong':      [40],
  'haptic-streak':     [20, 40, 20, 40, 20, 40, 40],
  'haptic-heart-lost': [50, 100, 30],
  'haptic-tap':        [8],
  'haptic-mission':    [15, 30, 15, 30, 30],
  'haptic-alert':      [30, 60, 30, 60, 50],
} as const;

type HapticName = keyof typeof PATTERNS;

class HapticEngine {
  private enabled = localStorage.getItem('sg:haptics') !== 'false';

  vibrate(name: HapticName) {
    if (!this.enabled) return;
    if (!('vibrate' in navigator)) return;
    navigator.vibrate(PATTERNS[name]);
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    localStorage.setItem('sg:haptics', String(enabled));
  }

  get isEnabled() { return this.enabled; }
}

export const hapticEngine = new HapticEngine();
```

### Combined Feedback Hook (`src/hooks/useFeedback.ts`)

```typescript
import { soundEngine } from '@/lib/soundEngine';
import { hapticEngine } from '@/lib/hapticEngine';

type FeedbackEvent =
  | 'xp-gain' | 'level-up' | 'correct' | 'wrong' | 'streak'
  | 'heart-lost' | 'coin' | 'discovery' | 'tap' | 'briefing'
  | 'alert' | 'mission-complete' | 'nav' | 'plant-react';

const HAPTIC_MAP: Partial<Record<FeedbackEvent, keyof typeof import('@/lib/hapticEngine').PATTERNS>> = {
  'xp-gain': 'haptic-xp',
  'level-up': 'haptic-level-up',
  'correct': 'haptic-correct',
  'wrong': 'haptic-wrong',
  'streak': 'haptic-streak',
  'heart-lost': 'haptic-heart-lost',
  'tap': 'haptic-tap',
  'mission-complete': 'haptic-mission',
  'alert': 'haptic-alert',
};

export function useFeedback() {
  const fire = (event: FeedbackEvent, opts?: { volume?: number; rate?: number }) => {
    soundEngine.play(event, opts);
    const haptic = HAPTIC_MAP[event];
    if (haptic) hapticEngine.vibrate(haptic as any);
  };

  return { fire };
}
```

### Integration Points

| Event | Where to call `fire()` | Sound | Haptic |
|---|---|---|---|
| XP awarded | `useProgresion` after XP mutation | `xp-gain` | `haptic-xp` |
| Level up | `LevelUpCelebration` on mount | `level-up` | `haptic-level-up` |
| Mini-game correct | Each mini-game's answer handler | `correct` | `haptic-correct` |
| Mini-game wrong | Each mini-game's answer handler | `wrong` | `haptic-wrong` |
| Streak increment | `useProgresion` streak update | `streak` | `haptic-streak` |
| Heart lost | Hearts system decrement | `heart-lost` | `haptic-heart-lost` |
| Coins earned | `useEconomia` coin mutation | `coin` | -- |
| Field discovery | Variable reward trigger | `discovery` | -- |
| Button press | Global button component `onPointerDown` | `tap` | `haptic-tap` |
| Briefing opens | Morning Briefing `useEffect` on mount | `briefing` | -- |
| Alert arrives | `useAlertas` new alert handler | `alert` | `haptic-alert` |
| Mission complete | `useMisiones` completion handler | `mission-complete` | `haptic-mission` |
| Tab switch | `BottomNav` tab handler | `nav` | -- |
| Plant state change | `plantaEmotionEngine` state transition | `plant-react` | -- |

### Settings UI

Add to Settings page:

- **Sound toggle**: "Sound effects" -- on/off. Calls `soundEngine.setMuted()`.
- **Haptics toggle**: "Vibration" -- on/off. Calls `hapticEngine.setEnabled()`.
- Both default to ON for new users.
- Web Audio API requires a user gesture to initialize `AudioContext`. Initialize `soundEngine.init()` on first tap/click after app load.

### File Structure

```
public/
  sounds/
    xp-gain.webm
    xp-gain.mp3
    level-up.webm
    level-up.mp3
    correct.webm
    correct.mp3
    wrong.webm
    wrong.mp3
    streak.webm
    streak.mp3
    heart-lost.webm
    heart-lost.mp3
    coin.webm
    coin.mp3
    discovery.webm
    discovery.mp3
    tap.webm
    tap.mp3
    briefing.webm
    briefing.mp3
    alert.webm
    alert.mp3
    mission-complete.webm
    mission-complete.mp3
    nav.webm
    nav.mp3
    plant-react.webm
    plant-react.mp3
src/
  lib/
    soundEngine.ts
    hapticEngine.ts
  hooks/
    useFeedback.ts
```

### Production Notes

1. **WebM Opus** at 48kbps mono is sufficient for UI sounds. Use `ffmpeg -i input.wav -c:a libopus -b:a 48k -ac 1 output.webm`.
2. **MP3 fallback** at 64kbps mono for Safari < 17: `ffmpeg -i input.wav -c:a libmp3lame -b:a 64k -ac 1 output.mp3`.
3. Sound assets should be created by a sound designer familiar with organic/nature palettes. Reference: Monument Valley, Alto's Adventure, Forest app.
4. Test on low-end Android devices (common in rural Mexico) to ensure `AudioContext` does not cause frame drops.
5. The `navigator.vibrate()` API is a no-op on iOS -- this is expected. No polyfill needed; the visual animations from the design tokens provide sufficient feedback on iOS.
