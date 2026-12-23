import { BookOpen, Globe, MapPin, Rocket } from 'lucide-react';
import type { SubjectConfig } from '../../types/subject';

interface SubjectCardProps {
  subject: SubjectConfig;
  completedLevels: number;
  onSelectSubject: (subjectId: SubjectConfig['id']) => void;
}

export function SubjectCard({ subject, completedLevels, onSelectSubject }: SubjectCardProps) {
  const totalLevels = subject.totalRegularLevels;
  const progressPercent =
    totalLevels > 0 ? Math.min(100, Math.round((completedLevels / totalLevels) * 100)) : 0;

  return (
    <article
      className="tactile-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5"
      style={{ backgroundColor: '#FFFDF7' }}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div
            className="w-14 h-14 rounded-2xl border-2 border-[#0B3954] flex items-center justify-center shrink-0"
            style={{ backgroundColor: subject.surfaceTint }}
          >
            {subject.icon === 'crescent-book' ? (
              <BookOpen className="w-7 h-7" style={{ color: subject.themeAccent }} aria-hidden="true" />
            ) : (
              <Globe className="w-7 h-7" style={{ color: subject.themeAccent }} aria-hidden="true" />
            )}
          </div>

          <span
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border-2 border-[#0B3954] text-xs font-extrabold text-[#0B3954]"
            style={{ backgroundColor: subject.surfaceTint }}
          >
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{subject.badgeText}</span>
          </span>
        </div>

        <div className="space-y-1.5">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B3954] leading-snug">
            {subject.title}
          </h2>
          <p className="text-xs sm:text-sm font-extrabold" style={{ color: subject.themeAccent }}>
            {subject.subtitle}
          </p>
          <p className="text-xs sm:text-sm text-[#294E66] leading-relaxed">{subject.description}</p>
        </div>

        <div className="p-3 rounded-2xl bg-[#EAF6FF] border-2 border-[#0B3954] space-y-1.5">
          <div className="flex items-center justify-between text-xs font-extrabold text-[#0B3954]">
            <span>Progres Petualangan</span>
            <span>
              {completedLevels} / {totalLevels} Level Selesai
            </span>
          </div>
          <div
            className="w-full h-3 rounded-full bg-[#FFFDF7] border border-[#0B3954] overflow-hidden"
            role="progressbar"
            aria-valuenow={completedLevels}
            aria-valuemin={0}
            aria-valuemax={totalLevels}
            aria-label={`Progres ${subject.title}`}
          >
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%`, backgroundColor: subject.themeAccent }}
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelectSubject(subject.id)}
        className="tactile-btn min-h-[48px] w-full rounded-2xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B3954] font-display font-bold text-base flex items-center justify-center gap-2"
      >
        <Rocket className="w-5 h-5" aria-hidden="true" />
        <span>Mulai Petualangan</span>
      </button>
    </article>
  );
}
