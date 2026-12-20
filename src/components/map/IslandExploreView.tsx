import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Coins, Lock, Skull, Star, Volume2, VolumeX, X } from 'lucide-react';
import { getEquippedPlane } from '../../services/gameContentService';
import { useGameStore } from '../../store/useGameStore';
import type { Island, Level } from '../../types/game';
import { IslandIllustration, MonsterNodeIcon, PlayerPlaneBadge } from './IslandIllustration';

interface IslandExploreViewProps {
  island: Island;
  onBackToOcean: () => void;
  onStartLevel: (levelId: string) => void;
}

const NODE_STEP_Y = 176;
const TOP_PADDING_Y = 110;
const BOTTOM_PADDING_Y = 150;

export function IslandExploreView({
  island,
  onBackToOcean,
  onStartLevel,
}: IslandExploreViewProps) {
  const coins = useGameStore((s) => s.coins);
  const starsByLevel = useGameStore((s) => s.starsByLevel);
  const unlockedLevelIds = useGameStore((s) => s.unlockedLevelIds);
  const equippedPlaneId = useGameStore((s) => s.equippedPlaneId);
  const soundEnabled = useGameStore((s) => s.soundEnabled);
  const toggleSound = useGameStore((s) => s.toggleSound);
  const prefersReducedMotion = useReducedMotion();

  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const equippedPlane = getEquippedPlane(equippedPlaneId);

  useEffect(() => {
    if (!selectedLevel) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedLevel(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedLevel]);

  const nodes = island.levels.map((level, index) => {
    const xPercent = index % 2 === 0 ? 32 : 68;
    const y = TOP_PADDING_Y + index * NODE_STEP_Y;
    return { level, xPercent, y };
  });

  const canvasHeight =
    nodes.length > 0
      ? TOP_PADDING_Y + (nodes.length - 1) * NODE_STEP_Y + BOTTOM_PADDING_Y
      : 360;

  const pathData = nodes.reduce((acc, node, idx) => {
    if (idx === 0) {
      return `M ${node.xPercent} ${node.y}`;
    }
    const prev = nodes[idx - 1];
    const midY = (prev.y + node.y) / 2;
    return `${acc} C ${prev.xPercent} ${midY}, ${node.xPercent} ${midY}, ${node.xPercent} ${node.y}`;
  }, '');

  const unlockedPlayableLevels = island.levels.filter(
    (lvl) => unlockedLevelIds.includes(lvl.id) && lvl.isPlayable
  );
  const activeLevelId =
    unlockedPlayableLevels[unlockedPlayableLevels.length - 1]?.id ?? null;

  return (
    <motion.div
      key={`island-explore-${island.id}`}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="min-h-dvh flex flex-col text-[#0B3954]"
      style={{ backgroundColor: island.surfaceTint }}
    >
      <header className="sticky top-0 z-20 bg-[#FFFDF7] border-b-2 border-[#0B3954]">
        <div className="max-w-3xl mx-auto px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackToOcean}
            className="tactile-btn min-h-[44px] px-3 rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] flex items-center gap-1.5 text-xs sm:text-sm font-bold shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Samudra</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#FEF3C7] border-2 border-[#0B3954] text-xs sm:text-sm font-bold"
              aria-label={`Koin kamu ${coins}`}
            >
              <Coins className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
              <span>{coins}</span>
            </div>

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

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-5 flex flex-col gap-4">
        <section className="tactile-card rounded-2xl p-4 flex items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-extrabold uppercase text-[#0F766E]">{island.landmark}</p>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-[#0B3954] leading-snug">
              {island.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#294E66]">
              Pilih titik monster di jalur petualangan untuk memulai briefing dan bertempur.
            </p>
          </div>
          <IslandIllustration islandId={island.id} className="w-20 h-16 sm:w-24 sm:h-20 shrink-0" />
        </section>

        <section
          aria-label={`Jalur petualangan ${island.name}`}
          className="relative w-full rounded-3xl border-2 border-[#0B3954] bg-[#FFFDF7] shadow-[0_4px_0_#0B3954] overflow-hidden"
          style={{ minHeight: `${canvasHeight}px` }}
        >
          <svg
            viewBox={`0 0 100 ${canvasHeight}`}
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <ellipse cx="18" cy="70" rx="22" ry="38" fill={island.surfaceTint} opacity="0.85" />
            <ellipse cx="86" cy={Math.max(180, canvasHeight - 130)} rx="24" ry="44" fill={island.surfaceTint} opacity="0.85" />
            {nodes.length > 1 && (
              <>
                <path
                  d={pathData}
                  fill="none"
                  stroke="#D9C39E"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  d={pathData}
                  fill="none"
                  stroke={island.themeColor}
                  strokeWidth="1.4"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
              </>
            )}
          </svg>

          {nodes.map(({ level, xPercent, y }) => {
            const isUnlocked = unlockedLevelIds.includes(level.id) && level.isPlayable;
            const isActive = level.id === activeLevelId;
            const stars = starsByLevel[level.id] ?? 0;

            return (
              <div
                key={level.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
                style={{ left: `${xPercent}%`, top: `${y}px` }}
              >
                {isActive && (
                  <motion.div
                    animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -left-16 sm:-left-20 top-2 flex flex-col items-center pointer-events-none"
                    aria-hidden="true"
                  >
                    <PlayerPlaneBadge plane={equippedPlane} className="w-12 h-9 sm:w-14 sm:h-10" />
                    <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-md bg-[#FEF3C7] border border-[#0B3954] text-[#0B3954]">
                      Kamu
                    </span>
                  </motion.div>
                )}

                <motion.button
                  type="button"
                  onClick={() => setSelectedLevel(level)}
                  animate={
                    isActive && !prefersReducedMotion
                      ? { rotate: [-3, 3, -3] }
                      : undefined
                  }
                  transition={
                    isActive && !prefersReducedMotion
                      ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
                      : undefined
                  }
                  aria-label={`${level.title}, ${
                    isUnlocked
                      ? `penjaga ${level.monster.name}, ${stars} dari 3 bintang`
                      : level.isPlayable
                        ? 'terkunci, selesaikan level sebelumnya'
                        : 'terkunci, segera hadir'
                  }`}
                  className={`tactile-btn w-20 h-20 sm:w-22 sm:h-22 rounded-full flex items-center justify-center ${
                    isUnlocked
                      ? 'bg-[#FEF3C7] hover:bg-[#FDE68A]'
                      : 'bg-[#E2E8F0] hover:bg-[#CBD5E1] opacity-90'
                  }`}
                >
                  {isUnlocked ? (
                    <MonsterNodeIcon accentColor={level.monster.accentColor} className="w-14 h-14" />
                  ) : (
                    <Lock className="w-7 h-7 text-[#475569]" aria-hidden="true" />
                  )}
                </motion.button>

                <div className="mt-2 flex flex-col items-center gap-1">
                  <span className="px-2.5 py-0.5 rounded-xl bg-[#FFFDF7] border-2 border-[#0B3954] font-display font-bold text-xs sm:text-sm text-[#0B3954] whitespace-nowrap">
                    {level.title}
                  </span>

                  {isUnlocked ? (
                    <div
                      className="flex items-center gap-0.5 px-2 py-0.5 rounded-lg bg-[#EAF6FF] border border-[#0B3954]"
                      aria-label={`${stars} dari 3 bintang`}
                    >
                      {[1, 2, 3].map((num) => (
                        <Star
                          key={num}
                          className={`w-3.5 h-3.5 ${
                            num <= stars ? 'text-[#B45309] fill-[#F59E0B]' : 'text-[#94A3B8]'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  ) : (
                    <span className="text-[11px] font-bold text-[#475569]">
                      {level.isPlayable ? 'Terkunci' : 'Segera hadir'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </section>
      </main>

      <AnimatePresence>
        {selectedLevel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#0B3954]/55 flex items-end sm:items-center justify-center p-3 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="level-confirm-title"
            onClick={() => setSelectedLevel(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-md tactile-card rounded-2xl p-4 sm:p-5 space-y-4"
            >
              {(() => {
                const isUnlocked =
                  unlockedLevelIds.includes(selectedLevel.id) && selectedLevel.isPlayable;
                const stars = starsByLevel[selectedLevel.id] ?? 0;

                return (
                  <>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-14 h-14 rounded-2xl bg-[#FEF3C7] border-2 border-[#0B3954] flex items-center justify-center shrink-0">
                          {isUnlocked ? (
                            <MonsterNodeIcon
                              accentColor={selectedLevel.monster.accentColor}
                              className="w-11 h-11"
                            />
                          ) : (
                            <Lock className="w-6 h-6 text-[#475569]" aria-hidden="true" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <h2
                            id="level-confirm-title"
                            className="font-display text-lg sm:text-xl font-bold text-[#0B3954] leading-snug"
                          >
                            {selectedLevel.title}
                          </h2>
                          <p className="text-xs sm:text-sm font-semibold text-[#294E66]">
                            {selectedLevel.subtitle}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedLevel(null)}
                        aria-label="Tutup detail level"
                        className="tactile-btn min-w-[44px] min-h-[44px] rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] flex items-center justify-center shrink-0"
                      >
                        <X className="w-4 h-4 text-[#0B3954]" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 text-xs sm:text-sm">
                      <div className="p-3 rounded-xl bg-[#EAF6FF] border-2 border-[#0B3954] space-y-0.5">
                        <p className="font-bold text-[#294E66] flex items-center gap-1">
                          <Skull className="w-3.5 h-3.5 text-[#B91C1C]" aria-hidden="true" />
                          <span>Monster Penjaga</span>
                        </p>
                        <p className="font-display font-bold text-[#0B3954]">
                          {selectedLevel.monster.name}
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-[#FEF3C7] border-2 border-[#0B3954] space-y-0.5">
                        <p className="font-bold text-[#294E66] flex items-center gap-1">
                          <Coins className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
                          <span>Hadiah Misi</span>
                        </p>
                        <p className="font-display font-bold text-[#B45309]">
                          +{selectedLevel.rewardCoins} Koin
                        </p>
                      </div>
                    </div>

                    {isUnlocked ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-bold text-[#294E66]">
                          <span>Rekor bintang terbaikmu:</span>
                          <span className="inline-flex items-center gap-1">
                            {[1, 2, 3].map((num) => (
                              <Star
                                key={num}
                                className={`w-4 h-4 ${
                                  num <= stars ? 'text-[#B45309] fill-[#F59E0B]' : 'text-[#94A3B8]'
                                }`}
                                aria-hidden="true"
                              />
                            ))}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            const levelId = selectedLevel.id;
                            setSelectedLevel(null);
                            onStartLevel(levelId);
                          }}
                          className="tactile-btn min-h-[48px] w-full rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B3954] font-display font-bold text-base"
                        >
                          Mulai Briefing
                        </button>
                      </div>
                    ) : (
                      <div className="p-3 rounded-xl bg-[#E2E8F0] border-2 border-[#64748B] text-center text-xs sm:text-sm font-bold text-[#334155]">
                        {selectedLevel.isPlayable
                          ? 'Selesaikan level sebelumnya untuk membuka misi ini.'
                          : 'Level ini sedang disiapkan untuk iterasi berikutnya.'}
                      </div>
                    )}
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
