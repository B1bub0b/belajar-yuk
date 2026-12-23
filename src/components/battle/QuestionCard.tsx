import { motion } from 'framer-motion';
import { Timer } from 'lucide-react';
import type { Question } from '../../types/game';
import {
  isCriticalAnswer,
  isPureArabicText,
  OPTION_LABELS,
} from '../../utils/battleUtils';

interface QuestionCardProps {
  question: Question;
  slowMoRemaining: number;
  timeLimit: number;
  criticalThreshold: number;
  timingBadge?: string;
  onAnswer: (selectedIndex: number) => void;
}

export function QuestionCard({
  question,
  slowMoRemaining,
  timeLimit,
  criticalThreshold,
  timingBadge,
  onAnswer,
}: QuestionCardProps) {
  const progressPercent = Math.max(0, Math.min(100, (slowMoRemaining / Math.max(1, timeLimit)) * 100));

  return (
    <motion.section
      key={question.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.16 }}
      aria-label="Soal Pilihan Ganda"
      className="tactile-card rounded-2xl p-3 sm:p-5 space-y-2.5 sm:space-y-3.5"
    >
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] sm:text-xs font-extrabold px-2 py-0.5 rounded-lg bg-[#E6F7F5] border border-[#0B3954] text-[#0B3954]">
            {question.topicTag}
          </span>
          {timingBadge && (
            <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-lg bg-[#E0F2FE] border border-[#0B3954] text-[#0369A1]">
              {timingBadge}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {isCriticalAnswer(slowMoRemaining, timeLimit, criticalThreshold) && (
            <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-lg bg-[#FEF3C7] border border-[#0B3954] text-[#92400E]">
              Critical +10
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold text-[#B45309]">
            <Timer className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            <span>{slowMoRemaining.toFixed(1)} detik</span>
          </span>
        </div>
      </div>

      <div className="w-full h-2 rounded-full bg-[#DCEEFB] border border-[#0B3954] overflow-hidden">
        <div
          className="h-full bg-[#F59E0B] transition-all duration-100"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="space-y-2">
        {question.passage && (
          <div className="p-3 rounded-xl bg-[#F8FAFC] border-2 border-[#0B3954] max-h-44 sm:max-h-52 overflow-y-auto space-y-1">
            <p className="text-[11px] font-extrabold uppercase text-[#0F766E]">Teks Bacaan</p>
            <p className="text-xs sm:text-sm text-[#1E3A52] leading-relaxed whitespace-pre-line">
              {question.passage}
            </p>
          </div>
        )}
        <p className="font-bold text-sm sm:text-base text-[#0B3954] leading-snug whitespace-pre-line">
          {question.prompt}
        </p>
        {question.arabicText && (
          <p
            className="font-arabic text-2xl sm:text-4xl text-center py-1.5 sm:py-2.5 px-3 rounded-xl bg-[#EAF6FF] border-2 border-[#0B3954] text-[#0B3954]"
            dir="rtl"
            lang="ar"
          >
            {question.arabicText}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
        {question.options.map((option, idx) => {
          const isArabicOption = isPureArabicText(option);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onAnswer(idx)}
              className="tactile-btn min-h-[44px] px-3 py-2 rounded-xl bg-[#FFFDF7] hover:bg-[#FEF3C7] text-left flex items-center gap-2.5"
            >
              <span className="w-7 h-7 rounded-lg bg-[#0B3954] text-[#FFFDF7] font-display font-bold text-xs sm:text-sm flex items-center justify-center shrink-0">
                {OPTION_LABELS[idx]}
              </span>
              <span
                dir={isArabicOption ? 'rtl' : undefined}
                lang={isArabicOption ? 'ar' : undefined}
                className={
                  isArabicOption
                    ? 'font-arabic text-2xl font-bold text-[#0B3954] leading-normal flex-1 text-right pr-1'
                    : 'text-xs sm:text-sm font-bold text-[#0B3954] leading-snug'
                }
              >
                {option}
              </span>
            </button>
          );
        })}
      </div>
    </motion.section>
  );
}
