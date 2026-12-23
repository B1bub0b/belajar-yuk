import { ArrowLeft, CheckSquare, Clock, LayoutGrid } from 'lucide-react';
import { formatExamTime } from '../../utils/examUtils';

interface ExamHeaderProps {
  levelTitle: string;
  remainingSeconds: number;
  answeredCount: number;
  totalQuestions: number;
  onExit: () => void;
  onOpenNavigator: () => void;
  onRequestSubmit: () => void;
}

export function ExamHeader({
  levelTitle,
  remainingSeconds,
  answeredCount,
  totalQuestions,
  onExit,
  onOpenNavigator,
  onRequestSubmit,
}: ExamHeaderProps) {
  const isCriticalTime = remainingSeconds < 180;

  return (
    <header className="sticky top-0 z-20 bg-[#FFFDF7] border-b-2 border-[#0B3954] shrink-0">
      <div className="max-w-3xl mx-auto px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onExit}
            aria-label="Kembali ke Peta"
            className="tactile-btn min-h-[44px] px-2.5 rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] flex items-center gap-1 text-xs sm:text-sm font-bold shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Peta</span>
          </button>

          <div className="min-w-0">
            <p className="text-[11px] font-extrabold uppercase text-[#B45309] leading-none">
              Try Out CBT
            </p>
            <h1 className="font-display text-sm sm:text-base font-bold text-[#0B3954] truncate leading-tight mt-0.5">
              {levelTitle}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            role="timer"
            aria-live="off"
            aria-label={`Sisa waktu ${formatExamTime(remainingSeconds)}`}
            className={`min-h-[44px] px-2.5 sm:px-3 rounded-xl border-2 font-display font-bold text-sm sm:text-base flex items-center gap-1.5 ${
              isCriticalTime
                ? 'bg-[#FEE2E2] border-[#B91C1C] text-[#B91C1C]'
                : 'bg-[#FEF3C7] border-[#0B3954] text-[#0B3954]'
            }`}
          >
            <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{formatExamTime(remainingSeconds)}</span>
          </div>

          <button
            type="button"
            onClick={onOpenNavigator}
            className="tactile-btn min-h-[44px] px-2.5 sm:px-3 rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0B3954]"
            aria-label={`Buka Daftar Soal, ${answeredCount} dari ${totalQuestions} terjawab`}
          >
            <LayoutGrid className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
            <span>
              {answeredCount}/{totalQuestions}
            </span>
          </button>

          <button
            type="button"
            onClick={onRequestSubmit}
            className="tactile-btn min-h-[44px] px-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-[#FFFDF7] font-display font-bold text-xs sm:text-sm flex items-center gap-1.5"
          >
            <CheckSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Kumpulkan</span>
          </button>
        </div>
      </div>
    </header>
  );
}
