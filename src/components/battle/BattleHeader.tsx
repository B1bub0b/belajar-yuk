import { ArrowLeft, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { ArenaPhase } from './BattleCanvas';

interface BattleHeaderProps {
  levelTitle: string;
  phase: ArenaPhase;
  soundEnabled: boolean;
  onExitToMap: () => void;
  onToggleSound: () => void;
  onTogglePause: () => void;
}

export function BattleHeader({
  levelTitle,
  phase,
  soundEnabled,
  onExitToMap,
  onToggleSound,
  onTogglePause,
}: BattleHeaderProps) {
  const canPause = phase === 'flying' || phase === 'slowmo' || phase === 'paused';

  return (
    <header className="sticky top-0 z-20 bg-[#FFFDF7] border-b-2 border-[#0B3954] shrink-0">
      <div className="max-w-3xl mx-auto px-3 sm:px-4 py-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onExitToMap}
          className="tactile-btn min-h-[44px] px-2.5 sm:px-3 rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] flex items-center gap-1 text-xs sm:text-sm font-bold shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Peta</span>
        </button>

        <div className="text-center min-w-0">
          <p className="text-[11px] font-extrabold uppercase text-[#0F766E] leading-none">
            Fase 2: Pertempuran
          </p>
          <h1 className="font-display text-sm sm:text-lg font-bold truncate leading-tight mt-0.5">
            {levelTitle}
          </h1>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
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

          <button
            type="button"
            onClick={onTogglePause}
            disabled={!canPause}
            aria-label={phase === 'paused' ? 'Lanjutkan permainan' : 'Jeda permainan'}
            className="tactile-btn min-w-[44px] min-h-[44px] px-2.5 sm:px-3 rounded-xl bg-[#FFFDF7] hover:bg-[#FEF3C7] disabled:opacity-45 flex items-center justify-center gap-1.5 text-sm font-bold"
          >
            {phase === 'paused' ? (
              <>
                <Play className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Lanjut</span>
              </>
            ) : (
              <>
                <Pause className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Jeda</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
