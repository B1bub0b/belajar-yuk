import type { ExamLevelConfig } from './exam';
import type { SubjectId } from './subject';

export type IslandId = string;
export type BattleTimerMode = 'default' | 30 | 45 | 60;

export interface BriefingCard {
  id: string;
  title: string;
  summary: string;
  arabicExample?: string;
  latinExample?: string;
  keyTip: string;
  energyGain: number;
}

export interface Question {
  id: string;
  passage?: string;
  prompt: string;
  arabicText?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  topicTag: string;
  timeLimitSeconds?: number;
}

export interface MonsterProfile {
  name: string;
  title: string;
  maxHp: number;
  accentColor: string;
}

export interface Level {
  id: string;
  islandId: IslandId;
  order: number;
  title: string;
  subtitle: string;
  isPlayable: boolean;
  rewardCoins: number;
  monster: MonsterProfile;
  briefingCards: BriefingCard[];
  questions: Question[];
  examConfig?: ExamLevelConfig;
}

export interface IslandUnlockRequirement {
  requiredIslandId: string;
  minCompletedLevels: number;
}

export interface Island {
  id: IslandId;
  name: string;
  shortName: string;
  description: string;
  landmark: string;
  themeColor: string;
  surfaceTint: string;
  mode?: 'adventure' | 'exam';
  unlockRequirement?: IslandUnlockRequirement;
  levels: Level[];
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  bonusLabel: string;
  shieldBonus: number;
  hullColor: string;
  wingColor: string;
}

export interface PlayerProgress {
  coins: number;
  activeSubjectId: SubjectId;
  starsByLevel: Record<string, number>;
  examBestScores: Record<string, number>;
  unlockedLevelIds: string[];
  purchasedItems: string[];
  equippedPlaneId: string;
  soundEnabled: boolean;
  battleTimerMode: BattleTimerMode;
}

export type ActiveView =
  | { screen: 'lobby' }
  | { screen: 'map' }
  | { screen: 'briefing'; levelId: string }
  | { screen: 'battle'; levelId: string }
  | { screen: 'exam'; levelId: string }
  | { screen: 'shop' };

export interface BattleSummary {
  levelId: string;
  victory: boolean;
  starsEarned: number;
  coinsEarned: number;
  criticalCount: number;
  criticalBonusCoins: number;
  correctCount: number;
  wrongCount: number;
  remainingShield: number;
  newlyUnlockedIslandName?: string;
}
