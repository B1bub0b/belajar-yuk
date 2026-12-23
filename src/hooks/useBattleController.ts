import { useCallback, useEffect, useRef, useState } from 'react';
import { getAllIslands, getEquippedPlane, getNextLevelId } from '../services/gameContentService';
import {
  playCorrectSound,
  playCriticalSound,
  playLaserSound,
  playVictorySound,
  playWrongSound,
} from '../services/soundService';
import { useGameStore } from '../store/useGameStore';
import type { BattleSummary, Level, Question } from '../types/game';
import type { ArenaPhase } from '../utils/battleCanvasRenderer';
import {
  BASE_SHIELD,
  calculateBattleSummary,
  getQuestionTiming,
  isCriticalAnswer,
  pickBattleQuestions,
} from '../utils/battleUtils';
import { findNewlyUnlockedIsland } from '../utils/progressionUtils';
import type { MistakeState } from '../components/battle/BattleFeedbackCards';

export function useBattleController(level: Level) {
  const equippedPlaneId = useGameStore((s) => s.equippedPlaneId);
  const soundEnabled = useGameStore((s) => s.soundEnabled);
  const battleTimerMode = useGameStore((s) => s.battleTimerMode);
  const toggleSound = useGameStore((s) => s.toggleSound);
  const completeLevel = useGameStore((s) => s.completeLevel);

  const plane = getEquippedPlane(equippedPlaneId);
  const maxShield = BASE_SHIELD + plane.shieldBonus;

  const [battleQuestions, setBattleQuestions] = useState<Question[]>(() =>
    pickBattleQuestions(level.questions)
  );
  const maxMonsterHp = battleQuestions.length;

  const [phase, setPhase] = useState<ArenaPhase>('flying');
  const [phaseBeforePause, setPhaseBeforePause] = useState<ArenaPhase>('flying');
  const [monsterHp, setMonsterHp] = useState(maxMonsterHp);
  const [shield, setShield] = useState(maxShield);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [slowMoRemaining, setSlowMoRemaining] = useState(() =>
    getQuestionTiming(battleQuestions[0], battleTimerMode).timeLimit
  );
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [criticalCount, setCriticalCount] = useState(0);
  const [lastHitCritical, setLastHitCritical] = useState(false);
  const [lastMistake, setLastMistake] = useState<MistakeState | null>(null);
  const [summary, setSummary] = useState<BattleSummary | null>(null);
  const prevLevelIdRef = useRef(level.id);

  const resetBattle = useCallback(
    (questions: Question[] = level.questions) => {
      const nextQuestions = pickBattleQuestions(questions);
      setBattleQuestions(nextQuestions);
      setMonsterHp(nextQuestions.length);
      setShield(maxShield);
      setQuestionIndex(0);
      setSlowMoRemaining(getQuestionTiming(nextQuestions[0], battleTimerMode).timeLimit);
      setCorrectCount(0);
      setWrongCount(0);
      setCriticalCount(0);
      setLastHitCritical(false);
      setLastMistake(null);
      setSummary(null);
      setPhase('flying');
    },
    [battleTimerMode, level.questions, maxShield]
  );

  useEffect(() => {
    if (prevLevelIdRef.current === level.id) return;
    prevLevelIdRef.current = level.id;
    resetBattle(level.questions);
  }, [level.id, level.questions, resetBattle]);

  const currentQuestion: Question | undefined =
    battleQuestions.length > 0 ? battleQuestions[questionIndex % battleQuestions.length] : undefined;
  const currentTiming = getQuestionTiming(currentQuestion, battleTimerMode);
  const currentTimeLimit = currentTiming.timeLimit;
  const currentCriticalThreshold = currentTiming.criticalThreshold;

  const finishBattle = useCallback(
    (
      victory: boolean,
      nextCorrect: number,
      nextWrong: number,
      nextShield: number,
      nextCriticalCount: number
    ) => {
      const baseResult = calculateBattleSummary({
        levelId: level.id,
        rewardCoins: level.rewardCoins,
        victory,
        correctCount: nextCorrect,
        wrongCount: nextWrong,
        remainingShield: nextShield,
        criticalCount: nextCriticalCount,
      });

      let newlyUnlockedIslandName: string | undefined;
      if (victory) {
        const storeState = useGameStore.getState();
        const newlyUnlocked = findNewlyUnlockedIsland(
          level.id,
          getAllIslands(storeState.activeSubjectId),
          storeState.starsByLevel
        );
        newlyUnlockedIslandName = newlyUnlocked?.name;
        const nextLevelId = getNextLevelId(level.id, storeState.activeSubjectId);
        completeLevel(level.id, baseResult.starsEarned, baseResult.coinsEarned, nextLevelId);
        playVictorySound(soundEnabled);
      } else {
        completeLevel(level.id, 0, baseResult.coinsEarned);
      }

      setSummary({
        ...baseResult,
        newlyUnlockedIslandName,
      });
      setPhase(victory ? 'victory' : 'defeat');
    },
    [completeLevel, level.id, level.rewardCoins, soundEnabled]
  );

  const handleProjectileLaunched = useCallback(() => {
    setSlowMoRemaining(currentTimeLimit);
    setPhase('slowmo');
  }, [currentTimeLimit]);

  const triggerMistake = useCallback(
    (reason: 'wrong' | 'timeout') => {
      if (!currentQuestion) return;
      playWrongSound(soundEnabled);
      setShield(Math.max(0, shield - 1));
      setWrongCount(wrongCount + 1);
      setLastMistake({ question: currentQuestion, reason });
      setPhase('shield_hit');

      window.setTimeout(() => {
        setPhase('explanation');
      }, 420);
    },
    [currentQuestion, shield, soundEnabled, wrongCount]
  );

  const handleAnswer = useCallback(
    (selectedIndex: number) => {
      if (phase !== 'slowmo' || !currentQuestion) return;

      if (selectedIndex === currentQuestion.correctIndex) {
        const isCritical = isCriticalAnswer(
          slowMoRemaining,
          currentTimeLimit,
          currentCriticalThreshold
        );
        if (isCritical) {
          playCriticalSound(soundEnabled);
        } else {
          playCorrectSound(soundEnabled);
        }
        window.setTimeout(() => playLaserSound(soundEnabled), 95);

        const nextMonsterHp = Math.max(0, monsterHp - 1);
        const nextCorrect = correctCount + 1;
        const nextCriticalCount = isCritical ? criticalCount + 1 : criticalCount;

        setCorrectCount(nextCorrect);
        setCriticalCount(nextCriticalCount);
        setLastHitCritical(isCritical);
        setMonsterHp(nextMonsterHp);
        setPhase('counter_laser');

        window.setTimeout(() => {
          setLastHitCritical(false);
          if (nextMonsterHp <= 0) {
            finishBattle(true, nextCorrect, wrongCount, shield, nextCriticalCount);
          } else {
            setQuestionIndex((prev) => prev + 1);
            setPhase('flying');
          }
        }, isCritical ? 900 : 700);
      } else {
        setLastHitCritical(false);
        triggerMistake('wrong');
      }
    },
    [
      correctCount,
      criticalCount,
      currentCriticalThreshold,
      currentQuestion,
      currentTimeLimit,
      finishBattle,
      monsterHp,
      phase,
      shield,
      slowMoRemaining,
      soundEnabled,
      triggerMistake,
      wrongCount,
    ]
  );

  const handleResumeAfterExplanation = () => {
    setLastMistake(null);
    if (shield <= 0) {
      finishBattle(false, correctCount, wrongCount, 0, criticalCount);
      return;
    }
    setQuestionIndex((prev) => prev + 1);
    setPhase('flying');
  };

  const handleTogglePause = () => {
    if (phase === 'paused') {
      setPhase(phaseBeforePause);
    } else if (phase === 'flying' || phase === 'slowmo') {
      setPhaseBeforePause(phase);
      setPhase('paused');
    }
  };

  useEffect(() => {
    if (phase !== 'slowmo') return;

    const interval = window.setInterval(() => {
      setSlowMoRemaining((prev) => {
        const next = Math.max(0, Number((prev - 0.1).toFixed(1)));
        if (next <= 0) {
          window.clearInterval(interval);
          triggerMistake('timeout');
          return 0;
        }
        return next;
      });
    }, 100);

    return () => window.clearInterval(interval);
  }, [phase, triggerMistake]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (phase === 'slowmo' && ['1', '2', '3', '4'].includes(event.key)) {
        handleAnswer(Number(event.key) - 1);
      } else if (event.key === 'Escape' && (phase === 'flying' || phase === 'slowmo' || phase === 'paused')) {
        handleTogglePause();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  return {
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
    timerBadgeLabel: currentTiming.badgeLabel,
    lastHitCritical,
    lastMistake,
    summary,
    currentQuestion,
    handleProjectileLaunched,
    handleAnswer,
    handleResumeAfterExplanation,
    handleTogglePause,
    resetBattle,
  };
}
