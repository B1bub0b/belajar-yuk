import { SHOP_ITEMS } from '../data/shopItems';
import { SUBJECTS } from '../data/subjects';
import type { ExamLevel } from '../types/exam';
import type { Island, IslandId, Level, ShopItem } from '../types/game';
import type { SubjectConfig, SubjectId } from '../types/subject';

export function getAllSubjects(): SubjectConfig[] {
  return SUBJECTS;
}

export function getSubjectById(subjectId: SubjectId = 'pai'): SubjectConfig {
  return SUBJECTS.find((subject) => subject.id === subjectId) ?? SUBJECTS[0];
}

export function getAllIslands(subjectId: SubjectId = 'pai'): Island[] {
  return getSubjectById(subjectId).islands;
}

export function getExamSourceIslands(subjectId: SubjectId = 'pai'): Island[] {
  return getAllIslands(subjectId).filter((island) => island.mode !== 'exam');
}

export function getIslandById(islandId: IslandId, subjectId?: SubjectId): Island | undefined {
  if (subjectId) {
    const match = getAllIslands(subjectId).find((island) => island.id === islandId);
    if (match) return match;
  }
  for (const subject of SUBJECTS) {
    const match = subject.islands.find((island) => island.id === islandId);
    if (match) return match;
  }
  return undefined;
}

export function getLevelById(levelId: string, subjectId?: SubjectId): Level | undefined {
  const orderedSubjects = subjectId
    ? [getSubjectById(subjectId), ...SUBJECTS.filter((s) => s.id !== subjectId)]
    : SUBJECTS;

  for (const subject of orderedSubjects) {
    for (const island of subject.islands) {
      const match = island.levels.find((level) => level.id === levelId);
      if (match) {
        return match;
      }
    }
  }
  return undefined;
}

export function getExamLevelById(levelId: string, subjectId?: SubjectId): ExamLevel | undefined {
  const level = getLevelById(levelId, subjectId);
  if (level && level.examConfig) {
    return level as ExamLevel;
  }
  return undefined;
}

export function getNextLevelId(levelId: string, subjectId?: SubjectId): string | undefined {
  const orderedSubjects = subjectId
    ? [getSubjectById(subjectId), ...SUBJECTS.filter((s) => s.id !== subjectId)]
    : SUBJECTS;

  for (const subject of orderedSubjects) {
    for (const island of subject.islands) {
      const index = island.levels.findIndex((level) => level.id === levelId);
      if (index !== -1) {
        const nextLevel = island.levels[index + 1];
        return nextLevel?.isPlayable ? nextLevel.id : undefined;
      }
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
