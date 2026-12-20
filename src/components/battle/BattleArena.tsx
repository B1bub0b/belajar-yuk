import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Coins,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Skull,
  Star,
  Timer,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { getEquippedPlane, getNextLevelId } from '../../services/gameContentService';
import {
  playCorrectSound,
  playCriticalSound,
  playLaserSound,
  playVictorySound,
  playWrongSound,
} from '../../services/soundService';
import { useGameStore } from '../../store/useGameStore';
import type { BattleSummary, Level, Question } from '../../types/game';
import { BattleCanvas, type ArenaPhase } from './BattleCanvas';

const SLOW_MOTION_SECONDS = 30;
const CRITICAL_HIT_REMAINING_THRESHOLD = 18;
const CRITICAL_HIT_BONUS_COINS = 10;
const MAX_BATTLE_QUESTIONS = 8;
const BASE_SHIELD = 5;
const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;
const ARABIC_REGEX = /[\u0600-\u06FF]/;
const LATIN_REGEX = /[A-Za-z]/;

function isPureArabicText(text: string): boolean {
  return ARABIC_REGEX.test(text) && !LATIN_REGEX.test(text);
}

function shuffleQuestionOptions(question: Question): Question {
  const indexed = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctIndex,
  }));
  for (let i = indexed.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }
  const newCorrectIndex = indexed.findIndex((item) => item.isCorrect) as 0 | 1 | 2 | 3;
  return {
    ...question,
    options: [
      indexed[0].text,
      indexed[1].text,
      indexed[2].text,
      indexed[3].text,
    ],
    correctIndex: newCorrectIndex,
  };
}

function pickBattleQuestions(questions: Question[]): Question[] {
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled
    .slice(0, Math.min(MAX_BATTLE_QUESTIONS, shuffled.length))
    .map(shuffleQuestionOptions);
}

interface BattleArenaProps {
  level: Level;
  onExitToMap: () => void;
  onReplayBriefing: () => void;
}

export function BattleArena({ level, onExitToMap, onReplayBriefing }: BattleArenaProps) {
  const equippedPlaneId = useGameStore((s) => s.equippedPlaneId);
  const soundEnabled = useGameStore((s) => s.soundEnabled);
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
  const [slowMoRemaining, setSlowMoRemaining] = useState(SLOW_MOTION_SECONDS);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [criticalCount, setCriticalCount] = useState(0);
  const [lastHitCritical, setLastHitCritical] = useState(false);
  const [lastMistake, setLastMistake] = useState<{
    question: Question;
    reason: 'wrong' | 'timeout';
  } | null>(null);
  const [summary, setSummary] = useState<BattleSummary | null>(null);
  const prevLevelIdRef = useRef(level.id);

  useEffect(() => {
    if (prevLevelIdRef.current === level.id) return;
    prevLevelIdRef.current = level.id;
    const nextQuestions = pickBattleQuestions(level.questions);
    setBattleQuestions(nextQuestions);
    setMonsterHp(nextQuestions.length);
    setShield(maxShield);
    setQuestionIndex(0);
    setSlowMoRemaining(SLOW_MOTION_SECONDS);
    setCorrectCount(0);
    setWrongCount(0);
    setCriticalCount(0);
    setLastHitCritical(false);
    setLastMistake(null);
    setSummary(null);
    setPhase('flying');
  }, [level.id, level.questions, maxShield]);

  const currentQuestion: Question | undefined =
    battleQuestions.length > 0 ? battleQuestions[questionIndex % battleQuestions.length] : undefined;

  const finishBattle = useCallback(
    (
      victory: boolean,
      nextCorrect: number,
      nextWrong: number,
      nextShield: number,
      nextCriticalCount: number
    ) => {
      const starsEarned = !victory ? 0 : nextWrong === 0 ? 3 : nextWrong === 1 ? 2 : 1;
      const baseCoins = victory ? level.rewardCoins : Math.max(15, nextCorrect * 15);
      const criticalBonusCoins = nextCriticalCount * CRITICAL_HIT_BONUS_COINS;
      const coinsEarned = baseCoins + criticalBonusCoins;
      if (victory) {
        const nextLevelId = getNextLevelId(level.id);
        completeLevel(level.id, starsEarned, coinsEarned, nextLevelId);
        playVictorySound(soundEnabled);
      } else {
        completeLevel(level.id, 0, coinsEarned);
      }
      setSummary({
        levelId: level.id,
        victory,
        starsEarned,
        coinsEarned,
        criticalCount: nextCriticalCount,
        criticalBonusCoins,
        correctCount: nextCorrect,
        wrongCount: nextWrong,
        remainingShield: nextShield,
      });
      setPhase(victory ? 'victory' : 'defeat');
    },
    [completeLevel, level.id, level.rewardCoins, soundEnabled]
  );

  const handleProjectileLaunched = useCallback(() => {
    setSlowMoRemaining(SLOW_MOTION_SECONDS);
    setPhase('slowmo');
  }, []);

  const triggerMistake = useCallback(
    (reason: 'wrong' | 'timeout') => {
      if (!currentQuestion) return;
      playWrongSound(soundEnabled);
      const nextShield = Math.max(0, shield - 1);
      const nextWrong = wrongCount + 1;
      setShield(nextShield);
      setWrongCount(nextWrong);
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
        const isCritical = slowMoRemaining >= CRITICAL_HIT_REMAINING_THRESHOLD;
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
      currentQuestion,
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

  const handleRestartBattle = () => {
    const nextQuestions = pickBattleQuestions(level.questions);
    setBattleQuestions(nextQuestions);
    setMonsterHp(nextQuestions.length);
    setShield(maxShield);
    setQuestionIndex(0);
    setSlowMoRemaining(SLOW_MOTION_SECONDS);
    setCorrectCount(0);
    setWrongCount(0);
    setCriticalCount(0);
    setLastHitCritical(false);
    setLastMistake(null);
    setSummary(null);
    setPhase('flying');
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
              {level.title}
            </h1>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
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

            <button
              type="button"
              onClick={handleTogglePause}
              disabled={phase !== 'flying' && phase !== 'slowmo' && phase !== 'paused'}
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

      <main className="flex-1 max-w-3xl w-full mx-auto px-3 sm:px-4 py-2.5 sm:py-4 flex flex-col gap-2.5 sm:gap-3.5">
        <section aria-label="Status Pertempuran" className="grid grid-cols-2 gap-2 sm:gap-3 shrink-0">
          <div className="tactile-card rounded-xl px-2.5 py-2 sm:p-3 space-y-1">
            <div className="flex items-center justify-between text-[11px] sm:text-xs font-extrabold">
              <span className="flex items-center gap-1 text-[#0F766E] truncate">
                <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{plane.name}</span>
              </span>
              <span className="shrink-0">
                {shield}/{maxShield}
              </span>
            </div>
            <div className="flex items-center gap-1" aria-label={`Perisai tersisa ${shield} dari ${maxShield}`}>
              {Array.from({ length: maxShield }).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-2.5 sm:h-3 flex-1 rounded-full border border-[#0B3954] ${
                    idx < shield ? 'bg-[#0F766E]' : 'bg-[#E2E8F0]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="tactile-card rounded-xl px-2.5 py-2 sm:p-3 space-y-1">
            <div className="flex items-center justify-between text-[11px] sm:text-xs font-extrabold">
              <span className="flex items-center gap-1 text-[#B91C1C] truncate">
                <Skull className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{level.monster.name}</span>
              </span>
              <span className="shrink-0">
                {monsterHp}/{maxMonsterHp} HP
              </span>
            </div>
            <div className="flex items-center gap-1" aria-label={`HP monster tersisa ${monsterHp} dari ${maxMonsterHp}`}>
              {Array.from({ length: maxMonsterHp }).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-2.5 sm:h-3 flex-1 rounded-full border border-[#0B3954] ${
                    idx < monsterHp ? 'bg-[#DC2626]' : 'bg-[#E2E8F0]'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        <BattleCanvas
          phase={phase}
          plane={plane}
          monster={level.monster}
          monsterHp={monsterHp}
          shield={shield}
          slowMoRemaining={slowMoRemaining}
          slowMoDuration={SLOW_MOTION_SECONDS}
          isCriticalHit={lastHitCritical}
          onProjectileLaunched={handleProjectileLaunched}
        />

        {phase === 'flying' && (
          <div className="tactile-card rounded-2xl p-3.5 sm:p-4 text-center">
            <p className="font-display font-bold text-sm sm:text-base text-[#0B3954]">
              Siaga! {level.monster.name} sedang membidik proyektil...
            </p>
            <p className="text-xs font-semibold text-[#294E66] mt-1">
              Saat proyektil meluncur, waktu melambat 30 detik. Jawab benar dalam 12 detik untuk Critical Hit (+10 koin)!
            </p>
          </div>
        )}

        {phase === 'counter_laser' &&
          (lastHitCritical ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.16 }}
              className="tactile-card rounded-2xl p-3.5 sm:p-4 bg-[#FEF3C7] border-[#B45309] text-center space-y-1"
            >
              <p className="font-display font-bold text-base sm:text-lg text-[#92400E] flex items-center justify-center gap-2">
                <Coins className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Critical Hit! Bonus +10 Koin Ekstra!</span>
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#0B3954]">
                Jawaban cepat! Laser super mengenai {level.monster.name}!
              </p>
            </motion.div>
          ) : (
            <div className="tactile-card rounded-2xl p-3.5 sm:p-4 bg-[#E6F7F5] border-[#0F766E] text-center">
              <p className="font-display font-bold text-base sm:text-lg text-[#0F766E] flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Jawaban Benar! Laser balasan mengenai {level.monster.name}!</span>
              </p>
            </div>
          ))}

        {phase === 'slowmo' && (
          <motion.section
            key={currentQuestion.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
            aria-label="Soal Pilihan Ganda"
            className="tactile-card rounded-2xl p-3 sm:p-5 space-y-2.5 sm:space-y-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] sm:text-xs font-extrabold px-2 py-0.5 rounded-lg bg-[#E6F7F5] border border-[#0B3954] text-[#0B3954]">
                {currentQuestion.topicTag}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                {slowMoRemaining >= CRITICAL_HIT_REMAINING_THRESHOLD && (
                  <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-lg bg-[#FEF3C7] border border-[#0B3954] text-[#92400E]">
                    Critical +10
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold text-[#B45309]">
                  <Timer className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                  <span>{slowMoRemaining.toFixed(1)} detik</span>
                </span>
              </div>
            </div>

            <div className="w-full h-2 rounded-full bg-[#DCEEFB] border border-[#0B3954] overflow-hidden">
              <div
                className="h-full bg-[#F59E0B] transition-all duration-100"
                style={{ width: `${(slowMoRemaining / SLOW_MOTION_SECONDS) * 100}%` }}
              />
            </div>

            <div className="space-y-2">
              <p className="font-bold text-sm sm:text-base text-[#0B3954] leading-snug">
                {currentQuestion.prompt}
              </p>
              {currentQuestion.arabicText && (
                <p
                  className="font-arabic text-2xl sm:text-4xl text-center py-1.5 sm:py-2.5 px-3 rounded-xl bg-[#EAF6FF] border-2 border-[#0B3954] text-[#0B3954]"
                  dir="rtl"
                  lang="ar"
                >
                  {currentQuestion.arabicText}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
              {currentQuestion.options.map((option, idx) => {
                const isArabicOption = isPureArabicText(option);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAnswer(idx)}
                    className="tactile-btn min-h-[44px] px-3 py-2 rounded-xl bg-[#FFFDF7] hover:bg-[#FEF3C7] text-left flex items-center gap-2.5"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#0B3954] text-[#FFFDF7] font-display font-bold text-xs sm:text-sm flex items-center justify-center shrink-0">
                      {OPTION_LABELS[idx]}
                    </span>
                    <span
                      dir={isArabicOption ? 'rtl' : undefined}
                      lang={isArabicOption ? 'ar' : undefined}
                      className={
                        isArabicOption
                          ? 'font-arabic text-2xl font-bold text-[#0B3954] leading-normal flex-1 text-right pr-1'
                          : 'text-xs sm:text-sm font-bold text-[#0B3954] leading-snug'
                      }
                    >
                      {option}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.section>
        )}

        {phase === 'explanation' && lastMistake && (
          <motion.section
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            role="alertdialog"
            aria-labelledby="explanation-title"
            className="tactile-card rounded-2xl p-3.5 sm:p-5 bg-[#FFFDF7] border-[#B91C1C] flex flex-col gap-3"
          >
            <div className="flex items-start gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FEE2E2] border-2 border-[#B91C1C] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-[#B91C1C]" aria-hidden="true" />
              </div>
              <div className="space-y-0.5 min-w-0">
                <h2 id="explanation-title" className="font-display text-base sm:text-lg font-bold text-[#B91C1C] leading-snug">
                  {lastMistake.reason === 'timeout'
                    ? 'Waktu Habis! Perisai Berkurang 1'
                    : 'Jawaban Belum Tepat! Perisai Berkurang 1'}
                </h2>
                <p className="text-xs sm:text-sm font-bold text-[#0B3954]">
                  Jawaban benar:{' '}
                  <span
                    className={
                      isPureArabicText(lastMistake.question.options[lastMistake.question.correctIndex])
                        ? 'font-arabic text-xl text-[#0F766E]'
                        : 'text-[#0F766E]'
                    }
                  >
                    {OPTION_LABELS[lastMistake.question.correctIndex]}.{' '}
                    {lastMistake.question.options[lastMistake.question.correctIndex]}
                  </span>
                </p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#FEF3C7] border-2 border-[#0B3954] text-xs sm:text-sm text-[#0B3954] leading-relaxed">
              <p className="font-extrabold mb-0.5">Pembahasan Singkat:</p>
              <p>{lastMistake.question.explanation}</p>
            </div>

            <button
              type="button"
              onClick={handleResumeAfterExplanation}
              className="tactile-btn min-h-[48px] w-full rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-[#FFFDF7] font-display font-bold text-base shrink-0"
            >
              {shield <= 0 ? 'Lihat Hasil Pertempuran' : 'Lanjut Bertempur'}
            </button>
          </motion.section>
        )}

        {(phase === 'victory' || phase === 'defeat') && summary && (
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            aria-labelledby="result-title"
            className="tactile-card rounded-2xl p-5 sm:p-6 text-center space-y-4"
          >
            <div className="space-y-1">
              <p className="text-xs font-extrabold uppercase text-[#0F766E]">
                {summary.victory ? 'Misi Berhasil' : 'Perisai Habis'}
              </p>
              <h2 id="result-title" className="font-display text-2xl sm:text-3xl font-bold text-[#0B3954]">
                {summary.victory
                  ? `${level.monster.name} Berhasil Dikalahkan!`
                  : 'Yuk Coba Lagi, Kamu Pasti Bisa!'}
              </h2>
            </div>

            <div className="flex items-center justify-center gap-2" aria-label={`Bintang diperoleh ${summary.starsEarned} dari 3`}>
              {[1, 2, 3].map((num) => (
                <Star
                  key={num}
                  className={`w-10 h-10 ${
                    num <= summary.starsEarned
                      ? 'text-[#B45309] fill-[#F59E0B]'
                      : 'text-[#CBD5E1]'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-3 rounded-xl bg-[#EAF6FF] border-2 border-[#0B3954]">
                <p className="text-xs font-bold text-[#294E66]">Benar</p>
                <p className="font-display text-xl font-bold text-[#0F766E]">{summary.correctCount}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#EAF6FF] border-2 border-[#0B3954]">
                <p className="text-xs font-bold text-[#294E66]">Salah</p>
                <p className="font-display text-xl font-bold text-[#B91C1C]">{summary.wrongCount}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#FEF3C7] border-2 border-[#0B3954]">
                <p className="text-xs font-bold text-[#294E66]">Hadiah Koin</p>
                <p className="font-display text-xl font-bold text-[#B45309] flex items-center justify-center gap-1">
                  <Coins className="w-4 h-4" aria-hidden="true" />
                  <span>+{summary.coinsEarned}</span>
                </p>
                {summary.criticalBonusCoins > 0 && (
                  <p className="text-[11px] font-bold text-[#92400E] mt-0.5">
                    +{summary.criticalBonusCoins} Critical ({summary.criticalCount}x)
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleRestartBattle}
                className="tactile-btn min-h-[46px] flex-1 rounded-xl bg-[#FFFDF7] hover:bg-[#EAF6FF] font-display font-bold text-sm flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Ulangi Battle</span>
              </button>
              <button
                type="button"
                onClick={onReplayBriefing}
                className="tactile-btn min-h-[46px] flex-1 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-[#FFFDF7] font-display font-bold text-sm"
              >
                Baca Briefing Lagi
              </button>
              <button
                type="button"
                onClick={onExitToMap}
                className="tactile-btn min-h-[46px] flex-1 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0B3954] font-display font-bold text-sm"
              >
                Kembali ke Peta
              </button>
            </div>
          </motion.section>
        )}
      </main>
    </div>
  );
}
