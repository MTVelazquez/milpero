# Referral System: "Invita a un Vecino"

> Agent Y2 — Referral System Designer
>
> Date: 2026-03-31
>
> Depends on: `docs/MASTER_PLAN.md` (Guardian del Campo narrative, retention stack, economy system)

---

## Table of Contents

1. [Design Philosophy](#1-design-philosophy)
2. [Referral Mechanics](#2-referral-mechanics)
3. [Referral Flow](#3-referral-flow)
4. [Tracking & Fraud Prevention](#4-tracking--fraud-prevention)
5. [Milestone Rewards](#5-milestone-rewards)
6. [Database Schema](#6-database-schema)
7. [Integration with Existing Systems](#7-integration-with-existing-systems)
8. [Implementation Spec](#8-implementation-spec)

---

## 1. Design Philosophy

The referral system follows the "Guardian del Campo" narrative established in the Master Plan. A referral is not a cold marketing action -- it is a **guardian recruiting another guardian** to protect their region's agriculture. The language, rewards, and progression all reinforce this story.

Key principles:

- **Narrative-first**: The referrer is an "Embajador" (Ambassador) who brings new guardians into the fold. The referred user is a "protegido" (protege) who gets a head start thanks to their neighbor's recommendation.
- **Delayed gratification**: Rewards unlock only after the referred user completes Day 3 of onboarding. This prevents gaming and ensures both parties are invested.
- **Rural-optimized sharing**: WhatsApp is the primary channel (90%+ penetration in rural Mexico). QR codes serve offline/in-person sharing at cooperativas and mercados.
- **Compounding value**: Milestone rewards at 1, 5, 10, and 25 referrals create long-term motivation beyond the one-time coin bonus.

---

## 2. Referral Mechanics

### What the referrer receives

| Reward | When | System |
|--------|------|--------|
| **100 coins** | When referred user completes Day 3 onboarding | `useEconomia.gainMonedas(100)` |
| **"Embajador" badge** | On first successful referral | `useLogros.unlockLogro('embajador')` |
| **50 bonus XP/day for 7 days** | When referred user completes Day 3 onboarding | `useProgresion.awardXP` with `referral_bonus` source |

### What the referred user receives

| Reward | When | System |
|--------|------|--------|
| **50 coins** | Immediately upon signup via referral link | `useEconomia.gainMonedas(50)` |
| **1 streak freeze** | Immediately upon signup via referral link | `useEconomia.updateEconomia({ streak_freezes: 1 })` |
| **Endowed progress indicator** | On first open | UI shows "Day 1 / 7" with progress bar already at ~15% (endowed progress effect) |
| **50 bonus XP/day for 7 days** | After completing Day 3 onboarding | `useProgresion.awardXP` with `referral_bonus` source |

### Mutual reward

When the referred user completes Day 3 of the onboarding hook (as defined in Master Plan Section 5), both users receive:

- 7-day XP boost (1.5x multiplier on all XP earned)
- A narrative event: "Tu vecino [Name] se unio como Guardian. Juntos protegen la region."

---

## 3. Referral Flow

### 3.1 Where the invite button lives

The invite action appears in three locations, ordered by visibility:

**Primary: PerfilHub (`/perfil`)**
- A prominent card below the PlantaGuardiana section and above the narrative timeline.
- Card design: Green gradient background matching `BRAND.green`, icon of two plants side by side.
- Headline: "Invita a un vecino"
- Subtext: "Gana 100 monedas y el badge de Embajador"
- Tap opens the share sheet (Section 3.2).

**Secondary: Post-achievement celebration**
- After any achievement unlock (`AchievementToast`), a "Comparte tu logro" button appears.
- Tapping opens the share sheet with a pre-filled message that includes the user's achievement AND their referral link.
- This leverages the dopamine peak of achievement unlock to drive sharing.

**Tertiary: Settings page (`/settings`)**
- Under a "Programa de Referidos" section.
- Shows: referral code, number of successful referrals, progress toward next milestone.
- "Copiar enlace" and "Compartir" buttons.

### 3.2 Share methods

The share sheet presents four options in this order (optimized for rural Mexico usage patterns):

```
┌─────────────────────────────────┐
│   Invita a un vecino            │
│   Gana 100 monedas + badge      │
│                                 │
│  ┌──────────┐  ┌──────────┐    │
│  │ WhatsApp │  │   SMS    │    │
│  └──────────┘  └──────────┘    │
│  ┌──────────┐  ┌──────────┐    │
│  │Copiar    │  │ Codigo   │    │
│  │enlace    │  │   QR     │    │
│  └──────────┘  └──────────┘    │
│                                 │
│  Tu codigo: JUAN-7K3M          │
│  Referidos exitosos: 3/5       │
│  ████████░░ → Borde dorado     │
└─────────────────────────────────┘
```

**WhatsApp (primary)**
- Uses `https://wa.me/?text={encoded_message}` deep link.
- Pre-filled message (see Section 3.3).

**SMS**
- Uses `sms:?body={encoded_message}` URI scheme.
- Same message template, shortened for SMS.

**Copy link**
- Copies `smartgrow.app/invite/{code}` to clipboard.
- Toast confirmation: "Enlace copiado"

**QR Code**
- Generates QR code encoding `smartgrow.app/invite/{code}`.
- Rendered client-side using a lightweight QR library (e.g., `qrcode.react`).
- Includes "Escanea para unirte" text below the QR.
- Designed for in-person sharing at cooperativas, mercados, or reuniones de ejido.

### 3.3 Invite message template (Mexican Spanish)

**WhatsApp / SMS message:**

```
Oye, estoy usando SmartGrow para cuidar mi parcela y esta muy bueno.
Te monitorea el clima, las plagas y te avisa si algo anda mal.

Unete con mi enlace y te dan 50 monedas gratis + ventajas para empezar:
smartgrow.app/invite/{CODE}

Yo ya llevo {STREAK_DAYS} dias de racha cuidando mi campo.
```

Variables:
- `{CODE}` -- the user's referral code
- `{STREAK_DAYS}` -- current streak count (social proof / competitive nudge)

**Post-achievement variant:**

```
Acabo de desbloquear el logro "{ACHIEVEMENT_NAME}" en SmartGrow.

Es una app que te ayuda a cuidar tu parcela como si fuera un juego.
Unete con mi enlace y empiezas con 50 monedas:
smartgrow.app/invite/{CODE}
```

### 3.4 Deep link handling

**URL format:** `smartgrow.app/invite/{code}`

**Resolution flow:**

```
User taps link
    │
    ├── App installed? ──Yes──> Open app with ?ref={code} param
    │                           Store code in localStorage + cookie
    │                           Route to /onboarding?ref={code}
    │
    └── App not installed? ──> Open smartgrow.app/invite/{code} landing page
                                │
                                ├── Show: "Tu vecino {REFERRER_NAME} te invito"
                                │         PlantaGuardiana waving animation
                                │         "50 monedas gratis al registrarte"
                                │         [Registrate gratis] button
                                │
                                └── After signup, ref code persists from
                                    localStorage/cookie to link accounts
```

### 3.5 First-open experience for referred user

The referred user's Day 0 onboarding (Master Plan Section 5) is modified:

1. **Splash screen change**: Instead of "Welcome, Guardian," shows:
   - "Bienvenido, Guardian. **{REFERRER_NAME}** te invito a proteger tu campo."
   - PlantaGuardiana appears as a seed, but already with a tiny sprout (endowed progress visual).

2. **Immediate rewards display**: After the splash, a reward card appears:
   - "Tu vecino te regalo un kit de inicio:"
   - 50 coins (with coin animation)
   - 1 streak freeze ("Para que no pierdas tu racha si un dia no puedes entrar")
   - "Completa el Dia 3 y ambos ganan XP bonus por 7 dias"

3. **Onboarding continues normally** from Master Plan Day 0 steps 2-5.

4. **Day 3 milestone**: When the referred user completes Day 3:
   - Both users receive a push notification: "El plan funciono! Tu vecino y tu ganan XP bonus por 7 dias."
   - Narrative event logged for both users.
   - Referrer's coin reward (100) is credited.
   - 7-day XP multiplier (1.5x) activates for both.

---

## 4. Tracking & Fraud Prevention

### 4.1 Referral code generation

Each user gets a unique, human-readable referral code generated at account creation:

**Format:** `{FIRST_NAME}-{4_ALPHANUMERIC}`

Examples: `JUAN-7K3M`, `MARIA-X2PQ`, `PEDRO-9NRL`

Rules:
- Generated from `user.display_name` (first word, uppercased) + 4 random alphanumeric characters.
- Collision check on generation; regenerate if duplicate exists.
- Code is immutable once assigned (no code rotation to prevent confusion).
- Stored in `referral_codes` table with unique constraint.

### 4.2 Anti-fraud rules

| Rule | Implementation | Rationale |
|------|---------------|-----------|
| **No self-referral** | `referrals.referrer_id != referrals.referred_id` enforced as DB CHECK constraint. Also: same email domain check, same device fingerprint check. | Prevents coin farming via alt accounts. |
| **Day 3 gate** | Rewards only unlock when `progresion_usuario.onboarding_day >= 3` for the referred user. Checked via DB trigger or edge function. | Ensures the referred user is genuinely engaged, not a throwaway signup. |
| **One referrer per user** | `referrals.referred_id` has a UNIQUE constraint. A user can only be referred once. | Prevents multiple reward claims for the same user. |
| **Rate limit** | Maximum 10 referral reward payouts per referrer per calendar month. Invites can still be sent, but coin rewards cap at 1,000/month. | Prevents large-scale referral farming. |
| **Device fingerprint** | Store device fingerprint hash at signup. Flag if multiple referred accounts share the same device. Flagged accounts require manual review before rewards pay out. | Catches alt-account farming on shared devices. |
| **IP proximity check** | Soft flag (not block) if referrer and referred sign up from the same IP within 1 hour. | Catches obvious self-referral attempts without blocking legitimate family/neighbor signups on shared WiFi. |

### 4.3 Referral status lifecycle

```
PENDING ──> SIGNED_UP ──> ONBOARDING ──> COMPLETED ──> REWARDED
                                              │
                                              └──> EXPIRED (if Day 3 not reached within 14 days)
```

- `PENDING`: Invite sent, no signup yet.
- `SIGNED_UP`: Referred user created account with this code.
- `ONBOARDING`: Referred user is in the 7-day hook flow (Day 0-2).
- `COMPLETED`: Referred user reached Day 3. Rewards eligible.
- `REWARDED`: Coin/XP rewards disbursed to both parties.
- `EXPIRED`: Referred user did not reach Day 3 within 14 days. No rewards.

---

## 5. Milestone Rewards

Milestone rewards give referrers long-term motivation beyond the per-referral coin bonus. Each milestone maps to a visible cosmetic or title that signals social status.

| Milestone | Reward | Type | Visibility |
|-----------|--------|------|------------|
| **1 referral** | "Embajador" badge | Achievement (`logros_definicion`) | Badge gallery, profile |
| **5 referrals** | Gold border on avatar | Cosmetic (`economia_usuario.avatar_border`) | Profile, leaderboard, comments |
| **10 referrals** | Exclusive PlantaGuardiana skin: "Planta Comunitaria" | Cosmetic (`economia_usuario.planta_skin`) | PlantaGuardiana everywhere it renders |
| **25 referrals** | "Padrino del Campo" title | Title (`economia_usuario.titulo_activo`) | Below name on profile, leaderboard |

### Milestone unlock flow

After each successful referral (status = `REWARDED`):

1. Count total `REWARDED` referrals for this user.
2. Check against milestone thresholds.
3. If a new milestone is reached:
   - Unlock the corresponding reward.
   - Fire `LevelUpCelebration`-style modal with milestone-specific copy.
   - Log narrative event: "Has alcanzado {N} referidos. Ahora eres {TITLE}."
   - For cosmetic rewards, auto-equip the item and show a preview.

### Achievement definitions to add to `logros_definicion`

```sql
INSERT INTO logros_definicion (id, nombre, descripcion, icono, categoria, rareza, orden) VALUES
('embajador',          'Embajador',           'Invita a tu primer vecino a SmartGrow',                      'users-plus',  'social', 'uncommon',  301),
('embajador_oro',      'Embajador de Oro',    'Invita a 5 vecinos a SmartGrow',                             'crown',       'social', 'rare',      302),
('guardian_comunidad',  'Guardian de la Comunidad', 'Invita a 10 vecinos a SmartGrow',                      'shield',      'social', 'epic',      303),
('padrino_del_campo',  'Padrino del Campo',   'Invita a 25 vecinos a SmartGrow — eres leyenda de tu region','star',        'social', 'legendary', 304);
```

---

## 6. Database Schema

### Table: `referral_codes`

Stores each user's unique referral code.

```sql
CREATE TABLE referral_codes (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  code          TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT referral_codes_user_id_unique UNIQUE (user_id),
  CONSTRAINT referral_codes_code_unique UNIQUE (code)
);

-- RLS: users can only read their own code
ALTER TABLE referral_codes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own referral code"
  ON referral_codes FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "System can insert referral codes"
  ON referral_codes FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

### Table: `referrals`

Tracks each referral relationship and its lifecycle.

```sql
CREATE TABLE referrals (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_id     UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  referred_id     UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  referral_code   TEXT NOT NULL REFERENCES referral_codes(code),
  status          TEXT NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending', 'signed_up', 'onboarding', 'completed', 'rewarded', 'expired')),
  referrer_rewarded BOOLEAN NOT NULL DEFAULT false,
  referred_rewarded BOOLEAN NOT NULL DEFAULT false,
  xp_boost_expires_at TIMESTAMPTZ,
  device_fingerprint TEXT,
  ip_address      INET,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  signed_up_at    TIMESTAMPTZ,
  completed_at    TIMESTAMPTZ,
  rewarded_at     TIMESTAMPTZ,

  CONSTRAINT referrals_no_self_referral CHECK (referrer_id != referred_id),
  CONSTRAINT referrals_referred_id_unique UNIQUE (referred_id)
);

CREATE INDEX idx_referrals_referrer ON referrals(referrer_id);
CREATE INDEX idx_referrals_status ON referrals(status);
CREATE INDEX idx_referrals_code ON referrals(referral_code);

-- RLS: referrers can see their own referrals
ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Referrers can read own referrals"
  ON referrals FOR SELECT
  USING (auth.uid() = referrer_id);

CREATE POLICY "Referred users can read own referral"
  ON referrals FOR SELECT
  USING (auth.uid() = referred_id);
```

### Table: `referral_rewards_log`

Audit log of all referral reward disbursements.

```sql
CREATE TABLE referral_rewards_log (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referral_id   UUID NOT NULL REFERENCES referrals(id) ON DELETE CASCADE,
  user_id       UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reward_type   TEXT NOT NULL CHECK (reward_type IN ('coins', 'xp_boost', 'streak_freeze', 'badge', 'cosmetic', 'title')),
  reward_value  TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE referral_rewards_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own reward log"
  ON referral_rewards_log FOR SELECT
  USING (auth.uid() = user_id);
```

### Migration file

Create as: `supabase/migrations/YYYYMMDD_create_referral_tables.sql` containing all three tables above plus the `logros_definicion` inserts.

---

## 7. Integration with Existing Systems

### 7.1 Integration with `useEconomia` (coins)

The `useEconomia` hook already exposes `gainMonedas` and `spendMonedas` mutations. The referral system uses these directly:

```typescript
// In the referral reward edge function or hook:
// Referrer reward (after referred user completes Day 3)
await gainMonedas.mutateAsync(100);

// Referred user reward (immediate on signup)
await gainMonedas.mutateAsync(50);
```

**New field on `economia_usuario`**: Add `avatar_border` (TEXT, default null) and `titulo_activo` (TEXT, default null) for milestone cosmetic rewards. The `planta_skin` field already exists.

```sql
ALTER TABLE economia_usuario
  ADD COLUMN IF NOT EXISTS avatar_border TEXT DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS titulo_activo TEXT DEFAULT NULL;
```

### 7.2 Integration with `useProgresion` (XP)

The `useProgresion` hook exposes `awardXP({ source, amount })`. The referral system needs:

**New XP source**: Add `'referral_bonus'` to the `XPSource` type in `src/types/gamificacion.ts`.

**XP boost multiplier**: During the 7-day bonus period, all XP awards are multiplied by 1.5x. Implementation:

```typescript
// In useProgresion.awardXP, check for active referral boost:
const hasReferralBoost = referralData?.xp_boost_expires_at
  && new Date(referralData.xp_boost_expires_at) > new Date();

const multiplier = hasReferralBoost ? 1.5 : 1.0;
const xpToAdd = Math.round((amount ?? XP_AMOUNTS[source] ?? 0) * multiplier);
```

**New XP amount**: Add to `src/lib/xpConfig.ts`:

```typescript
referral_bonus: 50, // Daily bonus XP during 7-day boost period
referral_signup: 25, // XP for the referrer when someone uses their code
```

### 7.3 Integration with `useLogros` (badges/achievements)

The `useLogros` hook exposes `unlockLogro(logroId)`. The referral milestones trigger badge unlocks:

```typescript
// After each successful referral, check milestones:
const totalReferrals = await countRewardedReferrals(userId);

if (totalReferrals >= 1)  await unlockLogro.mutateAsync('embajador');
if (totalReferrals >= 5)  await unlockLogro.mutateAsync('embajador_oro');
if (totalReferrals >= 10) await unlockLogro.mutateAsync('guardian_comunidad');
if (totalReferrals >= 25) await unlockLogro.mutateAsync('padrino_del_campo');
```

The `unlockLogro` mutation already handles duplicate attempts gracefully (ignores `23505` unique constraint violations), so calling it on every referral is safe.

### 7.4 Integration with narrative engine

Add referral-specific narrative templates to `src/lib/narrativeEngine.ts`:

```typescript
referral_sent: [
  "Has invitado a un vecino a unirse como Guardian.",
  "Tu invitacion esta en camino. Pronto tendras un aliado mas.",
],
referral_completed: [
  "{name} completo su tercer dia como Guardian. Ambos ganan XP bonus por 7 dias.",
  "Tu vecino {name} ya es parte del circulo. Juntos protegen la region.",
],
referral_milestone: [
  "Has alcanzado {count} referidos. Eres un verdadero {title}.",
  "{count} vecinos confiaron en ti. Tu comunidad crece, Guardian.",
],
```

### 7.5 Integration with notification system

Referral-related push notifications (to be implemented with the notification escalation system from Master Plan):

| Trigger | Recipient | Message |
|---------|-----------|---------|
| Referred user signs up | Referrer | "Tu vecino {name} acepto tu invitacion. Faltan 3 dias para tu recompensa." |
| Referred user completes Day 1 | Referrer | "{name} completo su primer patrullaje. Va por buen camino." |
| Referred user completes Day 3 | Both | "El plan funciono. Ambos ganan XP bonus x1.5 por 7 dias." |
| XP boost expires | Both | "Tu boost de XP por referido termino. Invita a otro vecino para reactivarlo." |
| Milestone reached | Referrer | "Desbloqueaste: {reward_name}. Eres {title}." |

---

## 8. Implementation Spec

### 8.1 New files to create

| File | Purpose |
|------|---------|
| `src/hooks/useReferidos.ts` | Hook: fetch referral code, referral list, send invite, check milestones |
| `src/components/referidos/InviteCard.tsx` | The "Invita a un vecino" card for PerfilHub |
| `src/components/referidos/ShareSheet.tsx` | Bottom sheet with WhatsApp, SMS, copy, QR options |
| `src/components/referidos/QRCodeDisplay.tsx` | QR code renderer for the referral link |
| `src/components/referidos/ReferralMilestoneModal.tsx` | Celebration modal for milestone unlocks |
| `src/components/referidos/ReferralLanding.tsx` | Landing page component for `/invite/{code}` |
| `src/pages/InviteLanding.tsx` | Page for `smartgrow.app/invite/{code}` |
| `supabase/functions/process-referral/index.ts` | Edge function: validate code, create referral record, disburse rewards |
| `supabase/functions/check-referral-milestones/index.ts` | Edge function: check and award milestone rewards |
| `supabase/migrations/YYYYMMDD_create_referral_tables.sql` | All referral tables + achievement inserts |

### 8.2 Modified files

| File | Change |
|------|--------|
| `src/pages/PerfilHub.tsx` | Add `<InviteCard />` below PlantaGuardiana section |
| `src/pages/Settings.tsx` | Add "Programa de Referidos" section |
| `src/components/gamificacion/AchievementToast.tsx` | Add "Comparte tu logro" button with referral link |
| `src/types/gamificacion.ts` | Add `'referral_bonus'` to `XPSource` union type |
| `src/lib/xpConfig.ts` | Add `referral_bonus` and `referral_signup` XP amounts |
| `src/lib/narrativeEngine.ts` | Add referral narrative templates |
| `src/hooks/useProgresion.ts` | Add XP multiplier check for active referral boost |
| `src/App.tsx` | Add `/invite/:code` route |

### 8.3 `useReferidos` hook API

```typescript
export function useReferidos() {
  return {
    // Data
    myCode: string | null,           // User's referral code
    referrals: Referral[],           // List of all referrals
    referralCount: number,           // Count of REWARDED referrals
    nextMilestone: MilestoneInfo,    // Next milestone threshold + reward
    hasActiveBoost: boolean,         // Whether XP boost is active
    boostExpiresAt: Date | null,     // When the current XP boost expires

    // Mutations
    generateCode: UseMutation,       // Generate referral code (called once at signup)
    shareViaWhatsApp: (msg?) => void,// Open WhatsApp with pre-filled message
    shareViaSMS: (msg?) => void,     // Open SMS with pre-filled message
    copyLink: () => void,            // Copy invite link to clipboard
    processInviteCode: UseMutation,  // Called during signup to link referral
  };
}
```

### 8.4 Edge function: `process-referral`

Triggered when a referred user completes Day 3 of onboarding.

```
Input: { referred_user_id: string }

Steps:
1. Look up referral record where referred_id = referred_user_id AND status = 'onboarding'
2. Verify progresion_usuario.onboarding_day >= 3
3. Update referral status to 'completed'
4. Credit referrer: 100 coins via economia_usuario
5. Activate 7-day XP boost for both (set xp_boost_expires_at = now() + 7 days)
6. Log rewards in referral_rewards_log
7. Check and award milestone badges for referrer
8. Update referral status to 'rewarded'
9. Send push notifications to both users
```

### 8.5 Route addition

In `src/App.tsx`:

```typescript
<Route path="/invite/:code" element={<InviteLanding />} />
```

The `InviteLanding` page:
- If user is logged in: show "Ya tienes cuenta" with option to share their own code.
- If user is not logged in: show referral landing with referrer's name, rewards preview, and signup CTA. Store `code` in `localStorage('sg_ref_code')` before redirecting to `/onboarding`.

---

## Appendix: Analytics Events

Track the following events for referral funnel analysis:

| Event | Properties | Trigger |
|-------|-----------|---------|
| `referral_share_opened` | `{ method: 'whatsapp' \| 'sms' \| 'copy' \| 'qr', source: 'perfil' \| 'achievement' \| 'settings' }` | User opens share sheet |
| `referral_share_completed` | `{ method }` | User completes a share action |
| `referral_link_opened` | `{ code, source: 'direct' \| 'whatsapp' \| 'sms' }` | Invite link is opened |
| `referral_signup` | `{ code, referrer_id }` | Referred user creates account |
| `referral_day3_completed` | `{ code, referrer_id, referred_id }` | Referred user hits Day 3 |
| `referral_rewarded` | `{ referrer_id, referred_id, coins, xp_boost }` | Rewards disbursed |
| `referral_milestone` | `{ user_id, milestone: 1\|5\|10\|25, reward }` | Milestone reached |
