import { AnimatePresence, motion } from 'framer-motion';
import { Lock, Star, X } from 'lucide-react';
import type { Island, IslandId } from '../../types/game';

interface IslandInfoSheetProps {
  island: Island | null;
  earnedStars: number;
  maxStars: number;
  onClose: () => void;
  onVisitIsland: (islandId: IslandId) => void;
}

export function IslandInfoSheet({
  island,
  earnedStars,
  maxStars,
  onClose,
  onVisitIsland,
}: IslandInfoSheetProps) {
  return (
    <AnimatePresence mode="wait">
      {island ? (
        <motion.section
          key={island.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.2 }}
          aria-label={`Info ${island.name}`}
          onClick={(event) => event.stopPropagation()}
          className="fixed bottom-3 left-3 right-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[460px] z-30 tactile-card rounded-2xl p-4 space-y-3"
        >
          {(() => {
            const isUnlocked = island.levels.some((lvl) => lvl.isPlayable);
            return (
              <>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-extrabold uppercase text-[#0F766E]">
                      {island.landmark}
                    </p>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B3954] leading-snug">
                      {island.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Tutup panel info pulau"
                    className="tactile-btn min-w-[44px] min-h-[44px] rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] flex items-center justify-center shrink-0"
                  >
                    <X className="w-4 h-4 text-[#0B3954]" aria-hidden="true" />
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-[#294E66] leading-relaxed">
                  {island.description}
                </p>

                <div className="flex items-center justify-between gap-3 pt-0.5">
                  <div className="flex items-center gap-1.5 text-sm font-bold text-[#0B3954]">
                    {isUnlocked ? (
                      <>
                        <Star className="w-4 h-4 text-[#B45309] fill-[#F59E0B]" aria-hidden="true" />
                        <span>
                          {earnedStars}/{maxStars} Bintang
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
                      onClick={() => onVisitIsland(island.id)}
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
  );
}
