import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Coins } from 'lucide-react';
import type { Question } from '../../types/game';
import { isPureArabicText, OPTION_LABELS } from '../../utils/battleUtils';

export interface MistakeState {
  question: Question;
  reason: 'wrong' | 'timeout';
}

export function BattleFlyingBanner({ monsterName }: { monsterName: string }) {
  return (
    <div className="tactile-card rounded-2xl p-3.5 sm:p-4 text-center">
      <p className="font-display font-bold text-sm sm:text-base text-[#0B3954]">
        Siaga! {monsterName} sedang membidik proyektil...
      </p>
      <p className="text-xs font-semibold text-[#294E66] mt-1">
        Saat proyektil meluncur, waktu melambat 30 detik. Jawab benar dalam 12 detik untuk Critical Hit (+10 koin)!
      </p>
    </div>
  );
}

export function BattleCounterBanner({
  monsterName,
  isCritical,
}: {
  monsterName: string;
  isCritical: boolean;
}) {
  if (isCritical) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.16 }}
        className="tactile-card rounded-2xl p-3.5 sm:p-4 bg-[#FEF3C7] border-[#B45309] text-center space-y-1"
      >
        <p className="font-display font-bold text-base sm:text-lg text-[#92400E] flex items-center justify-center gap-2">
          <Coins className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Critical Hit! Bonus +10 Koin Ekstra!</span>
        </p>
        <p className="text-xs sm:text-sm font-bold text-[#0B3954]">
          Jawaban cepat! Laser super mengenai {monsterName}!
        </p>
      </motion.div>
    );
  }

  return (
    <div className="tactile-card rounded-2xl p-3.5 sm:p-4 bg-[#E6F7F5] border-[#0F766E] text-center">
      <p className="font-display font-bold text-base sm:text-lg text-[#0F766E] flex items-center justify-center gap-2">
        <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span>Jawaban Benar! Laser balasan mengenai {monsterName}!</span>
      </p>
    </div>
  );
}

export function BattleExplanationCard({
  mistake,
  shield,
  onResume,
}: {
  mistake: MistakeState;
  shield: number;
  onResume: () => void;
}) {
  const correctOption = mistake.question.options[mistake.question.correctIndex];

  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      role="alertdialog"
      aria-labelledby="explanation-title"
      className="tactile-card rounded-2xl p-3.5 sm:p-5 bg-[#FFFDF7] border-[#B91C1C] flex flex-col gap-3"
    >
      <div className="flex items-start gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-[#FEE2E2] border-2 border-[#B91C1C] flex items-center justify-center shrink-0">
          <AlertTriangle className="w-5 h-5 text-[#B91C1C]" aria-hidden="true" />
        </div>
        <div className="space-y-0.5 min-w-0">
          <h2 id="explanation-title" className="font-display text-base sm:text-lg font-bold text-[#B91C1C] leading-snug">
            {mistake.reason === 'timeout'
              ? 'Waktu Habis! Perisai Berkurang 1'
              : 'Jawaban Belum Tepat! Perisai Berkurang 1'}
          </h2>
          <p className="text-xs sm:text-sm font-bold text-[#0B3954]">
            Jawaban benar:{' '}
            <span
              className={
                isPureArabicText(correctOption)
                  ? 'font-arabic text-xl text-[#0F766E]'
                  : 'text-[#0F766E]'
              }
            >
              {OPTION_LABELS[mistake.question.correctIndex]}. {correctOption}
            </span>
          </p>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-[#FEF3C7] border-2 border-[#0B3954] text-xs sm:text-sm text-[#0B3954] leading-relaxed">
        <p className="font-extrabold mb-0.5">Pembahasan Singkat:</p>
        <p>{mistake.question.explanation}</p>
      </div>

      <button
        type="button"
        onClick={onResume}
        className="tactile-btn min-h-[48px] w-full rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-[#FFFDF7] font-display font-bold text-base shrink-0"
      >
        {shield <= 0 ? 'Lihat Hasil Pertempuran' : 'Lanjut Bertempur'}
      </button>
    </motion.section>
  );
}
