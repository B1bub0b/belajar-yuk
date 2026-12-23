import { useState } from 'react';
import { Award, CheckCircle2, Clock, Coins, RotateCcw, XCircle } from 'lucide-react';
import type { ExamQuestion, ExamResult, ExamReviewFilter } from '../../types/exam';
import { isPureArabicText, OPTION_LABELS } from '../../utils/battleUtils';
import { formatExamTime } from '../../utils/examUtils';

interface ExamResultViewProps {
  levelTitle: string;
  result: ExamResult;
  questions: ExamQuestion[];
  answers: Record<number, number>;
  onRestart: () => void;
  onExitToMap: () => void;
}

export function ExamResultView({
  levelTitle,
  result,
  questions,
  answers,
  onRestart,
  onExitToMap,
}: ExamResultViewProps) {
  const [filter, setFilter] = useState<ExamReviewFilter>('all');

  const reviewItems = questions
    .map((question, idx) => ({
      index: idx,
      question,
      chosen: answers[idx],
      isCorrect: answers[idx] === question.correctIndex,
    }))
    .filter((item) => {
      if (filter === 'correct') return item.isCorrect;
      if (filter === 'incorrect') return !item.isCorrect;
      return true;
    });

  return (
    <div className="min-h-dvh bg-[#EAF6FF] text-[#0B3954] py-4 sm:py-6 px-3 sm:px-4">
      <div className="max-w-3xl mx-auto space-y-4">
        <section className="tactile-card rounded-2xl p-5 sm:p-6 text-center space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-extrabold uppercase text-[#B45309]">Hasil Try Out CBT</p>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-[#0B3954]">{levelTitle}</h1>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <div className="px-6 py-3 rounded-2xl bg-[#FEF3C7] border-2 border-[#0B3954] inline-flex items-baseline gap-1">
              <span className="font-display text-4xl sm:text-5xl font-bold text-[#0B3954]">
                {result.score}
              </span>
              <span className="text-sm font-extrabold text-[#294E66]">/ 100</span>
            </div>
            {result.isNewBest && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#DCFCE7] border border-[#15803D] text-xs font-extrabold text-[#166534]">
                <Award className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Rekor Skor Baru!</span>
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
            <div className="p-2.5 rounded-xl bg-[#DCFCE7] border-2 border-[#0B3954]">
              <p className="text-[11px] font-bold text-[#166534]">Benar</p>
              <p className="font-display text-lg font-bold text-[#166534]">{result.correctCount}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#FEE2E2] border-2 border-[#0B3954]">
              <p className="text-[11px] font-bold text-[#B91C1C]">Salah</p>
              <p className="font-display text-lg font-bold text-[#B91C1C]">{result.wrongCount}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#E2E8F0] border-2 border-[#0B3954]">
              <p className="text-[11px] font-bold text-[#334155]">Kosong</p>
              <p className="font-display text-lg font-bold text-[#334155]">{result.unansweredCount}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#EAF6FF] border-2 border-[#0B3954]">
              <p className="text-[11px] font-bold text-[#294E66]">Waktu</p>
              <p className="font-display text-lg font-bold text-[#0B3954] flex items-center justify-center gap-1">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{formatExamTime(result.elapsedSeconds)}</span>
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1 p-2.5 rounded-xl bg-[#FEF3C7] border-2 border-[#0B3954]">
              <p className="text-[11px] font-bold text-[#92400E]">Hadiah</p>
              <p className="font-display text-lg font-bold text-[#B45309] flex items-center justify-center gap-1">
                <Coins className="w-4 h-4" aria-hidden="true" />
                <span>+{result.coinsEarned}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <button
              type="button"
              onClick={onRestart}
              className="tactile-btn min-h-[46px] flex-1 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-[#FFFDF7] font-display font-bold text-sm flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Ulangi Try Out (Soal Baru)</span>
            </button>
            <button
              type="button"
              onClick={onExitToMap}
              className="tactile-btn min-h-[46px] flex-1 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B3954] font-display font-bold text-sm"
            >
              Kembali ke Peta
            </button>
          </div>
        </section>

        <section aria-label="Rapor per Bidang" className="tactile-card rounded-2xl p-4 sm:p-5 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#0B3954]">Rapor per Bidang</h2>
          <div className="space-y-3">
            {result.domainScores.map((domain) => (
              <div key={domain.domainId} className="space-y-1">
                <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                  <span className="text-[#0B3954]">{domain.domainName}</span>
                  <span className="text-[#294E66]">
                    {domain.correct}/{domain.total} benar ({domain.percentage}%)
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-[#DCEEFB] border border-[#0B3954] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${domain.percentage}%`, backgroundColor: domain.domainColor }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Review Pembahasan" className="tactile-card rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <h2 className="font-display text-lg font-bold text-[#0B3954]">Review Pembahasan</h2>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: `Semua (${questions.length})` },
                  { id: 'incorrect', label: `Salah / Kosong (${result.wrongCount + result.unansweredCount})` },
                  { id: 'correct', label: `Benar (${result.correctCount})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={filter === tab.id}
                  className={`tactile-btn min-h-[40px] px-3 rounded-xl text-xs font-extrabold ${
                    filter === tab.id
                      ? 'bg-[#0B3954] text-[#FFFDF7]'
                      : 'bg-[#FFFDF7] hover:bg-[#EAF6FF] text-[#0B3954]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {reviewItems.length === 0 ? (
            <p className="text-sm font-bold text-[#294E66] text-center py-6">
              Tidak ada soal pada kategori filter ini.
            </p>
          ) : (
            <div className="space-y-3">
              {reviewItems.map(({ index, question, chosen, isCorrect }) => {
                const correctText = question.options[question.correctIndex];
                const chosenText = chosen !== undefined ? question.options[chosen] : null;

                return (
                  <article
                    key={`${question.id}-${index}`}
                    className="p-3.5 sm:p-4 rounded-xl bg-[#FFFDF7] border-2 border-[#0B3954] space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-lg bg-[#0B3954] text-[#FFFDF7] text-xs font-extrabold">
                          No. {index + 1}
                        </span>
                        <span
                          className="px-2 py-0.5 rounded-lg text-[11px] font-extrabold text-[#FFFDF7]"
                          style={{ backgroundColor: question.domainColor }}
                        >
                          {question.domainName}
                        </span>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 text-xs font-extrabold ${
                          isCorrect ? 'text-[#166534]' : 'text-[#B91C1C]'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            <span>Benar</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" aria-hidden="true" />
                            <span>{chosen === undefined ? 'Tidak Dijawab' : 'Salah'}</span>
                          </>
                        )}
                      </span>
                    </div>

                    {question.passage && (
                      <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-[#0B3954] max-h-40 overflow-y-auto space-y-0.5">
                        <p className="text-[10px] font-extrabold uppercase text-[#0F766E]">Teks Bacaan</p>
                        <p className="text-xs text-[#1E3A52] leading-relaxed whitespace-pre-line">
                          {question.passage}
                        </p>
                      </div>
                    )}

                    <p className="text-xs sm:text-sm font-bold text-[#0B3954] leading-snug">
                      {question.prompt}
                    </p>

                    {question.arabicText && (
                      <p
                        className="font-arabic text-2xl sm:text-3xl text-center py-1.5 px-3 rounded-lg bg-[#EAF6FF] border border-[#0B3954] text-[#0B3954]"
                        dir="rtl"
                        lang="ar"
                      >
                        {question.arabicText}
                      </p>
                    )}

                    <div className="text-xs sm:text-sm space-y-1">
                      <p className="font-bold text-[#294E66]">
                        Jawabanmu:{' '}
                        <span className={isCorrect ? 'text-[#166534]' : 'text-[#B91C1C]'}>
                          {chosen !== undefined && chosenText
                            ? `${OPTION_LABELS[chosen]}. ${chosenText}`
                            : '(Belum dijawab)'}
                        </span>
                      </p>
                      <p className="font-bold text-[#0B3954]">
                        Kunci jawaban:{' '}
                        <span
                          className={
                            isPureArabicText(correctText)
                              ? 'font-arabic text-xl text-[#0F766E]'
                              : 'text-[#0F766E]'
                          }
                        >
                          {OPTION_LABELS[question.correctIndex]}. {correctText}
                        </span>
                      </p>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[#FEF3C7] border border-[#0B3954] text-xs text-[#0B3954] leading-relaxed">
                      <span className="font-extrabold">Pembahasan: </span>
                      <span>{question.explanation}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
