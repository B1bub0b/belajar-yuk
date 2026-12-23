import type { DomainWeight, ExamLevel } from '../../types/exam';
import type { Island } from '../../types/game';

const PAI_EXAM_WEIGHTS: DomainWeight[] = [
  { islandId: 'quran-hadits', count: 10 },
  { islandId: 'akidah-akhlak', count: 6 },
  { islandId: 'fiqih', count: 7 },
  { islandId: 'ski', count: 7 },
];

const TREASURE_LEVELS: ExamLevel[] = [
  {
    id: 'tr-level-1',
    islandId: 'treasure',
    order: 1,
    title: 'Level 1: Peti Perunggu',
    subtitle: 'Try Out CBT: 30 Soal • 25 Menit',
    isPlayable: true,
    rewardCoins: 200,
    monster: {
      name: 'Peti Perunggu',
      title: 'Simulasi CBT Pemula',
      maxHp: 30,
      accentColor: '#B45309',
    },
    briefingCards: [],
    questions: [],
    examConfig: {
      questionCount: 30,
      durationSeconds: 1500,
      weights: PAI_EXAM_WEIGHTS,
      tierLabel: 'Perunggu',
    },
  },
  {
    id: 'tr-level-2',
    islandId: 'treasure',
    order: 2,
    title: 'Level 2: Peti Perak',
    subtitle: 'Try Out CBT: 30 Soal • 22 Menit',
    isPlayable: true,
    rewardCoins: 250,
    monster: {
      name: 'Peti Perak',
      title: 'Simulasi CBT Menengah',
      maxHp: 30,
      accentColor: '#475569',
    },
    briefingCards: [],
    questions: [],
    examConfig: {
      questionCount: 30,
      durationSeconds: 1320,
      weights: PAI_EXAM_WEIGHTS,
      tierLabel: 'Perak',
    },
  },
  {
    id: 'tr-level-3',
    islandId: 'treasure',
    order: 3,
    title: 'Level 3: Peti Emas',
    subtitle: 'Try Out CBT: 30 Soal • 20 Menit',
    isPlayable: true,
    rewardCoins: 300,
    monster: {
      name: 'Peti Emas',
      title: 'Simulasi CBT Mahir',
      maxHp: 30,
      accentColor: '#D97706',
    },
    briefingCards: [],
    questions: [],
    examConfig: {
      questionCount: 30,
      durationSeconds: 1200,
      weights: PAI_EXAM_WEIGHTS,
      tierLabel: 'Emas',
    },
  },
  {
    id: 'tr-level-4',
    islandId: 'treasure',
    order: 4,
    title: 'Level 4: Mahkota Harta Karun',
    subtitle: 'Try Out CBT: 30 Soal • 18 Menit',
    isPlayable: true,
    rewardCoins: 400,
    monster: {
      name: 'Mahkota Harta Karun',
      title: 'Simulasi CBT Olimpiade Cepat',
      maxHp: 30,
      accentColor: '#991B1B',
    },
    briefingCards: [],
    questions: [],
    examConfig: {
      questionCount: 30,
      durationSeconds: 1080,
      weights: PAI_EXAM_WEIGHTS,
      tierLabel: 'Mahkota',
    },
  },
];

export const TREASURE_ISLAND: Island = {
  id: 'treasure',
  name: 'Pulau Harta Karun',
  shortName: 'Try Out CBT',
  description:
    'Try Out CBT: Kumpulan Soal 4 Pulau. Latihan ujian simulasi Olimpiade PAI dengan timer global, navigasi soal, dan rapor per bidang.',
  landmark: 'Peti Harta Karun',
  themeColor: '#B45309',
  surfaceTint: '#FEF3C7',
  mode: 'exam',
  levels: TREASURE_LEVELS,
};
