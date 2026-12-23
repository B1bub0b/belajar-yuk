import type { BattleSummary, Question } from '../types/game';

export const SLOW_MOTION_SECONDS = 30;
export const CRITICAL_HIT_REMAINING_THRESHOLD = 18;
export const CRITICAL_HIT_BONUS_COINS = 10;
export const MAX_BATTLE_QUESTIONS = 8;
export const BASE_SHIELD = 5;
export const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

const ARABIC_REGEX = /[\u0600-\u06FF]/;
const LATIN_REGEX = /[A-Za-z]/;

export function isPureArabicText(text: string): boolean {
  return ARABIC_REGEX.test(text) && !LATIN_REGEX.test(text);
}

export function shuffleQuestionOptions(question: Question): Question {
  const indexed = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctIndex,
  }));

  for (let i = indexed.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }

  const newCorrectIndex = indexed.findIndex((item) => item.isCorrect) as 0 | 1 | 2 | 3;
  return {
    ...question,
    options: [
      indexed[0].text,
      indexed[1].text,
      indexed[2].text,
      indexed[3].text,
    ],
    correctIndex: newCorrectIndex,
  };
}

export function pickBattleQuestions(questions: Question[]): Question[] {
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled
    .slice(0, Math.min(MAX_BATTLE_QUESTIONS, shuffled.length))
    .map(shuffleQuestionOptions);
}

export function isCriticalAnswer(slowMoRemaining: number): boolean {
  return slowMoRemaining >= CRITICAL_HIT_REMAINING_THRESHOLD;
}

export function calculateBattleSummary(params: {
  levelId: string;
  rewardCoins: number;
  victory: boolean;
  correctCount: number;
  wrongCount: number;
  remainingShield: number;
  criticalCount: number;
}): BattleSummary {
  const {
    levelId,
    rewardCoins,
    victory,
    correctCount,
    wrongCount,
    remainingShield,
    criticalCount,
  } = params;
  const starsEarned = !victory ? 0 : wrongCount === 0 ? 3 : wrongCount === 1 ? 2 : 1;
  const baseCoins = victory ? rewardCoins : Math.max(15, correctCount * 15);
  const criticalBonusCoins = criticalCount * CRITICAL_HIT_BONUS_COINS;
  const coinsEarned = baseCoins + criticalBonusCoins;

  return {
    levelId,
    victory,
    starsEarned,
    coinsEarned,
    criticalCount,
    criticalBonusCoins,
    correctCount,
    wrongCount,
    remainingShield,
  };
}
