import type { Island } from '../types/game';
import type { SubjectConfig } from '../types/subject';
import { ENGLISH_ISLANDS } from './english';
import { PAI_ISLANDS } from './pai';

function countRegularLevels(islands: Island[]): number {
  return islands
    .filter((island) => island.mode !== 'exam')
    .reduce((total, island) => total + island.levels.length, 0);
}

const PAI_REGULAR_LEVEL_COUNT = countRegularLevels(PAI_ISLANDS);
const ENGLISH_REGULAR_LEVEL_COUNT = countRegularLevels(ENGLISH_ISLANDS);

export const SUBJECTS: SubjectConfig[] = [
  {
    id: 'pai',
    title: 'Olimpiade PAI',
    subtitle: `Petualangan 4 Pulau & Pulau Harta Karun (${PAI_REGULAR_LEVEL_COUNT} Level)`,
    description:
      'Kuasai Tajwid, surat pendek, hadits, Akidah Akhlak, Fiqih, dan SKI lewat briefing, pertempuran pesawat, dan Try Out CBT.',
    badgeText: `${PAI_ISLANDS.length} Pulau • ${PAI_REGULAR_LEVEL_COUNT} Level`,
    themeAccent: '#0F766E',
    surfaceTint: '#E6F7F5',
    icon: 'crescent-book',
    mapSubtitle: 'Peta Samudra Olimpiade PAI',
    totalRegularLevels: PAI_REGULAR_LEVEL_COUNT,
    islands: PAI_ISLANDS,
  },
  {
    id: 'english',
    title: 'Olimpiade Bahasa Inggris',
    subtitle: `English Olympiad Adventure & Treasure Island (${ENGLISH_REGULAR_LEVEL_COUNT} Level)`,
    description:
      'Jelajahi Grammar Citadel, Story Bay, Word Reef, Dialog Harbor, dan Treasure Island untuk simulasi Olimpiade Bahasa Inggris.',
    badgeText: `${ENGLISH_ISLANDS.length} Pulau • ${ENGLISH_REGULAR_LEVEL_COUNT} Level`,
    themeAccent: '#0B3954',
    surfaceTint: '#E9F2F8',
    icon: 'globe-chat',
    mapSubtitle: 'Peta Samudra Olimpiade Bahasa Inggris',
    totalRegularLevels: ENGLISH_REGULAR_LEVEL_COUNT,
    islands: ENGLISH_ISLANDS,
  },
];
