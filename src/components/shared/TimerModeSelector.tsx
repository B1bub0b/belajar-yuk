import { Clock } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import type { BattleTimerMode } from '../../types/game';

const MANUAL_OPTIONS: { value: Exclude<BattleTimerMode, 'default'>; label: string }[] = [
  { value: 30, label: '30 Detik' },
  { value: 45, label: '45 Detik' },
  { value: 60, label: '1 Menit' },
];

export function TimerModeSelector() {
  const battleTimerMode = useGameStore((s) => s.battleTimerMode);
  const setBattleTimerMode = useGameStore((s) => s.setBattleTimerMode);
  const isDefaultSelected = battleTimerMode === 'default';

  return (
    <div className="space-y-2" role="group" aria-label="Pilih waktu jawab per soal">
      <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0B3954]">
        <Clock className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
        <span>Waktu Jawab per Soal</span>
      </div>

      <button
        type="button"
        onClick={() => setBattleTimerMode('default')}
        aria-pressed={isDefaultSelected}
        className={`w-full min-h-[54px] px-3.5 py-2.5 rounded-xl border-2 text-left transition-colors ${
          isDefaultSelected
            ? 'bg-[#0F766E] border-[#0B3954] text-[#FFFDF7] shadow-[0_2px_0_#0B3954]'
            : 'bg-[#FFFDF7] border-[#0B3954]/45 text-[#0B3954] hover:bg-[#EAF6FF]'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-display font-bold text-sm">Otomatis</span>
          <span
            className={`text-[10px] sm:text-[11px] font-extrabold px-2 py-0.5 rounded-full border ${
              isDefaultSelected
                ? 'bg-[#F59E0B] border-[#0B3954] text-[#0B3954]'
                : 'bg-[#FEF3C7] border-[#B45309] text-[#92400E]'
            }`}
          >
            ★ Recommended
          </span>
        </div>
        <p
          className={`mt-0.5 text-[11px] font-semibold leading-snug ${
            isDefaultSelected ? 'text-[#E6F7F5]' : 'text-[#294E66]'
          }`}
        >
          Sesuai bobot soal (30d biasa • 45d panjang • 60d reading)
        </p>
      </button>

      <div className="grid grid-cols-3 gap-2">
        {MANUAL_OPTIONS.map((option) => {
          const isSelected = battleTimerMode === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setBattleTimerMode(option.value)}
              aria-pressed={isSelected}
              className={`min-h-[44px] px-2 py-2 rounded-xl border-2 font-display font-bold text-xs sm:text-sm transition-colors ${
                isSelected
                  ? 'bg-[#0F766E] border-[#0B3954] text-[#FFFDF7] shadow-[0_2px_0_#0B3954]'
                  : 'bg-[#FFFDF7] border-[#0B3954]/45 text-[#0B3954] hover:bg-[#EAF6FF]'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
