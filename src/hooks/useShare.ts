// ──────────────────────────────────────────────────────────────
// useShare — WhatsApp-optimized sharing utilities
// Generates shareable text for trivia grids, achievements,
// streaks, monthly reports, and league promotions.
// ──────────────────────────────────────────────────────────────

import { useCallback } from 'react';

// ── Types ────────────────────────────────────────────────────

export interface TriviaShareData {
  dayNumber: number;
  /** Per-question result: 'correct' | 'wrong' | 'timeout' */
  results: Array<'correct' | 'wrong' | 'timeout'>;
  score: number;
  total: number;
  timeSeconds: number;
  streak: number;
}

export interface AchievementShareData {
  name: string;
  description: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  dateEarned: string; // ISO date
}

export interface StreakShareData {
  days: number;
  plantaState: string; // e.g. 'celebrando', 'orgullosa'
}

export interface MonthlyReportShareData {
  month: string; // e.g. 'Marzo 2026'
  missionsCompleted: number;
  xpEarned: number;
  alertsResolved: number;
  level: number;
  levelName: string;
  streakBest: number;
}

export interface LeagueShareData {
  leagueName: string;
  rank: number;
  cohortSize: number;
  previousLeague: string;
}

export type ShareCardData =
  | ({ type: 'trivia' } & TriviaShareData)
  | ({ type: 'achievement' } & AchievementShareData)
  | ({ type: 'streak' } & StreakShareData)
  | ({ type: 'monthly' } & MonthlyReportShareData)
  | ({ type: 'league' } & LeagueShareData);

// ── Helpers ──────────────────────────────────────────────────

const TRIVIA_EMOJI: Record<string, string> = {
  correct: '\u{1F7E9}', // green square
  wrong: '\u{1F7E8}',   // yellow square
  timeout: '\u{1F7E5}', // red square
};

const RARITY_EMOJI: Record<string, string> = {
  common: '\u{26AA}',
  uncommon: '\u{1F7E2}',
  rare: '\u{1F535}',
  epic: '\u{1F7E3}',
  legendary: '\u{1F7E1}',
};

function buildTriviaGrid(results: TriviaShareData['results']): string {
  return results.map((r) => TRIVIA_EMOJI[r]).join('');
}

// ── Text generators ──────────────────────────────────────────

function generateTriviaText(data: TriviaShareData): string {
  const grid = buildTriviaGrid(data.results);
  const lines = [
    `\u{1F331} Trivia Agricola \u2014 Dia #${data.dayNumber}`,
    '',
    grid,
    '',
    `${data.score}/${data.total} correctas | \u23F1\uFE0F ${data.timeSeconds}s | \u{1F525} Racha: ${data.days} dias`,
    '',
    'smartgrow.app/trivia',
  ];
  // Fix: use streak from data
  lines[4] = `${data.score}/${data.total} correctas | \u23F1\uFE0F ${data.timeSeconds}s | \u{1F525} Racha: ${data.streak} dias`;
  return lines.join('\n');
}

function generateAchievementText(data: AchievementShareData): string {
  const emoji = RARITY_EMOJI[data.rarity] ?? '\u{1F3C5}';
  return [
    `${emoji} Logro Desbloqueado en SmartGrow!`,
    '',
    `\u{1F3C6} ${data.name}`,
    data.description,
    '',
    `Rareza: ${data.rarity.charAt(0).toUpperCase() + data.rarity.slice(1)}`,
    '',
    'SmartGrow \u2014 Guardian del Campo',
    'smartgrow.app',
  ].join('\n');
}

function generateStreakText(data: StreakShareData): string {
  return [
    `\u{1F525} ${data.days} dias de racha en SmartGrow!`,
    '',
    `Mi PlantaGuardiana esta ${data.plantaState} \u{1F331}`,
    '',
    data.days >= 30
      ? '\u{1F4AA} Un mes completo cuidando el campo!'
      : `\u{1F33E} Cada dia cuenta \u2014 ya llevo ${data.days} dias seguidos.`,
    '',
    'SmartGrow \u2014 Guardian del Campo',
    'smartgrow.app',
  ].join('\n');
}

function generateMonthlyText(data: MonthlyReportShareData): string {
  return [
    `\u{1F4CA} Mi Resumen de ${data.month} en SmartGrow`,
    '',
    `\u{1F3AF} Misiones completadas: ${data.missionsCompleted}`,
    `\u2B50 XP ganado: ${data.xpEarned.toLocaleString()}`,
    `\u{1F6A8} Alertas resueltas: ${data.alertsResolved}`,
    `\u{1F525} Mejor racha: ${data.streakBest} dias`,
    `\u{1F33F} Nivel: ${data.level} \u2014 ${data.levelName}`,
    '',
    'SmartGrow \u2014 Guardian del Campo',
    'smartgrow.app',
  ].join('\n');
}

function generateLeagueText(data: LeagueShareData): string {
  return [
    `\u{1F3C6} Subi a Liga ${data.leagueName}!`,
    '',
    `\u{1F4C8} Rango: #${data.rank} de ${data.cohortSize}`,
    `\u{1F199} Antes: Liga ${data.previousLeague}`,
    '',
    'SmartGrow \u2014 Guardian del Campo',
    'smartgrow.app',
  ].join('\n');
}

// ── Public generator ─────────────────────────────────────────

export function generateShareText(card: ShareCardData): string {
  switch (card.type) {
    case 'trivia':
      return generateTriviaText(card);
    case 'achievement':
      return generateAchievementText(card);
    case 'streak':
      return generateStreakText(card);
    case 'monthly':
      return generateMonthlyText(card);
    case 'league':
      return generateLeagueText(card);
    default:
      return '';
  }
}

// ── Hook ─────────────────────────────────────────────────────

export function useShare() {
  const copyToClipboard = useCallback(async (text: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for older browsers / insecure contexts
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  }, []);

  const shareCard = useCallback(
    async (title: string, text: string): Promise<void> => {
      // Prefer native Web Share API (works well on mobile / WhatsApp)
      if (navigator.share) {
        try {
          await navigator.share({ title, text });
          return;
        } catch (err) {
          // User cancelled or share failed — fall through to clipboard
          if ((err as DOMException)?.name === 'AbortError') return;
        }
      }
      // Fallback: copy to clipboard
      await copyToClipboard(text);
    },
    [copyToClipboard],
  );

  const shareCardData = useCallback(
    async (card: ShareCardData): Promise<void> => {
      const text = generateShareText(card);
      const title =
        card.type === 'trivia'
          ? 'Trivia Agricola'
          : card.type === 'achievement'
            ? 'Logro SmartGrow'
            : card.type === 'streak'
              ? 'Racha SmartGrow'
              : card.type === 'monthly'
                ? 'Resumen Mensual'
                : 'Liga SmartGrow';
      await shareCard(title, text);
    },
    [shareCard],
  );

  return {
    copyToClipboard,
    shareCard,
    shareCardData,
    generateShareText,
  };
}
