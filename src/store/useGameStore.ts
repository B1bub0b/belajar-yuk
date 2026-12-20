import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { PlayerProgress } from '../types/game';

interface GameStoreState extends PlayerProgress {
  completeLevel: (levelId: string, starsEarned: number, coinsEarned: number, nextLevelId?: string) => void;
  purchaseItem: (itemId: string, price: number) => boolean;
  equipPlane: (itemId: string) => void;
  toggleSound: () => void;
  resetProgress: () => void;
}

const INITIAL_PROGRESS: PlayerProgress = {
  coins: 50,
  starsByLevel: {},
  unlockedLevelIds: ['qh-level-1'],
  purchasedItems: ['plane-buraq-basic'],
  equippedPlaneId: 'plane-buraq-basic',
  soundEnabled: true,
};

export const useGameStore = create<GameStoreState>()(
  persist(
    (set, get) => ({
      ...INITIAL_PROGRESS,

      completeLevel: (levelId, starsEarned, coinsEarned, nextLevelId) => {
        set((state) => {
          const prevStars = state.starsByLevel[levelId] ?? 0;
          const nextStars = Math.max(prevStars, starsEarned);
          const unlocked = new Set(state.unlockedLevelIds);
          unlocked.add(levelId);
          if (nextLevelId) {
            unlocked.add(nextLevelId);
          }
          return {
            coins: state.coins + coinsEarned,
            starsByLevel: {
              ...state.starsByLevel,
              [levelId]: nextStars,
            },
            unlockedLevelIds: Array.from(unlocked),
          };
        });
      },

      purchaseItem: (itemId, price) => {
        const { coins, purchasedItems } = get();
        if (purchasedItems.includes(itemId) || coins < price) {
          return false;
        }
        set({
          coins: coins - price,
          purchasedItems: [...purchasedItems, itemId],
          equippedPlaneId: itemId,
        });
        return true;
      },

      equipPlane: (itemId) => {
        const { purchasedItems } = get();
        if (!purchasedItems.includes(itemId)) {
          return;
        }
        set({ equippedPlaneId: itemId });
      },

      toggleSound: () => {
        set((state) => ({ soundEnabled: !state.soundEnabled }));
      },

      resetProgress: () => {
        set({ ...INITIAL_PROGRESS });
      },
    }),
    {
      name: 'petualangan-4-pulau-progress-v1',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
