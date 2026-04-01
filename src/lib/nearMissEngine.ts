// ──────────────────────────────────────────────────────────────
// SmartGrow Near-Miss & Endowed Progress Engine
// Candy Crush-style "SO CLOSE!" feedback + pre-filled mission progress
// ──────────────────────────────────────────────────────────────

// ── Near-Miss ────────────────────────────────────────────────

export interface NearMissResult {
  isNearMiss: boolean;
  /** e.g. "¡Casi! Te faltó solo 1 respuesta" */
  message: string;
  /** e.g. "La próxima la logras, Guardián" */
  encouragement: string;
  /** Bonus XP offered if the player retries immediately */
  retryIncentive?: { xp: number; text: string };
  /** How close they were, as 0-1 ratio (useful for UI) */
  closenessRatio: number;
  /** The raw deficit (maxScore - score) */
  deficit: number;
}

const ENCOURAGEMENTS = [
  '¡La próxima la logras, Guardián!',
  '¡Estuviste muy cerca! Inténtalo de nuevo.',
  '¡Un poco más y lo consigues!',
  '¡No te rindas! Ya casi lo tienes.',
  '¡Eso estuvo increíble! Solo falta un empujón.',
];

/**
 * Check whether a score qualifies as a "near miss".
 *
 * @param score      The player's score (e.g. 4 correct answers, 85 points)
 * @param maxScore   The maximum possible score (e.g. 5 questions, 100 points)
 * @param threshold  Minimum ratio to count as near-miss (default 0.8 = 80%)
 * @returns          NearMissResult with feedback strings and retry incentive
 */
export function checkNearMiss(
  score: number,
  maxScore: number,
  threshold = 0.8,
): NearMissResult {
  if (maxScore <= 0) {
    return {
      isNearMiss: false,
      message: '',
      encouragement: '',
      closenessRatio: 0,
      deficit: 0,
    };
  }

  const ratio = score / maxScore;
  const deficit = maxScore - score;
  const isNearMiss = ratio >= threshold && ratio < 1;

  if (!isNearMiss) {
    return {
      isNearMiss: false,
      message: ratio >= 1
        ? '¡Perfecto! Puntuación máxima.'
        : `Obtuviste ${score} de ${maxScore}.`,
      encouragement: '',
      closenessRatio: ratio,
      deficit,
    };
  }

  // Build a contextual message based on how close they were
  const message =
    deficit === 1
      ? `¡Casi! Te faltó solo 1 punto.`
      : `¡Casi! ${score}/${maxScore} — te faltaron solo ${deficit}.`;

  // Pick a random encouragement
  const encouragement =
    ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)];

  // Retry incentive: closer = bigger bonus (10-25 XP)
  const bonusXP = Math.round(10 + (ratio - threshold) / (1 - threshold) * 15);
  const retryIncentive = {
    xp: bonusXP,
    text: `+${bonusXP} XP bonus si reintentas ahora`,
  };

  return {
    isNearMiss: true,
    message,
    encouragement,
    retryIncentive,
    closenessRatio: ratio,
    deficit,
  };
}

// ── Endowed Progress ─────────────────────────────────────────

export interface EndowedProgress {
  /** Pre-filled amount (e.g. 2 out of 10) */
  currentProgress: number;
  /** Total required to complete the mission */
  maxProgress: number;
  /** e.g. "¡Ya llevas 2 de 10! Empezaste con ventaja" */
  message: string;
  /** The endowed fraction as 0-1 */
  endowedRatio: number;
}

/**
 * Calculate how much "free" progress a new mission starts with.
 *
 * - Level 0-2 (new users): 20% endowed
 * - Level 3-4:             10% endowed
 * - Level 5+:               0% (experienced users don't need the nudge)
 *
 * @param missionType  Type key (e.g. "weekly", "daily", "special")
 * @param userLevel    The user's current level (0-based)
 * @param totalSteps   Total steps in the mission (default 10)
 */
export function calculateEndowedProgress(
  missionType: string,
  userLevel: number,
  totalSteps = 10,
): EndowedProgress {
  // Determine endowed percentage based on level
  let endowedPct: number;
  if (userLevel >= 5) {
    endowedPct = 0;
  } else if (userLevel >= 3) {
    endowedPct = 0.1;
  } else {
    endowedPct = 0.2;
  }

  // Special missions get a slightly smaller endowment (they're prestigious)
  if (missionType === 'special' || missionType === 'legendary') {
    endowedPct = Math.max(0, endowedPct - 0.05);
  }

  const endowed = Math.max(0, Math.round(totalSteps * endowedPct));
  const remaining = totalSteps - endowed;

  const message =
    endowed > 0
      ? `¡Ya llevas ${endowed} de ${totalSteps}! Completa ${remaining} más.`
      : `Completa ${totalSteps} para terminar la misión.`;

  return {
    currentProgress: endowed,
    maxProgress: totalSteps,
    message,
    endowedRatio: endowed / totalSteps,
  };
}
