import { PAI_ISLANDS } from '../data/pai';
import { SHOP_ITEMS } from '../data/shopItems';
import type { ExamLevel } from '../types/exam';
import type { Island, IslandId, Level, ShopItem } from '../types/game';

export function getAllIslands(): Island[] {
  return PAI_ISLANDS;
}

export function getExamSourceIslands(): Island[] {
  return PAI_ISLANDS.filter((island) => island.mode !== 'exam');
}

export function getIslandById(islandId: IslandId): Island | undefined {
  return PAI_ISLANDS.find((island) => island.id === islandId);
}

export function getLevelById(levelId: string): Level | undefined {
  for (const island of PAI_ISLANDS) {
    const match = island.levels.find((level) => level.id === levelId);
    if (match) {
      return match;
    }
  }
  return undefined;
}

export function getExamLevelById(levelId: string): ExamLevel | undefined {
  const level = getLevelById(levelId);
  if (level && level.examConfig) {
    return level as ExamLevel;
  }
  return undefined;
}

export function getNextLevelId(levelId: string): string | undefined {
  for (const island of PAI_ISLANDS) {
    const index = island.levels.findIndex((level) => level.id === levelId);
    if (index !== -1) {
      const nextLevel = island.levels[index + 1];
      return nextLevel?.isPlayable ? nextLevel.id : undefined;
    }
  }
  return undefined;
}

export function getShopItems(): ShopItem[] {
  return SHOP_ITEMS;
}

export function getEquippedPlane(planeId: string): ShopItem {
  return SHOP_ITEMS.find((item) => item.id === planeId) ?? SHOP_ITEMS[0];
}
