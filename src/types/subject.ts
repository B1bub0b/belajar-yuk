import type { Island } from './game';

export type SubjectId = 'pai' | 'english';

export interface SubjectConfig {
  id: SubjectId;
  title: string;
  subtitle: string;
  description: string;
  badgeText: string;
  themeAccent: string;
  surfaceTint: string;
  icon: 'crescent-book' | 'globe-chat';
  mapSubtitle: string;
  totalRegularLevels: number;
  islands: Island[];
}
