import { ChevronLeft, ChevronRight, Flag } from 'lucide-react';
import type { ExamQuestion } from '../../types/exam';
import { isPureArabicText, OPTION_LABELS } from '../../utils/battleUtils';

interface ExamQuestionCardProps {
  question: ExamQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedOption?: number;
  isFlagged: boolean;
  onSelectOption: (optionIndex: number) => void;
  onToggleFlag: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ExamQuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedOption,
  isFlagged,
  onSelectOption,
  onToggleFlag,
  onPrev,
  onNext,
}: ExamQuestionCardProps) {
  const isFirst = questionNumber === 1;
  const isLast = questionNumber === totalQuestions;

  return (
    <section
      aria-label={`Soal nomor ${questionNumber} dari ${totalQuestions}`}
      className="tactile-card rounded-2xl p-4 sm:p-6 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-1 rounded-lg bg-[#0B3954] text-[#FFFDF7] font-display font-bold text-xs sm:text-sm">
            Soal {questionNumber} / {totalQuestions}
          </span>
          <span
            className="px-2.5 py-1 rounded-lg border border-[#0B3954] text-xs font-extrabold text-[#FFFDF7]"
            style={{ backgroundColor: question.domainColor }}
          >
            {question.domainName}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleFlag}
          aria-pressed={isFlagged}
          className={`tactile-btn min-h-[44px] px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 ${
            isFlagged
              ? 'bg-[#FEF3C7] text-[#92400E] border-[#B45309]'
              : 'bg-[#FFFDF7] hover:bg-[#FEF3C7] text-[#0B3954]'
          }`}
        >
          <Flag className="w-4 h-4" aria-hidden="true" />
          <span>{isFlagged ? 'Ditandai Ragu' : 'Ragu-ragu'}</span>
        </button>
      </div>

      <div className="space-y-3">
        {question.passage && (
          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border-2 border-[#0B3954] max-h-48 sm:max-h-56 overflow-y-auto space-y-1">
            <p className="text-[11px] font-extrabold uppercase text-[#0F766E]">Teks Bacaan</p>
            <p className="text-xs sm:text-sm text-[#1E3A52] leading-relaxed whitespace-pre-line">
              {question.passage}
            </p>
          </div>
        )}
        <p className="font-bold text-sm sm:text-base text-[#0B3954] leading-relaxed">
          {question.prompt}
        </p>

        {question.arabicText && (
          <p
            className="font-arabic text-2xl sm:text-4xl text-center py-2.5 px-4 rounded-xl bg-[#EAF6FF] border-2 border-[#0B3954] text-[#0B3954]"
            dir="rtl"
            lang="ar"
          >
            {question.arabicText}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        {question.options.map((option, idx) => {
          const isSelected = selectedOption === idx;
          const isArabicOption = isPureArabicText(option);

          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectOption(idx)}
              aria-pressed={isSelected}
              className={`tactile-btn min-h-[48px] px-3.5 py-2.5 rounded-xl text-left flex items-center gap-3 ${
                isSelected
                  ? 'bg-[#E6F7F5] border-[#0F766E]'
                  : 'bg-[#FFFDF7] hover:bg-[#FEF3C7]'
              }`}
            >
              <span
                className={`w-8 h-8 rounded-lg font-display font-bold text-sm flex items-center justify-center shrink-0 border-2 border-[#0B3954] ${
                  isSelected
                    ? 'bg-[#0F766E] text-[#FFFDF7]'
                    : 'bg-[#0B3954] text-[#FFFDF7]'
                }`}
              >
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

      <div className="pt-2 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          className="tactile-btn min-h-[46px] px-4 rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] disabled:opacity-45 font-bold text-xs sm:text-sm flex items-center gap-1.5 text-[#0B3954]"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Sebelumnya</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={isLast}
          className="tactile-btn min-h-[46px] px-4 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] disabled:opacity-45 font-display font-bold text-xs sm:text-sm flex items-center gap-1.5 text-[#0B3954]"
        >
          <span>Berikutnya</span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
