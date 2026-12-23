import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Coins, Lock, Plane, Star, Volume2, VolumeX } from 'lucide-react';
import { getSubjectById } from '../../services/gameContentService';
import { useGameStore } from '../../store/useGameStore';
import type { Island, IslandId } from '../../types/game';
import { getIslandUnlockStatus } from '../../utils/progressionUtils';
import { IslandIllustration } from './IslandIllustration';
import { IslandInfoSheet } from './IslandInfoSheet';
import { OceanBackdrop } from './OceanBackdrop';

interface WorldMapViewProps {
  onVisitIsland: (islandId: IslandId) => void;
  onOpenShop: () => void;
  onBackToLobby: () => void;
}

const MAP_SLOT_POSITIONS = [
  'left-[25%] top-[14%] md:left-[16%] md:top-[38%]',
  'left-[74%] top-[29%] md:left-[38%] md:top-[62%]',
  'left-[25%] top-[45%] md:left-[62%] md:top-[34%]',
  'left-[74%] top-[60%] md:left-[84%] md:top-[58%]',
  'left-[50%] top-[78%] md:left-[44%] md:top-[21%]',
] as const;

export function WorldMapView({ onVisitIsland, onOpenShop, onBackToLobby }: WorldMapViewProps) {
  const activeSubjectId = useGameStore((s) => s.activeSubjectId);
  const subject = getSubjectById(activeSubjectId);
  const islands = subject.islands;
  const coins = useGameStore((s) => s.coins);
  const starsByLevel = useGameStore((s) => s.starsByLevel);
  const soundEnabled = useGameStore((s) => s.soundEnabled);
  const toggleSound = useGameStore((s) => s.toggleSound);
  const prefersReducedMotion = useReducedMotion();

  const [selectedIslandId, setSelectedIslandId] = useState<IslandId | null>(null);
  const selectedIsland: Island | null =
    islands.find((island) => island.id === selectedIslandId) ?? null;

  const totalStars = islands.reduce(
    (sum, island) =>
      sum + island.levels.reduce((lvlSum, lvl) => lvlSum + (starsByLevel[lvl.id] ?? 0), 0),
    0
  );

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

  const selectedStars = selectedIsland ? getIslandStars(selectedIsland) : { earned: 0, max: 0 };
  const selectedUnlockStatus = selectedIsland
    ? getIslandUnlockStatus(selectedIsland, islands, starsByLevel)
    : null;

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
            <button
              type="button"
              onClick={onBackToLobby}
              aria-label="Kembali ke Beranda Ganti Mapel"
              className="tactile-btn min-h-[44px] px-2.5 sm:px-3 rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] flex items-center gap-1.5 text-xs sm:text-sm font-bold shrink-0"
            >
              <ArrowLeft className="w-4 h-4 text-[#0B3954]" aria-hidden="true" />
              <span className="hidden sm:inline">Ganti Mapel</span>
            </button>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-sm sm:text-lg leading-tight truncate">
                {subject.title}
              </h1>
              <p className="text-[11px] sm:text-xs font-semibold text-[#294E66] truncate">
                {subject.mapSubtitle}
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
        <OceanBackdrop prefersReducedMotion={prefersReducedMotion} />

        <div className="relative w-full h-full max-w-5xl mx-auto">
          {islands.map((island, idx) => {
            const unlockStatus = getIslandUnlockStatus(island, islands, starsByLevel);
            const isUnlocked = unlockStatus.isUnlocked;
            const isSelected = selectedIslandId === island.id;
            const { earned, max } = getIslandStars(island);

            return (
              <motion.div
                key={island.id}
                className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                  MAP_SLOT_POSITIONS[idx % MAP_SLOT_POSITIONS.length]
                } ${isSelected ? 'z-20' : 'z-10'}`}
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
                  aria-label={`${island.name}, ${island.landmark}${
                    isUnlocked
                      ? `, ${earned} dari ${max} bintang`
                      : unlockStatus.requiredCount > 0
                        ? `, terkunci, progres ${unlockStatus.completedCount} dari ${unlockStatus.requiredCount} level`
                        : ', segera hadir'
                  }`}
                  className="group flex flex-col items-center focus-visible:outline-none"
                >
                  <div
                    className={`relative rounded-3xl p-1 transition-all duration-200 ${
                      isUnlocked ? 'opacity-100' : 'opacity-70 saturate-50'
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
                        className="absolute top-1.5 right-1.5 px-2 py-0.5 rounded-full bg-[#FFFDF7] border-2 border-[#0B3954] flex items-center gap-1 text-[11px] font-extrabold text-[#0B3954] shadow-[0_2px_0_#0B3954]"
                        aria-hidden="true"
                      >
                        <Lock className="w-3 h-3 text-[#475569] shrink-0" />
                        {unlockStatus.requiredCount > 0 && (
                          <span>
                            {Math.min(unlockStatus.completedCount, unlockStatus.requiredCount)}/
                            {unlockStatus.requiredCount}
                          </span>
                        )}
                      </span>
                    )}
                  </div>

                  <span
                    className={`mt-1 px-2.5 py-1 rounded-xl border-2 border-[#0B3954] font-display font-bold text-xs sm:text-sm leading-tight whitespace-nowrap shadow-[0_3px_0_#0B3954] transition-colors ${
                      isSelected
                        ? 'bg-[#F59E0B] text-[#0B3954]'
                        : island.mode === 'exam'
                          ? 'bg-[#FEF3C7] text-[#92400E] group-hover:bg-[#FDE68A]'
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

        <IslandInfoSheet
          island={selectedIsland}
          unlockStatus={selectedUnlockStatus}
          earnedStars={selectedStars.earned}
          maxStars={selectedStars.max}
          onClose={() => setSelectedIslandId(null)}
          onVisitIsland={onVisitIsland}
        />
      </main>
    </motion.div>
  );
}
