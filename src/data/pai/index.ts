import type { Island } from '../../types/game';
import { AKIDAH_AKHLAK_ISLAND } from './akidahAkhlak';
import { FIQIH_ISLAND } from './fiqih';
import { QURAN_HADITS_ISLAND } from './quranHadits';
import { SKI_ISLAND } from './ski';
import { TREASURE_ISLAND } from './treasureIsland';

export const PAI_ISLANDS: Island[] = [
  QURAN_HADITS_ISLAND,
  AKIDAH_AKHLAK_ISLAND,
  FIQIH_ISLAND,
  SKI_ISLAND,
  TREASURE_ISLAND,
];

export {
  QURAN_HADITS_ISLAND,
  AKIDAH_AKHLAK_ISLAND,
  FIQIH_ISLAND,
  SKI_ISLAND,
  TREASURE_ISLAND,
};
