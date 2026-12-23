import { useBattleController } from '../../hooks/useBattleController';
import type { Level } from '../../types/game';
import { BattleCanvas } from './BattleCanvas';
import {
  BattleCounterBanner,
  BattleExplanationCard,
  BattleFlyingBanner,
} from './BattleFeedbackCards';
import { BattleHeader } from './BattleHeader';
import { BattleResultCard } from './BattleResultCard';
import { BattleStatusBars } from './BattleStatusBars';
import { QuestionCard } from './QuestionCard';

interface BattleArenaProps {
  level: Level;
  onExitToMap: () => void;
  onReplayBriefing: () => void;
}

export function BattleArena({ level, onExitToMap, onReplayBriefing }: BattleArenaProps) {
  const {
    plane,
    maxShield,
    maxMonsterHp,
    soundEnabled,
    toggleSound,
    phase,
    monsterHp,
    shield,
    slowMoRemaining,
    currentTimeLimit,
    currentCriticalThreshold,
    timerBadgeLabel,
    lastHitCritical,
    lastMistake,
    summary,
    currentQuestion,
    handleProjectileLaunched,
    handleAnswer,
    handleResumeAfterExplanation,
    handleTogglePause,
    resetBattle,
  } = useBattleController(level);

  if (!currentQuestion) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-[#EAF6FF] p-4">
        <div className="tactile-card rounded-2xl p-6 max-w-md w-full text-center space-y-4">
          <h1 className="font-display text-xl font-bold text-[#0B3954]">Soal Belum Tersedia</h1>
          <p className="text-sm text-[#294E66]">
            Level ini belum memiliki daftar soal pertempuran. Kembali ke peta pulau.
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
      <BattleHeader
        levelTitle={level.title}
        phase={phase}
        soundEnabled={soundEnabled}
        onExitToMap={onExitToMap}
        onToggleSound={toggleSound}
        onTogglePause={handleTogglePause}
      />

      <main className="flex-1 max-w-3xl w-full mx-auto px-3 sm:px-4 py-2.5 sm:py-4 flex flex-col gap-2.5 sm:gap-3.5">
        <BattleStatusBars
          planeName={plane.name}
          shield={shield}
          maxShield={maxShield}
          monsterName={level.monster.name}
          monsterHp={monsterHp}
          maxMonsterHp={maxMonsterHp}
        />

        <BattleCanvas
          phase={phase}
          plane={plane}
          monster={level.monster}
          monsterHp={monsterHp}
          shield={shield}
          slowMoRemaining={slowMoRemaining}
          slowMoDuration={currentTimeLimit}
          isCriticalHit={lastHitCritical}
          onProjectileLaunched={handleProjectileLaunched}
        />

        {phase === 'flying' && <BattleFlyingBanner monsterName={level.monster.name} />}

        {phase === 'counter_laser' && (
          <BattleCounterBanner monsterName={level.monster.name} isCritical={lastHitCritical} />
        )}

        {phase === 'slowmo' && (
          <QuestionCard
            question={currentQuestion}
            slowMoRemaining={slowMoRemaining}
            timeLimit={currentTimeLimit}
            criticalThreshold={currentCriticalThreshold}
            timingBadge={timerBadgeLabel}
            onAnswer={handleAnswer}
          />
        )}

        {phase === 'explanation' && lastMistake && (
          <BattleExplanationCard
            mistake={lastMistake}
            shield={shield}
            onResume={handleResumeAfterExplanation}
          />
        )}

        {(phase === 'victory' || phase === 'defeat') && summary && (
          <BattleResultCard
            monsterName={level.monster.name}
            summary={summary}
            onRestart={() => resetBattle()}
            onReplayBriefing={onReplayBriefing}
            onExitToMap={onExitToMap}
          />
        )}
      </main>
    </div>
  );
}
