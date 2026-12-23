import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, BatteryCharging, BookOpen, CheckCircle2, ChevronLeft, Rocket, Volume2, VolumeX } from 'lucide-react';
import { playChargeSound } from '../../services/soundService';
import { useGameStore } from '../../store/useGameStore';
import type { Level } from '../../types/game';
import { TimerModeSelector } from '../shared/TimerModeSelector';

interface BriefingPhaseProps {
  level: Level;
  onBackToMap: () => void;
  onStartBattle: () => void;
}

export function BriefingPhase({ level, onBackToMap, onStartBattle }: BriefingPhaseProps) {
  const soundEnabled = useGameStore((s) => s.soundEnabled);
  const toggleSound = useGameStore((s) => s.toggleSound);
  const cards = level.briefingCards;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [completedCardIds, setCompletedCardIds] = useState<string[]>([]);

  if (cards.length === 0) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-[#EAF6FF] p-4">
        <div className="tactile-card rounded-2xl p-6 max-w-md w-full text-center space-y-4">
          <h1 className="font-display text-xl font-bold text-[#0B3954]">
            Materi Briefing Belum Tersedia
          </h1>
          <p className="text-sm text-[#294E66]">
            Kartu rangkuman untuk level ini belum ditambahkan. Kembali ke peta untuk memilih level aktif.
          </p>
          <button
            type="button"
            onClick={onBackToMap}
            className="tactile-btn min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F766E] text-[#FFFDF7] font-bold text-sm"
          >
            Kembali ke Peta
          </button>
        </div>
      </div>
    );
  }

  const currentCard = cards[currentIndex];
  const rawEnergy = cards
    .filter((card) => completedCardIds.includes(card.id))
    .reduce((sum, card) => sum + card.energyGain, 0);
  const energyPercent = Math.min(100, rawEnergy);
  const isCurrentCompleted = completedCardIds.includes(currentCard.id);
  const isFullyCharged = energyPercent >= 100;

  const handleConfirmCard = () => {
    if (!isCurrentCompleted) {
      setCompletedCardIds((prev) => [...prev, currentCard.id]);
      playChargeSound(soundEnabled);
    }
    if (currentIndex < cards.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#EAF6FF] text-[#0B3954]">
      <header className="sticky top-0 z-20 bg-[#FFFDF7] border-b-2 border-[#0B3954]">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToMap}
            className="tactile-btn min-h-[44px] px-3 rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] flex items-center gap-1.5 text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Peta</span>
          </button>

          <div className="text-center min-w-0">
            <p className="text-xs font-extrabold uppercase text-[#0F766E]">Fase 1: Briefing</p>
            <h1 className="font-display text-base sm:text-lg font-bold truncate">{level.title}</h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="text-xs font-extrabold px-2.5 py-1.5 rounded-xl bg-[#E6F7F5] border-2 border-[#0B3954]">
              {currentIndex + 1}/{cards.length}
            </div>
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Matikan suara efek' : 'Aktifkan suara efek'}
              className="tactile-btn min-w-[44px] min-h-[44px] rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] flex items-center justify-center"
            >
              {soundEnabled ? (
                <Volume2 className="w-5 h-5 text-[#0B3954]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-5 h-5 text-[#64748B]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-6 flex flex-col justify-between gap-6">
        <section aria-label="Energi Pesawat" className="tactile-card rounded-2xl p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-sm font-bold">
            <span className="flex items-center gap-1.5 text-[#0B3954]">
              <BatteryCharging className="w-5 h-5 text-[#0F766E]" aria-hidden="true" />
              <span>Energi Pesawat</span>
            </span>
            <span className="font-display text-base text-[#0F766E]">{energyPercent}%</span>
          </div>

          <div
            className="w-full h-5 rounded-full bg-[#DCEEFB] border-2 border-[#0B3954] overflow-hidden"
            role="progressbar"
            aria-valuenow={energyPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Persentase energi pesawat"
          >
            <motion.div
              className="h-full rounded-full"
              initial={false}
              animate={{
                width: `${energyPercent}%`,
                backgroundColor: isFullyCharged ? '#F59E0B' : '#0F766E',
              }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
          </div>

          <p className="text-xs font-semibold text-[#294E66]">
            {isFullyCharged
              ? 'Energi penuh 100%! Pesawat siap lepas landas menuju arena pertempuran.'
              : 'Baca setiap kartu rangkuman lalu tekan tombol di bawah untuk mengisi energi sampai 100%.'}
          </p>
        </section>

        <AnimatePresence mode="wait">
          <motion.article
            key={currentCard.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.2 }}
            className="tactile-card rounded-2xl p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-2.5 py-1 rounded-lg bg-[#FEF3C7] border border-[#0B3954] text-[#0B3954]">
                  <BookOpen className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
                  <span>Kartu {currentIndex + 1}</span>
                </span>

                {isCurrentCompleted && (
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#15803D]">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Sudah dipelajari</span>
                  </span>
                )}
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B3954]">
                {currentCard.title}
              </h2>

              <p className="text-sm sm:text-base text-[#1E3A52] leading-relaxed whitespace-pre-line">
                {currentCard.summary}
              </p>

              {currentCard.arabicExample && (
                <div className="p-4 rounded-xl bg-[#EAF6FF] border-2 border-[#0B3954] text-center space-y-1">
                  <p className="font-arabic text-3xl sm:text-4xl text-[#0B3954]" dir="rtl" lang="ar">
                    {currentCard.arabicExample}
                  </p>
                  {currentCard.latinExample && (
                    <p className="text-sm font-bold text-[#0F766E]">{currentCard.latinExample}</p>
                  )}
                </div>
              )}

              <div className="p-3.5 rounded-xl bg-[#FEF3C7] border-2 border-[#B45309] text-sm font-bold text-[#0B3954]">
                Tip Cepat: {currentCard.keyTip}
              </div>

              {isFullyCharged && (
                <div className="pt-1">
                  <TimerModeSelector />
                </div>
              )}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="tactile-btn min-h-[46px] px-4 rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] disabled:opacity-45 font-bold text-sm flex items-center justify-center gap-1.5"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Kartu Sebelumnya</span>
              </button>

              {!isFullyCharged ? (
                <button
                  type="button"
                  onClick={handleConfirmCard}
                  className="tactile-btn min-h-[48px] px-5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-[#FFFDF7] font-display font-bold text-base flex items-center justify-center gap-2"
                >
                  <BatteryCharging className="w-5 h-5" aria-hidden="true" />
                  <span>
                    {isCurrentCompleted
                      ? 'Lanjut ke Kartu Berikutnya'
                      : `Paham! Isi Energi (+${currentCard.energyGain}%)`}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onStartBattle}
                  className="tactile-btn min-h-[48px] px-6 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B3954] font-display font-bold text-base flex items-center justify-center gap-2"
                >
                  <Rocket className="w-5 h-5" aria-hidden="true" />
                  <span>Mulai Pertempuran!</span>
                </button>
              )}
            </div>
          </motion.article>
        </AnimatePresence>
      </main>
    </div>
  );
}
