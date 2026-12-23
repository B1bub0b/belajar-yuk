import type { DomainWeight, ExamLevel } from '../../types/exam';
import type { Island } from '../../types/game';

const ENGLISH_EXAM_WEIGHTS: DomainWeight[] = [
  { islandId: 'eng-grammar', count: 12 },
  { islandId: 'eng-reading', count: 6 },
  { islandId: 'eng-vocabulary', count: 6 },
  { islandId: 'eng-expressions', count: 6 },
];

const ENGLISH_TREASURE_LEVELS: ExamLevel[] = [
  {
    id: 'eng-treasure-1',
    islandId: 'eng-treasure',
    order: 1,
    title: 'Level 1: Bronze Chest',
    subtitle: 'Try Out CBT: 30 Soal • 30 Menit',
    isPlayable: true,
    rewardCoins: 200,
    monster: {
      name: 'Bronze Chest',
      title: 'CBT Simulation Starter',
      maxHp: 30,
      accentColor: '#B45309',
    },
    briefingCards: [],
    questions: [],
    examConfig: {
      questionCount: 30,
      durationSeconds: 1800,
      weights: ENGLISH_EXAM_WEIGHTS,
      tierLabel: 'Bronze',
    },
  },
  {
    id: 'eng-treasure-2',
    islandId: 'eng-treasure',
    order: 2,
    title: 'Level 2: Silver Chest',
    subtitle: 'Try Out CBT: 30 Soal • 27 Menit',
    isPlayable: true,
    rewardCoins: 250,
    monster: {
      name: 'Silver Chest',
      title: 'CBT Simulation Intermediate',
      maxHp: 30,
      accentColor: '#475569',
    },
    briefingCards: [],
    questions: [],
    examConfig: {
      questionCount: 30,
      durationSeconds: 1620,
      weights: ENGLISH_EXAM_WEIGHTS,
      tierLabel: 'Silver',
    },
  },
  {
    id: 'eng-treasure-3',
    islandId: 'eng-treasure',
    order: 3,
    title: 'Level 3: Gold Chest',
    subtitle: 'Try Out CBT: 30 Soal • 25 Menit',
    isPlayable: true,
    rewardCoins: 300,
    monster: {
      name: 'Gold Chest',
      title: 'CBT Simulation Advanced',
      maxHp: 30,
      accentColor: '#D97706',
    },
    briefingCards: [],
    questions: [],
    examConfig: {
      questionCount: 30,
      durationSeconds: 1500,
      weights: ENGLISH_EXAM_WEIGHTS,
      tierLabel: 'Gold',
    },
  },
  {
    id: 'eng-treasure-4',
    islandId: 'eng-treasure',
    order: 4,
    title: 'Level 4: Treasure Crown',
    subtitle: 'Try Out CBT: 30 Soal • 22 Menit',
    isPlayable: true,
    rewardCoins: 400,
    monster: {
      name: 'Treasure Crown',
      title: 'CBT Olympiad Speed Run',
      maxHp: 30,
      accentColor: '#991B1B',
    },
    briefingCards: [],
    questions: [],
    examConfig: {
      questionCount: 30,
      durationSeconds: 1320,
      weights: ENGLISH_EXAM_WEIGHTS,
      tierLabel: 'Crown',
    },
  },
];

export const ENGLISH_TREASURE_ISLAND: Island = {
  id: 'eng-treasure',
  name: 'Treasure Island',
  shortName: 'Try Out CBT',
  description:
    'Try Out CBT: Kumpulan Soal 4 Pulau Bahasa Inggris dengan timer global, navigasi soal, dan rapor per bidang.',
  landmark: 'Treasure Island',
  themeColor: '#B45309',
  surfaceTint: '#FEF3C7',
  mode: 'exam',
  levels: ENGLISH_TREASURE_LEVELS,
};
