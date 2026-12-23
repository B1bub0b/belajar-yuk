import { motion, useReducedMotion } from 'framer-motion';
import { Coins, Compass, Plane, Volume2, VolumeX } from 'lucide-react';
import { getAllSubjects } from '../../services/gameContentService';
import { useGameStore } from '../../store/useGameStore';
import type { SubjectId } from '../../types/subject';
import { countCompletedRegularLevelsInSubject } from '../../utils/progressionUtils';
import { SubjectCard } from './SubjectCard';

interface SubjectLobbyViewProps {
  onSelectSubject: (subjectId: SubjectId) => void;
  onOpenShop: () => void;
}

export function SubjectLobbyView({ onSelectSubject, onOpenShop }: SubjectLobbyViewProps) {
  const subjects = getAllSubjects();
  const coins = useGameStore((s) => s.coins);
  const starsByLevel = useGameStore((s) => s.starsByLevel);
  const soundEnabled = useGameStore((s) => s.soundEnabled);
  const toggleSound = useGameStore((s) => s.toggleSound);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      key="subject-lobby"
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      className="min-h-dvh flex flex-col bg-[#EAF6FF] text-[#0B3954]"
    >
      <header className="sticky top-0 z-20 bg-[#FFFDF7] border-b-2 border-[#0B3954]">
        <div className="max-w-5xl mx-auto px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#0F766E] border-2 border-[#0B3954] flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5 text-[#FFFDF7]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-lg sm:text-xl leading-tight truncate">
                Belajar Yuk!
              </h1>
              <p className="text-[11px] sm:text-xs font-semibold text-[#294E66] truncate">
                Portal Petualangan Olimpiade SD
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#FEF3C7] border-2 border-[#0B3954] text-xs sm:text-sm font-bold"
              aria-label={`Total koin ${coins}`}
            >
              <Coins className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
              <span>{coins}</span>
            </div>

            <button
              type="button"
              onClick={onOpenShop}
              className="tactile-btn min-h-[44px] px-2.5 sm:px-3.5 rounded-xl bg-[#FFFDF7] hover:bg-[#FEF3C7] flex items-center gap-1.5 text-xs sm:text-sm font-bold"
              aria-label="Buka Hanggar Pesawat"
            >
              <Plane className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
              <span className="hidden sm:inline">Hanggar</span>
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Matikan suara efek' : 'Aktifkan suara efek'}
              className="tactile-btn min-w-[44px] min-h-[44px] rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] flex items-center justify-center"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#0B3954]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-[#64748B]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-3 sm:px-4 py-6 sm:py-8 space-y-6">
        <section className="tactile-card rounded-3xl p-5 sm:p-6 bg-[#FFFDF7] space-y-2">
          <p className="text-xs font-extrabold uppercase text-[#0F766E]">Pilih Mata Pelajaran</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B3954] leading-tight">
            Mau berpetualang belajar apa hari ini?
          </h2>
          <p className="text-xs sm:text-sm text-[#294E66] max-w-2xl leading-relaxed">
            Kumpulkan koin dari semua mata pelajaran untuk membuka pesawat baru di Hanggar. Progres
            bintang dan skor Try Out CBT tersimpan otomatis di perangkatmu.
          </p>
        </section>

        <section
          aria-label="Daftar Mata Pelajaran"
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
        >
          {subjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              completedLevels={countCompletedRegularLevelsInSubject(subject.islands, starsByLevel)}
              onSelectSubject={onSelectSubject}
            />
          ))}
        </section>
      </main>
    </motion.div>
  );
}
