import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { BattleTimerMode, PlayerProgress } from '../types/game';
import type { SubjectId } from '../types/subject';

interface GameStoreState extends PlayerProgress {
  setActiveSubject: (subjectId: SubjectId) => void;
  setBattleTimerMode: (mode: BattleTimerMode) => void;
  completeLevel: (levelId: string, starsEarned: number, coinsEarned: number, nextLevelId?: string) => void;
  recordExamResult: (levelId: string, score: number, coinsEarned: number) => void;
  purchaseItem: (itemId: string, price: number) => boolean;
  equipPlane: (itemId: string) => void;
  toggleSound: () => void;
  resetProgress: () => void;
}

const DEFAULT_UNLOCKED_LEVEL_IDS = [
  'qh-level-1',
  'aa-level-1',
  'fq-level-1',
  'ski-level-1',
  'tr-level-1',
  'tr-level-2',
  'tr-level-3',
  'tr-level-4',
  'eng-gram-1',
  'eng-read-1',
  'eng-vocab-1',
  'eng-expr-1',
  'eng-treasure-1',
  'eng-treasure-2',
  'eng-treasure-3',
  'eng-treasure-4',
];

const INITIAL_PROGRESS: PlayerProgress = {
  coins: 50,
  activeSubjectId: 'pai',
  starsByLevel: {},
  examBestScores: {},
  unlockedLevelIds: [...DEFAULT_UNLOCKED_LEVEL_IDS],
  purchasedItems: ['plane-buraq-basic'],
  equippedPlaneId: 'plane-buraq-basic',
  soundEnabled: true,
  battleTimerMode: 'default',
};

export const useGameStore = create<GameStoreState>()(
  persist(
    (set, get) => ({
      ...INITIAL_PROGRESS,

      setActiveSubject: (subjectId) => {
        set({ activeSubjectId: subjectId });
      },

      setBattleTimerMode: (mode) => {
        set({ battleTimerMode: mode });
      },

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

      recordExamResult: (levelId, score, coinsEarned) => {
        set((state) => {
          const prevBest = state.examBestScores[levelId] ?? 0;
          return {
            coins: state.coins + coinsEarned,
            examBestScores: {
              ...state.examBestScores,
              [levelId]: Math.max(prevBest, score),
            },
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
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<GameStoreState> | undefined;
        const mergedUnlocked = Array.from(
          new Set([
            ...DEFAULT_UNLOCKED_LEVEL_IDS,
            ...(persisted?.unlockedLevelIds ?? []),
          ])
        );
        return {
          ...currentState,
          ...persisted,
          activeSubjectId: persisted?.activeSubjectId ?? currentState.activeSubjectId,
          battleTimerMode: persisted?.battleTimerMode ?? currentState.battleTimerMode,
          examBestScores: {
            ...currentState.examBestScores,
            ...(persisted?.examBestScores ?? {}),
          },
          unlockedLevelIds: mergedUnlocked,
        };
      },
    }
  )
);
