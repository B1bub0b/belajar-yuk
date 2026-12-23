import { motion } from 'framer-motion';
import { Coins, RotateCcw, Star } from 'lucide-react';
import type { BattleSummary } from '../../types/game';

interface BattleResultCardProps {
  monsterName: string;
  summary: BattleSummary;
  onRestart: () => void;
  onReplayBriefing: () => void;
  onExitToMap: () => void;
}

export function BattleResultCard({
  monsterName,
  summary,
  onRestart,
  onReplayBriefing,
  onExitToMap,
}: BattleResultCardProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      aria-labelledby="result-title"
      className="tactile-card rounded-2xl p-5 sm:p-6 text-center space-y-4"
    >
      <div className="space-y-1">
        <p className="text-xs font-extrabold uppercase text-[#0F766E]">
          {summary.victory ? 'Misi Berhasil' : 'Perisai Habis'}
        </p>
        <h2 id="result-title" className="font-display text-2xl sm:text-3xl font-bold text-[#0B3954]">
          {summary.victory ? `${monsterName} Berhasil Dikalahkan!` : 'Yuk Coba Lagi, Kamu Pasti Bisa!'}
        </h2>
      </div>

      <div
        className="flex items-center justify-center gap-2"
        aria-label={`Bintang diperoleh ${summary.starsEarned} dari 3`}
      >
        {[1, 2, 3].map((num) => (
          <Star
            key={num}
            className={`w-10 h-10 ${
              num <= summary.starsEarned ? 'text-[#B45309] fill-[#F59E0B]' : 'text-[#CBD5E1]'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>

      {summary.newlyUnlockedIslandName && (
        <div
          role="status"
          className="p-3 rounded-xl bg-[#FEF3C7] border-2 border-[#B45309] text-sm sm:text-base font-display font-bold text-[#92400E]"
        >
          🎉 {summary.newlyUnlockedIslandName} Sekarang Terbuka!
        </div>
      )}

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="p-3 rounded-xl bg-[#EAF6FF] border-2 border-[#0B3954]">
          <p className="text-xs font-bold text-[#294E66]">Benar</p>
          <p className="font-display text-xl font-bold text-[#0F766E]">{summary.correctCount}</p>
        </div>
        <div className="p-3 rounded-xl bg-[#EAF6FF] border-2 border-[#0B3954]">
          <p className="text-xs font-bold text-[#294E66]">Salah</p>
          <p className="font-display text-xl font-bold text-[#B91C1C]">{summary.wrongCount}</p>
        </div>
        <div className="p-3 rounded-xl bg-[#FEF3C7] border-2 border-[#0B3954]">
          <p className="text-xs font-bold text-[#294E66]">Hadiah Koin</p>
          <p className="font-display text-xl font-bold text-[#B45309] flex items-center justify-center gap-1">
            <Coins className="w-4 h-4" aria-hidden="true" />
            <span>+{summary.coinsEarned}</span>
          </p>
          {summary.criticalBonusCoins > 0 && (
            <p className="text-[11px] font-bold text-[#92400E] mt-0.5">
              +{summary.criticalBonusCoins} Critical ({summary.criticalCount}x)
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
        <button
          type="button"
          onClick={onRestart}
          className="tactile-btn min-h-[46px] flex-1 rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] font-display font-bold text-sm flex items-center justify-center gap-1.5"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Ulangi Battle</span>
        </button>
        <button
          type="button"
          onClick={onReplayBriefing}
          className="tactile-btn min-h-[46px] flex-1 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-[#FFFDF7] font-display font-bold text-sm"
        >
          Baca Briefing Lagi
        </button>
        <button
          type="button"
          onClick={onExitToMap}
          className="tactile-btn min-h-[46px] flex-1 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B3954] font-display font-bold text-sm"
        >
          Kembali ke Peta
        </button>
      </div>
    </motion.section>
  );
}
