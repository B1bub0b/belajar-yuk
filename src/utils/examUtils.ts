import type { DomainScore, DomainWeight, ExamQuestion, ExamResult } from '../types/exam';
import type { Island } from '../types/game';
import { shuffleQuestionOptions } from './battleUtils';

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateExamQuestions(
  sourceIslands: Island[],
  weights: DomainWeight[]
): ExamQuestion[] {
  const selected: ExamQuestion[] = [];

  for (const weight of weights) {
    const island = sourceIslands.find((item) => item.id === weight.islandId);
    if (!island) continue;

    const pool = island.levels.flatMap((lvl) => lvl.questions);
    const picked = shuffleArray(pool).slice(0, Math.min(weight.count, pool.length));

    for (const rawQuestion of picked) {
      const shuffled = shuffleQuestionOptions(rawQuestion);
      selected.push({
        ...shuffled,
        domainId: island.id,
        domainName: island.shortName,
        domainColor: island.themeColor,
      });
    }
  }

  return shuffleArray(selected);
}

export function calculateExamResult(params: {
  levelId: string;
  rewardCoins: number;
  questions: ExamQuestion[];
  answers: Record<number, number>;
  elapsedSeconds: number;
  weights: DomainWeight[];
  previousBestScore: number;
}): ExamResult {
  const {
    levelId,
    rewardCoins,
    questions,
    answers,
    elapsedSeconds,
    weights,
    previousBestScore,
  } = params;

  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const domainMap = new Map<
    string,
    { domainId: ExamQuestion['domainId']; domainName: string; domainColor: string; correct: number; total: number }
  >();

  questions.forEach((question, index) => {
    const existing = domainMap.get(question.domainId) ?? {
      domainId: question.domainId,
      domainName: question.domainName,
      domainColor: question.domainColor,
      correct: 0,
      total: 0,
    };
    existing.total += 1;

    const chosen = answers[index];
    if (chosen === undefined) {
      unansweredCount += 1;
    } else if (chosen === question.correctIndex) {
      correctCount += 1;
      existing.correct += 1;
    } else {
      wrongCount += 1;
    }

    domainMap.set(question.domainId, existing);
  });

  const totalQuestions = questions.length;
  const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const coinsEarned = Math.round((score / 100) * rewardCoins);

  const orderedDomainIds = weights.map((w) => w.islandId);
  const domainScores: DomainScore[] = orderedDomainIds
    .map((id) => domainMap.get(id))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))
    .map((entry) => ({
      ...entry,
      percentage: entry.total > 0 ? Math.round((entry.correct / entry.total) * 100) : 0,
    }));

  return {
    levelId,
    score,
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    elapsedSeconds,
    coinsEarned,
    domainScores,
    isNewBest: score > previousBestScore,
  };
}

export function formatExamTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
