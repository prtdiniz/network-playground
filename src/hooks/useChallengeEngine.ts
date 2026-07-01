import { useEffect, useMemo, useState } from 'react';
import { challenges } from '../data/challenges';
import type {
  ChallengeFeedback,
  ChallengeSyncAdapter,
} from '../types/challenge';
import {
  createChallengeAttempt,
  createSyncPayload,
  deriveBadges,
  deriveChallengeStats,
  evaluateChallenge,
  loadChallengeState,
  saveChallengeState,
} from '../utils/challengeEngine';

export function useChallengeEngine(syncAdapter?: ChallengeSyncAdapter) {
  const [state, setState] = useState(loadChallengeState);
  const [feedback, setFeedback] = useState<ChallengeFeedback | null>(null);
  const currentChallenge = challenges[state.currentIndex] ?? challenges[0];

  const stats = useMemo(() => deriveChallengeStats(state), [state]);
  const badges = useMemo(() => deriveBadges(stats), [stats]);

  useEffect(() => {
    saveChallengeState(state);

    if (syncAdapter) {
      void syncAdapter.push(createSyncPayload(state));
    }
  }, [state, syncAdapter]);

  function setAnswer(answer: string) {
    setState((current) => ({ ...current, answer }));
  }

  function verifyAnswer() {
    const attempt = createChallengeAttempt(
      state,
      currentChallenge,
      state.answer,
    );
    const nextStreak = attempt.correct ? state.streak + 1 : 0;
    const nextState = {
      ...state,
      attempts: [...state.attempts, attempt],
      score: state.score + attempt.scoreDelta,
      streak: nextStreak,
      bestStreak: Math.max(state.bestStreak, nextStreak),
    };

    setFeedback(evaluateChallenge(currentChallenge, state.answer));
    setState(nextState);
  }

  function nextChallenge() {
    setFeedback(null);
    setState((current) => ({
      ...current,
      answer: '',
      currentIndex: (current.currentIndex + 1) % challenges.length,
      startedAt: Date.now(),
    }));
  }

  function resetEngine() {
    setFeedback(null);
    setState({
      currentIndex: 0,
      answer: '',
      attempts: [],
      score: 0,
      streak: 0,
      bestStreak: 0,
      startedAt: Date.now(),
    });
  }

  return {
    answer: state.answer,
    badges,
    challengeCount: challenges.length,
    challenges,
    currentChallenge,
    currentIndex: state.currentIndex,
    feedback,
    stats,
    nextChallenge,
    resetEngine,
    setAnswer,
    verifyAnswer,
  };
}
