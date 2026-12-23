import type { Island } from '../../types/game';

export const SKI_ISLAND: Island = {
    id: 'ski',
    name: 'Pulau SKI',
    shortName: 'SKI',
    description: 'Telusuri kisah keteladanan Nabi Muhammad SAW, sahabat, dan dakwah Islam di Nusantara.',
    landmark: 'Benteng Hijrah',
    themeColor: '#9A3412',
    surfaceTint: '#FFEDD5',
    levels: [
      {
        id: 'ski-level-1',
        islandId: 'ski',
        order: 1,
        title: 'Level 1: Hijrah ke Madinah',
        subtitle: 'Segera hadir di iterasi berikutnya',
        isPlayable: false,
        rewardCoins: 120,
        monster: {
          name: 'Badai Pasir',
          title: 'Penjaga Jalur Gurun',
          maxHp: 4,
          accentColor: '#9A3412',
        },
        briefingCards: [],
        questions: [],
      },
    ],
  };
