import { useState, useCallback, useMemo, useRef, useEffect } from 'react';

// ── Types ──────────────────────────────────────────────────────
export interface TriviaQuestion {
  id: string;
  pregunta: string;
  opciones: string[];
  respuestaCorrecta: number; // 0-3
  explicacion: string;
  categoria: string;
  dificultad: 'novato' | 'guardian' | 'maestro';
}

export type AnswerResult = 'correct' | 'incorrect' | 'timeout' | null;

export interface QuestionResult {
  questionId: string;
  selectedOption: number | null;
  result: AnswerResult;
  timeMs: number;
}

export interface TriviaStreak {
  current: number;
  max: number;
  lastPlayedDate: string; // YYYY-MM-DD
}

export interface TriviaStats {
  gamesPlayed: number;
  totalCorrect: number;
  totalQuestions: number;
  perfectGames: number;
  streak: TriviaStreak;
  scoreDistribution: Record<number, number>; // 0-5 -> count
}

// ── Constants ──────────────────────────────────────────────────
const QUESTIONS_PER_GAME = 5;
const XP_PER_CORRECT = 15;
const XP_PERFECT_BONUS = 25;
const XP_PARTICIPATION = 5;
const COINS_PER_CORRECT = 3;
const COINS_PERFECT_BONUS = 5;
const STORAGE_KEY_STREAK = 'sg_trivia_streak';
const STORAGE_KEY_STATS = 'sg_trivia_stats';
const STORAGE_KEY_PLAYED = 'sg_trivia_played';

// ── Helpers ────────────────────────────────────────────────────

/** Deterministic hash from a string — used to seed daily selection. */
function simpleHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0; // Convert to 32-bit int
  }
  return Math.abs(hash);
}

/** Get today's date as YYYY-MM-DD string (local time). */
export function getTodayKey(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

/** Select N questions deterministically based on date string. */
export function selectDailyQuestions(
  allQuestions: TriviaQuestion[],
  dateKey: string,
  count: number = QUESTIONS_PER_GAME,
): TriviaQuestion[] {
  if (allQuestions.length === 0) return [];
  const seed = simpleHash(dateKey + '_smartgrow_trivia');
  const pool = [...allQuestions];
  const selected: TriviaQuestion[] = [];

  // Fisher-Yates with seeded random
  let s = seed;
  const seededRandom = () => {
    s = (s * 1664525 + 1013904223) & 0x7fffffff;
    return s / 0x7fffffff;
  };

  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(seededRandom() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, Math.min(count, pool.length));
}

/** Generate shareable emoji grid. */
export function generateResultGrid(results: QuestionResult[], dateKey: string): string {
  const score = results.filter((r) => r.result === 'correct').length;
  const emojis = results
    .map((r) => (r.result === 'correct' ? '🟢' : '🔴'))
    .join('');
  return `Trivia SmartGrow 🌱 ${score}/${results.length}\n${emojis}`;
}

// ── Streak persistence ─────────────────────────────────────────

function loadStreak(): TriviaStreak {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_STREAK);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return { current: 0, max: 0, lastPlayedDate: '' };
}

function saveStreak(streak: TriviaStreak): void {
  try {
    localStorage.setItem(STORAGE_KEY_STREAK, JSON.stringify(streak));
  } catch { /* ignore */ }
}

function loadStats(): TriviaStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_STATS);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return {
    gamesPlayed: 0,
    totalCorrect: 0,
    totalQuestions: 0,
    perfectGames: 0,
    streak: loadStreak(),
    scoreDistribution: { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  };
}

function saveStats(stats: TriviaStats): void {
  try {
    localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(stats));
  } catch { /* ignore */ }
}

function hasPlayedToday(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY_PLAYED) === getTodayKey();
  } catch {
    return false;
  }
}

function markPlayedToday(): void {
  try {
    localStorage.setItem(STORAGE_KEY_PLAYED, getTodayKey());
  } catch { /* ignore */ }
}

// ── Hook ───────────────────────────────────────────────────────

export type TriviaPhase = 'intro' | 'playing' | 'feedback' | 'results';

export function useTrivia(allQuestions: TriviaQuestion[]) {
  const todayKey = useMemo(() => getTodayKey(), []);
  const dailyQuestions = useMemo(
    () => selectDailyQuestions(allQuestions, todayKey),
    [allQuestions, todayKey],
  );

  const [phase, setPhase] = useState<TriviaPhase>(() =>
    hasPlayedToday() ? 'results' : 'intro',
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState<QuestionResult[]>(() => {
    // If already played, load cached results
    if (hasPlayedToday()) {
      try {
        const cached = localStorage.getItem('sg_trivia_results_' + todayKey);
        if (cached) return JSON.parse(cached);
      } catch { /* ignore */ }
    }
    return [];
  });
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answerResult, setAnswerResult] = useState<AnswerResult>(null);
  const questionStartTime = useRef(Date.now());

  // Timer state
  const [timeLeft, setTimeLeft] = useState(30);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentQuestion = dailyQuestions[currentIndex] ?? null;
  const alreadyPlayed = hasPlayedToday() && results.length > 0;

  // Timer logic
  const startTimer = useCallback(() => {
    setTimeLeft(30);
    questionStartTime.current = Date.now();
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Handle timeout
  useEffect(() => {
    if (phase === 'playing' && timeLeft === 0) {
      handleAnswer(-1); // timeout
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, phase]);

  // Cleanup timer on unmount
  useEffect(() => () => stopTimer(), [stopTimer]);

  const startGame = useCallback(() => {
    if (alreadyPlayed) return;
    setPhase('playing');
    setCurrentIndex(0);
    setResults([]);
    setSelectedOption(null);
    setAnswerResult(null);
    startTimer();
  }, [alreadyPlayed, startTimer]);

  const handleAnswer = useCallback(
    (optionIndex: number) => {
      if (phase !== 'playing' || !currentQuestion) return;
      stopTimer();

      const elapsed = Date.now() - questionStartTime.current;
      const isTimeout = optionIndex === -1;
      const isCorrect = optionIndex === currentQuestion.respuestaCorrecta;
      const result: AnswerResult = isTimeout
        ? 'timeout'
        : isCorrect
          ? 'correct'
          : 'incorrect';

      setSelectedOption(isTimeout ? null : optionIndex);
      setAnswerResult(result);
      setPhase('feedback');

      const qr: QuestionResult = {
        questionId: currentQuestion.id,
        selectedOption: isTimeout ? null : optionIndex,
        result,
        timeMs: elapsed,
      };

      setResults((prev) => [...prev, qr]);
    },
    [phase, currentQuestion, stopTimer],
  );

  const nextQuestion = useCallback(() => {
    const nextIdx = currentIndex + 1;
    if (nextIdx >= dailyQuestions.length) {
      // Game over — persist
      setPhase('results');
      // We need the latest results — use a functional approach
      setResults((currentResults) => {
        const correct = currentResults.filter((r) => r.result === 'correct').length;

        // Update streak
        const streak = loadStreak();
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayKey = yesterday.toISOString().slice(0, 10);

        if (streak.lastPlayedDate === yesterdayKey) {
          streak.current += 1;
        } else if (streak.lastPlayedDate !== todayKey) {
          streak.current = 1;
        }
        streak.max = Math.max(streak.max, streak.current);
        streak.lastPlayedDate = todayKey;
        saveStreak(streak);

        // Update stats
        const stats = loadStats();
        stats.gamesPlayed += 1;
        stats.totalCorrect += correct;
        stats.totalQuestions += dailyQuestions.length;
        if (correct === dailyQuestions.length) stats.perfectGames += 1;
        stats.streak = streak;
        stats.scoreDistribution[correct] = (stats.scoreDistribution[correct] || 0) + 1;
        saveStats(stats);

        // Cache results for today
        try {
          localStorage.setItem('sg_trivia_results_' + todayKey, JSON.stringify(currentResults));
        } catch { /* ignore */ }
        markPlayedToday();

        return currentResults;
      });
    } else {
      setCurrentIndex(nextIdx);
      setSelectedOption(null);
      setAnswerResult(null);
      setPhase('playing');
      startTimer();
    }
  }, [currentIndex, dailyQuestions.length, todayKey, startTimer]);

  // Computed values
  const correctCount = results.filter((r) => r.result === 'correct').length;
  const isPerfect = correctCount === dailyQuestions.length && dailyQuestions.length > 0;
  const xpEarned = correctCount === 0
    ? XP_PARTICIPATION
    : correctCount * XP_PER_CORRECT + (isPerfect ? XP_PERFECT_BONUS : 0);
  const coinsEarned = correctCount * COINS_PER_CORRECT + (isPerfect ? COINS_PERFECT_BONUS : 0);

  const shareText = useMemo(
    () => (results.length === dailyQuestions.length ? generateResultGrid(results, todayKey) : ''),
    [results, dailyQuestions.length, todayKey],
  );

  const streak = useMemo(() => loadStreak(), [phase]); // reload when phase changes
  const stats = useMemo(() => loadStats(), [phase]);

  return {
    // State
    phase,
    currentIndex,
    currentQuestion,
    dailyQuestions,
    results,
    selectedOption,
    answerResult,
    timeLeft,
    alreadyPlayed,

    // Computed
    correctCount,
    xpEarned,
    coinsEarned,
    isPerfect,
    shareText,
    streak,
    stats,
    totalQuestions: dailyQuestions.length,

    // Actions
    startGame,
    handleAnswer,
    nextQuestion,
  };
}
