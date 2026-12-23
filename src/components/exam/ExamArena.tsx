import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { useExamController } from '../../hooks/useExamController';
import type { ExamLevel } from '../../types/exam';
import { ExamHeader } from './ExamHeader';
import { ExamNavigatorModal } from './ExamNavigatorModal';
import { ExamQuestionCard } from './ExamQuestionCard';
import { ExamResultView } from './ExamResultView';

interface ExamArenaProps {
  level: ExamLevel;
  onExitToMap: () => void;
}

export function ExamArena({ level, onExitToMap }: ExamArenaProps) {
  const {
    questions,
    currentIndex,
    currentQuestion,
    answers,
    flagged,
    remainingSeconds,
    answeredCount,
    flaggedCount,
    unansweredCount,
    isNavigatorOpen,
    isSubmitConfirmOpen,
    result,
    setIsNavigatorOpen,
    setIsSubmitConfirmOpen,
    selectOption,
    toggleFlag,
    goToQuestion,
    goPrev,
    goNext,
    requestSubmit,
    submitExam,
    restartExam,
  } = useExamController(level);

  if (result) {
    return (
      <ExamResultView
        levelTitle={level.title}
        result={result}
        questions={questions}
        answers={answers}
        onRestart={restartExam}
        onExitToMap={onExitToMap}
      />
    );
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-[#EAF6FF] p-4">
        <div className="tactile-card rounded-2xl p-6 max-w-md w-full text-center space-y-4">
          <h1 className="font-display text-xl font-bold text-[#0B3954]">Materi sedang disiapkan</h1>
          <p className="text-sm text-[#294E66]">
            Bank soal untuk paket Try Out ini sedang disiapkan. Kembali ke peta untuk menjelajahi
            pulau lain.
          </p>
          <button
            type="button"
            onClick={onExitToMap}
            className="tactile-btn min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F766E] text-[#FFFDF7] font-bold text-sm"
          >
            Kembali ke Peta
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh flex flex-col bg-[#EAF6FF] text-[#0B3954]">
      <ExamHeader
        levelTitle={level.title}
        remainingSeconds={remainingSeconds}
        answeredCount={answeredCount}
        totalQuestions={questions.length}
        onExit={onExitToMap}
        onOpenNavigator={() => setIsNavigatorOpen(true)}
        onRequestSubmit={requestSubmit}
      />

      <main className="flex-1 max-w-3xl w-full mx-auto px-3 sm:px-4 py-4">
        <ExamQuestionCard
          question={currentQuestion}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
          selectedOption={answers[currentIndex]}
          isFlagged={Boolean(flagged[currentIndex])}
          onSelectOption={selectOption}
          onToggleFlag={toggleFlag}
          onPrev={goPrev}
          onNext={goNext}
        />
      </main>

      <ExamNavigatorModal
        isOpen={isNavigatorOpen}
        totalQuestions={questions.length}
        currentIndex={currentIndex}
        answers={answers}
        flagged={flagged}
        onSelectIndex={goToQuestion}
        onClose={() => setIsNavigatorOpen(false)}
      />

      <AnimatePresence>
        {isSubmitConfirmOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0B3954]/55 flex items-center justify-center p-4"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="submit-confirm-title"
            onClick={() => setIsSubmitConfirmOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-sm tactile-card rounded-2xl p-5 space-y-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] border-2 border-[#B45309] flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5 text-[#B45309]" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h2 id="submit-confirm-title" className="font-display text-lg font-bold text-[#0B3954]">
                    Kumpulkan Ujian?
                  </h2>
                  <p className="text-xs sm:text-sm text-[#294E66] leading-relaxed">
                    {unansweredCount > 0 || flaggedCount > 0
                      ? `Masih ada ${unansweredCount} soal belum dijawab dan ${flaggedCount} soal ditandai ragu-ragu. Yakin ingin mengumpulkan sekarang?`
                      : 'Seluruh 30 soal sudah terjawab. Yakin ingin mengumpulkan ujian sekarang?'}
                  </p>
                </div>
              </div>

              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsSubmitConfirmOpen(false)}
                  className="tactile-btn min-h-[44px] flex-1 rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] font-bold text-sm text-[#0B3954]"
                >
                  Cek Lagi
                </button>
                <button
                  type="button"
                  onClick={submitExam}
                  className="tactile-btn min-h-[44px] flex-1 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-[#FFFDF7] font-display font-bold text-sm"
                >
                  Ya, Kumpulkan
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
