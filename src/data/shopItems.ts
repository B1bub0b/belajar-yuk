import type { ShopItem } from '../types/game';

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'plane-buraq-basic',
    name: 'Pesawat Fajar',
    description: 'Pesawat standar penjelajah 4 pulau dengan 3 lapis perisai.',
    price: 0,
    bonusLabel: 'Perisai Dasar (3)',
    shieldBonus: 0,
    hullColor: '#0F766E',
    wingColor: '#F59E0B',
  },
  {
    id: 'plane-garuda-emas',
    name: 'Sayap Zamrud',
    description: 'Dilengkapi penguat lambung sehingga menambah +1 perisai saat bertempur.',
    price: 100,
    bonusLabel: '+1 Perisai (Total 4)',
    shieldBonus: 1,
    hullColor: '#0B3954',
    wingColor: '#14B8A6',
  },
  {
    id: 'plane-surya-pelangi',
    name: 'Bintang Cendekia',
    description: 'Pesawat edisi olimpiade dengan lapisan baja ganda (+2 perisai).',
    price: 220,
    bonusLabel: '+2 Perisai (Total 5)',
    shieldBonus: 2,
    hullColor: '#B45309',
    wingColor: '#FBBF24',
  },
];
