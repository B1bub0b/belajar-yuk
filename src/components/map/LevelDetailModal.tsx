import { AnimatePresence, motion } from 'framer-motion';
import { Coins, Lock, Skull, Star, X } from 'lucide-react';
import type { Level } from '../../types/game';
import { MonsterNodeIcon } from './IslandIllustration';

interface LevelDetailModalProps {
  level: Level | null;
  isUnlocked: boolean;
  stars: number;
  onClose: () => void;
  onStartLevel: (levelId: string) => void;
}

export function LevelDetailModal({
  level,
  isUnlocked,
  stars,
  onClose,
  onStartLevel,
}: LevelDetailModalProps) {
  return (
    <AnimatePresence>
      {level && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-[#0B3954]/55 flex items-end sm:items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="level-confirm-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md tactile-card rounded-2xl p-4 sm:p-5 space-y-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-14 h-14 rounded-2xl bg-[#FEF3C7] border-2 border-[#0B3954] flex items-center justify-center shrink-0">
                  {isUnlocked ? (
                    <MonsterNodeIcon accentColor={level.monster.accentColor} className="w-11 h-11" />
                  ) : (
                    <Lock className="w-6 h-6 text-[#475569]" aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0">
                  <h2
                    id="level-confirm-title"
                    className="font-display text-lg sm:text-xl font-bold text-[#0B3954] leading-snug"
                  >
                    {level.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-[#294E66]">{level.subtitle}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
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
                <p className="font-display font-bold text-[#0B3954]">{level.monster.name}</p>
              </div>

              <div className="p-3 rounded-xl bg-[#FEF3C7] border-2 border-[#0B3954] space-y-0.5">
                <p className="font-bold text-[#294E66] flex items-center gap-1">
                  <Coins className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
                  <span>Hadiah Misi</span>
                </p>
                <p className="font-display font-bold text-[#B45309]">+{level.rewardCoins} Koin</p>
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
                    const levelId = level.id;
                    onClose();
                    onStartLevel(levelId);
                  }}
                  className="tactile-btn min-h-[48px] w-full rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B3954] font-display font-bold text-base"
                >
                  Mulai Briefing
                </button>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-[#E2E8F0] border-2 border-[#64748B] text-center text-xs sm:text-sm font-bold text-[#334155]">
                {level.isPlayable
                  ? 'Selesaikan level sebelumnya untuk membuka misi ini.'
                  : 'Level ini sedang disiapkan untuk iterasi berikutnya.'}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
