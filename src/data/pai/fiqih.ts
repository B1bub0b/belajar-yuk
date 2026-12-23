import type { Island } from '../../types/game';

export const FIQIH_ISLAND: Island = {
    id: 'fiqih',
    name: 'Pulau Fiqih',
    shortName: 'Fiqih',
    description: 'Latih tata cara thaharah, rukun shalat, zakat, dan puasa Ramadhan dengan tepat.',
    landmark: 'Dermaga Thaharah',
    themeColor: '#B45309',
    surfaceTint: '#FEF3C7',
    levels: [
      {
        id: 'fq-level-1',
        islandId: 'fiqih',
        order: 1,
        title: 'Level 1: Thaharah & Wudhu',
        subtitle: 'Segera hadir di iterasi berikutnya',
        isPlayable: false,
        rewardCoins: 120,
        monster: {
          name: 'Kabut Lupa',
          title: 'Penjaga Teluk Bersih',
          maxHp: 4,
          accentColor: '#B45309',
        },
        briefingCards: [],
        questions: [],
      },
    ],
  };
