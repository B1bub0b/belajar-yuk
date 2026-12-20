import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Coins, Compass, Lock, Plane, Star, Volume2, VolumeX, X } from 'lucide-react';
import { getAllIslands } from '../../services/gameContentService';
import { useGameStore } from '../../store/useGameStore';
import type { Island, IslandId } from '../../types/game';
import { IslandIllustration } from './IslandIllustration';

interface WorldMapViewProps {
  onVisitIsland: (islandId: IslandId) => void;
  onOpenShop: () => void;
}

const ISLAND_POSITIONS: Record<IslandId, string> = {
  'quran-hadits': 'left-[26%] top-[16%] md:left-[20%] md:top-[32%]',
  'akidah-akhlak': 'left-[74%] top-[34%] md:left-[42%] md:top-[58%]',
  fiqih: 'left-[27%] top-[53%] md:left-[63%] md:top-[28%]',
  ski: 'left-[73%] top-[71%] md:left-[83%] md:top-[56%]',
};

export function WorldMapView({ onVisitIsland, onOpenShop }: WorldMapViewProps) {
  const islands = getAllIslands();
  const coins = useGameStore((s) => s.coins);
  const starsByLevel = useGameStore((s) => s.starsByLevel);
  const soundEnabled = useGameStore((s) => s.soundEnabled);
  const toggleSound = useGameStore((s) => s.toggleSound);
  const prefersReducedMotion = useReducedMotion();

  const [selectedIslandId, setSelectedIslandId] = useState<IslandId | null>(null);
  const selectedIsland: Island | null =
    islands.find((island) => island.id === selectedIslandId) ?? null;

  const totalStars = Object.values(starsByLevel).reduce((sum, val) => sum + val, 0);

  useEffect(() => {
    if (!selectedIslandId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIslandId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIslandId]);

  const getIslandStars = (island: Island) => {
    const earned = island.levels.reduce((sum, lvl) => sum + (starsByLevel[lvl.id] ?? 0), 0);
    const max = island.levels.length * 3;
    return { earned, max };
  };

  return (
    <motion.div
      key="world-map-layer"
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="h-dvh flex flex-col bg-[#9AD8FA] text-[#0B3954] overflow-hidden"
    >
      <header className="relative z-20 bg-[#FFFDF7] border-b-2 border-[#0B3954] shrink-0">
        <div className="max-w-5xl mx-auto px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0F766E] border-2 border-[#0B3954] flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5 text-[#FFFDF7]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-sm sm:text-lg leading-tight truncate">
                Petualangan 4 Pulau
              </h1>
              <p className="text-[11px] sm:text-xs font-semibold text-[#294E66] truncate">
                Peta Samudra Olimpiade PAI
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#FEF3C7] border-2 border-[#0B3954] text-xs sm:text-sm font-bold"
              aria-label={`Total koin ${coins}`}
            >
              <Coins className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
              <span>{coins}</span>
            </div>

            <div
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#E6F7F5] border-2 border-[#0B3954] text-sm font-bold"
              aria-label={`Total bintang ${totalStars}`}
            >
              <Star className="w-4 h-4 text-[#B45309] fill-[#F59E0B]" aria-hidden="true" />
              <span>{totalStars}</span>
            </div>

            <button
              type="button"
              onClick={onOpenShop}
              className="tactile-btn min-h-[44px] px-2.5 sm:px-3 rounded-xl bg-[#FFFDF7] hover:bg-[#FEF3C7] flex items-center gap-1.5 text-xs sm:text-sm font-bold"
              aria-label="Buka Hanggar Pesawat"
            >
              <Plane className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
              <span className="hidden sm:inline">Hanggar</span>
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Matikan suara efek' : 'Aktifkan suara efek'}
              className="tactile-btn min-w-[44px] min-h-[44px] rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] flex items-center justify-center"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#0B3954]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-[#64748B]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main
        aria-label="Peta Samudra 4 Pulau"
        className="relative flex-1 w-full overflow-hidden bg-gradient-to-b from-[#BCE7FF] via-[#8ED2F8] to-[#68BEEF]"
        onClick={() => setSelectedIslandId(null)}
      >
        <svg
          viewBox="0 0 800 500"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <motion.g
            animate={prefersReducedMotion ? undefined : { x: [0, 18, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            opacity="0.45"
          >
            <path d="M-20 120 Q 60 106 140 120 T 300 120 T 460 120 T 620 120 T 820 120" stroke="#EAF6FF" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M-40 280 Q 40 266 120 280 T 280 280 T 440 280 T 600 280 T 820 280" stroke="#EAF6FF" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M-10 420 Q 70 406 150 420 T 310 420 T 470 420 T 630 420 T 820 420" stroke="#EAF6FF" strokeWidth="4" fill="none" strokeLinecap="round" />
          </motion.g>

          <motion.g
            animate={prefersReducedMotion ? undefined : { x: [0, 32, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            opacity="0.82"
          >
            <g transform="translate(80, 34)">
              <circle cx="0" cy="0" r="16" fill="#FFFDF7" />
              <circle cx="18" cy="-5" r="20" fill="#FFFDF7" />
              <circle cx="38" cy="0" r="15" fill="#FFFDF7" />
            </g>
            <g transform="translate(560, 48)">
              <circle cx="0" cy="0" r="14" fill="#FFFDF7" />
              <circle cx="16" cy="-4" r="18" fill="#FFFDF7" />
              <circle cx="34" cy="0" r="13" fill="#FFFDF7" />
            </g>
          </motion.g>
        </svg>

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none md:hidden"
          aria-hidden="true"
        >
          <path
            d="M 26 16 C 56 18, 78 24, 74 34 C 70 44, 24 44, 27 53 C 30 62, 74 62, 73 71"
            fill="none"
            stroke="#FFFDF7"
            strokeWidth="0.9"
            strokeDasharray="2 2"
            strokeLinecap="round"
            opacity="0.9"
          />
        </svg>

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none hidden md:block"
          aria-hidden="true"
        >
          <path
            d="M 20 32 C 30 48, 34 56, 42 58 C 52 60, 54 32, 63 28 C 72 24, 76 48, 83 56"
            fill="none"
            stroke="#FFFDF7"
            strokeWidth="0.7"
            strokeDasharray="1.8 1.8"
            strokeLinecap="round"
            opacity="0.9"
          />
        </svg>

        <div className="relative w-full h-full max-w-5xl mx-auto">
          {islands.map((island, idx) => {
            const isUnlocked = island.levels.some((lvl) => lvl.isPlayable);
            const isSelected = selectedIslandId === island.id;
            const { earned, max } = getIslandStars(island);

            return (
              <motion.div
                key={island.id}
                className={`absolute -translate-x-1/2 -translate-y-1/2 ${ISLAND_POSITIONS[island.id]} ${
                  isSelected ? 'z-20' : 'z-10'
                }`}
                animate={
                  prefersReducedMotion
                    ? { scale: isSelected ? 1.07 : 1 }
                    : isUnlocked
                      ? {
                          y: isSelected ? -4 : [0, -6, 0],
                          scale: isSelected ? 1.09 : 1,
                        }
                      : { scale: isSelected ? 1.07 : 1 }
                }
                transition={
                  isUnlocked && !isSelected && !prefersReducedMotion
                    ? {
                        y: { duration: 3.4 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' },
                        scale: { duration: 0.2 },
                      }
                    : { duration: 0.2 }
                }
              >
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelectedIslandId(island.id);
                  }}
                  aria-pressed={isSelected}
                  aria-label={`${island.name}, ${island.landmark}${isUnlocked ? `, ${earned} dari ${max} bintang` : ', segera hadir'}`}
                  className="group flex flex-col items-center focus-visible:outline-none"
                >
                  <div
                    className={`relative rounded-3xl p-1 transition-all duration-200 ${
                      isUnlocked ? 'opacity-100' : 'opacity-75 saturate-75'
                    }`}
                    style={
                      isSelected
                        ? { filter: 'drop-shadow(0 0 14px rgba(245, 158, 11, 0.85))' }
                        : undefined
                    }
                  >
                    <IslandIllustration
                      islandId={island.id}
                      className="w-28 h-22 sm:w-36 sm:h-28 md:w-40 md:h-32"
                    />
                    {!isUnlocked && (
                      <span
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-[#FFFDF7] border-2 border-[#0B3954] flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <Lock className="w-3.5 h-3.5 text-[#475569]" />
                      </span>
                    )}
                  </div>

                  <span
                    className={`mt-1 px-2.5 py-1 rounded-xl border-2 border-[#0B3954] font-display font-bold text-xs sm:text-sm leading-tight whitespace-nowrap shadow-[0_3px_0_#0B3954] transition-colors ${
                      isSelected
                        ? 'bg-[#F59E0B] text-[#0B3954]'
                        : isUnlocked
                          ? 'bg-[#FFFDF7] text-[#0B3954] group-hover:bg-[#FEF3C7]'
                          : 'bg-[#E2E8F0] text-[#334155]'
                    }`}
                  >
                    {island.landmark}
                  </span>
                </button>
              </motion.div>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {selectedIsland ? (
            <motion.section
              key={selectedIsland.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.2 }}
              aria-label={`Info ${selectedIsland.name}`}
              onClick={(event) => event.stopPropagation()}
              className="fixed bottom-3 left-3 right-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[460px] z-30 tactile-card rounded-2xl p-4 space-y-3"
            >
              {(() => {
                const isUnlocked = selectedIsland.levels.some((lvl) => lvl.isPlayable);
                const { earned, max } = getIslandStars(selectedIsland);
                return (
                  <>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] font-extrabold uppercase text-[#0F766E]">
                          {selectedIsland.landmark}
                        </p>
                        <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B3954] leading-snug">
                          {selectedIsland.name}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedIslandId(null)}
                        aria-label="Tutup panel info pulau"
                        className="tactile-btn min-w-[44px] min-h-[44px] rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] flex items-center justify-center shrink-0"
                      >
                        <X className="w-4 h-4 text-[#0B3954]" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm text-[#294E66] leading-relaxed">
                      {selectedIsland.description}
                    </p>

                    <div className="flex items-center justify-between gap-3 pt-0.5">
                      <div className="flex items-center gap-1.5 text-sm font-bold text-[#0B3954]">
                        {isUnlocked ? (
                          <>
                            <Star className="w-4 h-4 text-[#B45309] fill-[#F59E0B]" aria-hidden="true" />
                            <span>
                              {earned}/{max} Bintang
                            </span>
                          </>
                        ) : (
                          <>
                            <Lock className="w-4 h-4 text-[#475569]" aria-hidden="true" />
                            <span className="text-[#475569]">Terkunci</span>
                          </>
                        )}
                      </div>

                      {isUnlocked ? (
                        <button
                          type="button"
                          onClick={() => onVisitIsland(selectedIsland.id)}
                          className="tactile-btn min-h-[44px] px-5 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B3954] font-display font-bold text-sm"
                        >
                          Kunjungi Pulau
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-[#E2E8F0] border-2 border-[#64748B] text-xs sm:text-sm font-bold text-[#334155]">
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Segera Hadir</span>
                        </span>
                      )}
                    </div>
                  </>
                );
              })()}
            </motion.section>
          ) : (
            <motion.div
              key="map-hint"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-2xl bg-[#FFFDF7] border-2 border-[#0B3954] shadow-[0_3px_0_#0B3954] text-xs sm:text-sm font-bold text-[#0B3954] whitespace-nowrap pointer-events-none"
            >
              Ketuk pulau di peta untuk melihat misi
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </motion.div>
  );
}
