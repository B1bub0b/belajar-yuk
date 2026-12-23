import type { Island } from '../types/game';

export interface IslandUnlockStatus {
  isUnlocked: boolean;
  completedCount: number;
  requiredCount: number;
  requiredIslandName: string;
}

export function countCompletedLevelsInIsland(
  island: Island,
  starsByLevel: Record<string, number>
): number {
  const completedIds = new Set<string>();
  for (const level of island.levels) {
    if ((starsByLevel[level.id] ?? 0) >= 1) {
      completedIds.add(level.id);
    }
  }
  return completedIds.size;
}

export function getIslandUnlockStatus(
  island: Island,
  allIslands: Island[],
  starsByLevel: Record<string, number>
): IslandUnlockStatus {
  const requirement = island.unlockRequirement;
  if (!requirement) {
    return {
      isUnlocked: true,
      completedCount: 0,
      requiredCount: 0,
      requiredIslandName: '',
    };
  }

  const requiredIsland = allIslands.find((item) => item.id === requirement.requiredIslandId);
  const completedCount = requiredIsland
    ? countCompletedLevelsInIsland(requiredIsland, starsByLevel)
    : 0;
  const requiredCount = requirement.minCompletedLevels;

  return {
    isUnlocked: completedCount >= requiredCount,
    completedCount,
    requiredCount,
    requiredIslandName: requiredIsland?.name ?? requirement.requiredIslandId,
  };
}

export function countCompletedRegularLevelsInSubject(
  islands: Island[],
  starsByLevel: Record<string, number>
): number {
  return islands
    .filter((island) => island.mode !== 'exam')
    .reduce((total, island) => total + countCompletedLevelsInIsland(island, starsByLevel), 0);
}

export function findNewlyUnlockedIsland(
  completedLevelId: string,
  allIslands: Island[],
  previousStarsByLevel: Record<string, number>
): Island | undefined {
  if ((previousStarsByLevel[completedLevelId] ?? 0) >= 1) {
    return undefined;
  }

  const sourceIsland = allIslands.find((island) =>
    island.levels.some((level) => level.id === completedLevelId)
  );
  if (!sourceIsland) return undefined;

  const prevCompleted = countCompletedLevelsInIsland(sourceIsland, previousStarsByLevel);
  const nextCompleted = prevCompleted + 1;

  return allIslands.find(
    (island) =>
      island.unlockRequirement?.requiredIslandId === sourceIsland.id &&
      prevCompleted < island.unlockRequirement.minCompletedLevels &&
      nextCompleted === island.unlockRequirement.minCompletedLevels
  );
}
