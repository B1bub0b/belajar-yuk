import { useCallback, useEffect, useRef, useState } from 'react';
import { getExamSourceIslands } from '../services/gameContentService';
import { playVictorySound } from '../services/soundService';
import { useGameStore } from '../store/useGameStore';
import type { ExamLevel, ExamQuestion, ExamResult } from '../types/exam';
import { calculateExamResult, generateExamQuestions } from '../utils/examUtils';

export function useExamController(level: ExamLevel) {
  const activeSubjectId = useGameStore((s) => s.activeSubjectId);
  const soundEnabled = useGameStore((s) => s.soundEnabled);
  const examBestScores = useGameStore((s) => s.examBestScores);
  const recordExamResult = useGameStore((s) => s.recordExamResult);

  const buildQuestions = useCallback(
    () => generateExamQuestions(getExamSourceIslands(activeSubjectId), level.examConfig.weights),
    [activeSubjectId, level.examConfig.weights]
  );

  const [questions, setQuestions] = useState<ExamQuestion[]>(() => buildQuestions());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(level.examConfig.durationSeconds);
  const [isNavigatorOpen, setIsNavigatorOpen] = useState(false);
  const [isSubmitConfirmOpen, setIsSubmitConfirmOpen] = useState(false);
  const [result, setResult] = useState<ExamResult | null>(null);

  const submittedRef = useRef(false);
  const answersRef = useRef(answers);
  const questionsRef = useRef(questions);
  const remainingRef = useRef(remainingSeconds);

  answersRef.current = answers;
  questionsRef.current = questions;
  remainingRef.current = remainingSeconds;

  const submitExam = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setIsNavigatorOpen(false);
    setIsSubmitConfirmOpen(false);

    const elapsedSeconds = Math.max(0, level.examConfig.durationSeconds - remainingRef.current);
    const previousBest = examBestScores[level.id] ?? 0;

    const computed = calculateExamResult({
      levelId: level.id,
      rewardCoins: level.rewardCoins,
      questions: questionsRef.current,
      answers: answersRef.current,
      elapsedSeconds,
      weights: level.examConfig.weights,
      previousBestScore: previousBest,
    });

    recordExamResult(level.id, computed.score, computed.coinsEarned);
    playVictorySound(soundEnabled);
    setResult(computed);
  }, [examBestScores, level.examConfig.durationSeconds, level.examConfig.weights, level.id, level.rewardCoins, recordExamResult, soundEnabled]);

  useEffect(() => {
    if (result || questions.length === 0) return;

    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          remainingRef.current = 0;
          submitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [questions.length, result, submitExam]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isSubmitConfirmOpen) setIsSubmitConfirmOpen(false);
        else if (isNavigatorOpen) setIsNavigatorOpen(false);
        return;
      }
      if (result || isNavigatorOpen || isSubmitConfirmOpen) return;

      if (['1', '2', '3', '4'].includes(event.key)) {
        const optionIdx = Number(event.key) - 1;
        setAnswers((prev) => ({ ...prev, [currentIndex]: optionIdx }));
      } else if (event.key === 'ArrowLeft') {
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      } else if (event.key === 'ArrowRight') {
        setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, isNavigatorOpen, isSubmitConfirmOpen, questions.length, result]);

  const selectOption = (optionIndex: number) => {
    if (result) return;
    setAnswers((prev) => ({ ...prev, [currentIndex]: optionIndex }));
  };

  const toggleFlag = () => {
    if (result) return;
    setFlagged((prev) => ({ ...prev, [currentIndex]: !prev[currentIndex] }));
  };

  const goToQuestion = (index: number) => {
    setCurrentIndex(Math.max(0, Math.min(questions.length - 1, index)));
    setIsNavigatorOpen(false);
  };

  const requestSubmit = () => {
    setIsNavigatorOpen(false);
    setIsSubmitConfirmOpen(true);
  };

  const restartExam = () => {
    submittedRef.current = false;
    const nextQuestions = buildQuestions();
    setQuestions(nextQuestions);
    setCurrentIndex(0);
    setAnswers({});
    setFlagged({});
    setRemainingSeconds(level.examConfig.durationSeconds);
    setIsNavigatorOpen(false);
    setIsSubmitConfirmOpen(false);
    setResult(null);
  };

  const answeredCount = Object.keys(answers).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;
  const unansweredCount = Math.max(0, questions.length - answeredCount);

  return {
    questions,
    currentIndex,
    currentQuestion: questions[currentIndex],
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
    goPrev: () => setCurrentIndex((prev) => Math.max(0, prev - 1)),
    goNext: () => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1)),
    requestSubmit,
    submitExam,
    restartExam,
  };
}
