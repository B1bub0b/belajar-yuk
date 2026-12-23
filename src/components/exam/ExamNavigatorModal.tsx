import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface ExamNavigatorModalProps {
  isOpen: boolean;
  totalQuestions: number;
  currentIndex: number;
  answers: Record<number, number>;
  flagged: Record<number, boolean>;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export function ExamNavigatorModal({
  isOpen,
  totalQuestions,
  currentIndex,
  answers,
  flagged,
  onSelectIndex,
  onClose,
}: ExamNavigatorModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-[#0B3954]/55 flex items-end sm:items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="navigator-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.18 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md tactile-card rounded-2xl p-4 sm:p-5 space-y-4 max-h-[85dvh] overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 id="navigator-modal-title" className="font-display text-lg font-bold text-[#0B3954]">
                Daftar Soal (1-{totalQuestions})
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup daftar soal"
                className="tactile-btn min-w-[44px] min-h-[44px] rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] flex items-center justify-center"
              >
                <X className="w-4 h-4 text-[#0B3954]" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#294E66]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-[#E2E8F0] border border-[#64748B]" />
                <span>Belum dijawab</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-[#DCFCE7] border border-[#15803D]" />
                <span>Sudah dijawab</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-[#FEF3C7] border border-[#B45309]" />
                <span>Ragu-ragu</span>
              </span>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
              {Array.from({ length: totalQuestions }).map((_, idx) => {
                const isActive = idx === currentIndex;
                const isFlagged = Boolean(flagged[idx]);
                const isAnswered = answers[idx] !== undefined;

                const statusClass = isFlagged
                  ? 'bg-[#FEF3C7] border-[#B45309] text-[#92400E]'
                  : isAnswered
                    ? 'bg-[#DCFCE7] border-[#15803D] text-[#166534]'
                    : 'bg-[#E2E8F0] border-[#64748B] text-[#334155]';

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onSelectIndex(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    aria-label={`Soal nomor ${idx + 1}, ${
                      isFlagged ? 'ragu-ragu' : isAnswered ? 'sudah dijawab' : 'belum dijawab'
                    }`}
                    className={`min-h-[44px] rounded-xl border-2 font-display font-bold text-sm transition-transform active:scale-95 ${statusClass} ${
                      isActive ? 'ring-3 ring-[#0B3954] ring-offset-1' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
