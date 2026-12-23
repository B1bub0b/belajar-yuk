import type { IslandId, Level, Question } from './game';

export interface DomainWeight {
  islandId: IslandId;
  count: number;
}

export interface ExamLevelConfig {
  questionCount: number;
  durationSeconds: number;
  weights: DomainWeight[];
  tierLabel: string;
}

export interface ExamLevel extends Level {
  examConfig: ExamLevelConfig;
}

export interface ExamQuestion extends Question {
  domainId: IslandId;
  domainName: string;
  domainColor: string;
}

export interface DomainScore {
  domainId: IslandId;
  domainName: string;
  domainColor: string;
  correct: number;
  total: number;
  percentage: number;
}

export interface ExamResult {
  levelId: string;
  score: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  elapsedSeconds: number;
  coinsEarned: number;
  domainScores: DomainScore[];
  isNewBest: boolean;
}

export type ExamReviewFilter = 'all' | 'incorrect' | 'correct';
