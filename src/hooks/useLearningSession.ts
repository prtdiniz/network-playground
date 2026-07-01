import { useMemo, useState } from 'react';
import { learningMissions } from '../data/learningMissions';
import type { LearningStep, MissionAttempt } from '../types/learning';
import type { SubnetResult } from '../types/subnet';
import { createMissionAttempt } from '../utils/learning';

export function useLearningSession() {
  const [active, setActive] = useState(false);
  const [missionIndex, setMissionIndex] = useState(0);
  const [step, setStep] = useState<LearningStep>('scenario');
  const [attempts, setAttempts] = useState<MissionAttempt[]>([]);
  const [startedAt, setStartedAt] = useState(() => Date.now());

  const mission = learningMissions[missionIndex];
  const latestAttempt =
    attempts.length > 0 ? attempts[attempts.length - 1] : undefined;

  const history = useMemo(() => {
    const completedMissionIds = new Set(
      attempts.map((attempt) => attempt.missionId),
    );
    const correctAttempts = attempts.filter(
      (attempt) => attempt.correct,
    ).length;
    const totalDuration = attempts.reduce(
      (sum, attempt) => sum + attempt.durationMs,
      0,
    );

    return {
      completedMissions: completedMissionIds.size,
      correctAttempts,
      totalAttempts: attempts.length,
      averageTimeMs:
        attempts.length > 0 ? Math.round(totalDuration / attempts.length) : 0,
      accuracyPercent:
        attempts.length > 0
          ? Math.round((correctAttempts / attempts.length) * 100)
          : 0,
    };
  }, [attempts]);

  function startLearningMode() {
    setActive(true);
    setStep('scenario');
    setStartedAt(Date.now());
  }

  function stopLearningMode() {
    setActive(false);
    setStep('scenario');
  }

  function goToStep(nextStep: LearningStep) {
    setStep(nextStep);
  }

  function confirmAnswer(result: SubnetResult) {
    const attempt = createMissionAttempt(
      mission,
      result,
      Date.now() - startedAt,
    );
    setAttempts((current) => [...current, attempt]);
    setStep('animation');
  }

  function showFeedback() {
    setStep('feedback');
  }

  function showExplanation() {
    setStep('explanation');
  }

  function repeatMission() {
    setStep('scenario');
    setStartedAt(Date.now());
  }

  function nextMission() {
    setMissionIndex((current) => (current + 1) % learningMissions.length);
    setStep('scenario');
    setStartedAt(Date.now());
  }

  function selectMission(index: number) {
    setMissionIndex(index);
    setStep('scenario');
    setStartedAt(Date.now());
  }

  return {
    active,
    attempts,
    history,
    latestAttempt,
    mission,
    missionIndex,
    missions: learningMissions,
    progressPercent: Math.round(
      ((missionIndex + 1) / learningMissions.length) * 100,
    ),
    step,
    confirmAnswer,
    goToStep,
    nextMission,
    repeatMission,
    selectMission,
    showExplanation,
    showFeedback,
    startLearningMode,
    stopLearningMode,
  };
}
