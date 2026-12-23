import type { SubjectConfig } from '../types/subject';
import { ENGLISH_ISLANDS } from './english';
import { PAI_ISLANDS } from './pai';

export const SUBJECTS: SubjectConfig[] = [
  {
    id: 'pai',
    title: 'Olimpiade PAI',
    subtitle: 'Petualangan 4 Pulau & Pulau Harta Karun (39 Level)',
    description:
      'Kuasai Tajwid, surat pendek, hadits, Akidah Akhlak, Fiqih, dan SKI lewat briefing, pertempuran pesawat, dan Try Out CBT.',
    badgeText: '5 Pulau • 39 Level',
    themeAccent: '#0F766E',
    surfaceTint: '#E6F7F5',
    icon: 'crescent-book',
    mapSubtitle: 'Peta Samudra Olimpiade PAI',
    totalRegularLevels: 39,
    islands: PAI_ISLANDS,
  },
  {
    id: 'english',
    title: 'Olimpiade Bahasa Inggris',
    subtitle: 'English Olympiad Adventure & Treasure Island (14 Level)',
    description:
      'Jelajahi Grammar Citadel, Story Bay, Word Reef, Dialog Harbor, dan Treasure Island untuk simulasi Olimpiade Bahasa Inggris.',
    badgeText: '5 Pulau • 14 Level',
    themeAccent: '#0B3954',
    surfaceTint: '#E9F2F8',
    icon: 'globe-chat',
    mapSubtitle: 'Peta Samudra Olimpiade Bahasa Inggris',
    totalRegularLevels: 14,
    islands: ENGLISH_ISLANDS,
  },
];
