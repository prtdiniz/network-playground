import { challenges } from '../data/challenges';
import type {
  Challenge,
  ChallengeAttempt,
  ChallengeBadge,
  ChallengeFeedback,
  ChallengeState,
  ChallengeStats,
  ChallengeSyncPayload,
} from '../types/challenge';

export const challengeStorageKey = 'network-playground-challenge-engine';

export const initialChallengeState: ChallengeState = {
  currentIndex: 0,
  answer: '',
  attempts: [],
  score: 0,
  streak: 0,
  bestStreak: 0,
  startedAt: Date.now(),
};

function normalizeAnswer(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function evaluateChallenge(
  challenge: Challenge,
  answer: string,
): ChallengeFeedback {
  const correct =
    normalizeAnswer(answer) === normalizeAnswer(challenge.correctAnswer);

  return {
    correct,
    reason: correct
      ? 'A resposta bate com o resultado esperado para este desafio.'
      : 'A resposta nao corresponde ao valor tecnico esperado.',
    calculation: challenge.explanation,
    correctAnswer: challenge.correctAnswer,
    hint: challenge.hint,
  };
}

export function calculateScoreDelta({
  correct,
  elapsedMs,
  attemptsForChallenge,
  streak,
}: {
  correct: boolean;
  elapsedMs: number;
  attemptsForChallenge: number;
  streak: number;
}): number {
  if (!correct) {
    return 0;
  }

  const speedBonus = elapsedMs <= 10_000 ? 40 : elapsedMs <= 30_000 ? 20 : 5;
  const attemptBonus =
    attemptsForChallenge === 0 ? 30 : attemptsForChallenge === 1 ? 15 : 0;
  const streakBonus = Math.min(streak * 5, 50);

  return 100 + speedBonus + attemptBonus + streakBonus;
}

export function createChallengeAttempt(
  state: ChallengeState,
  challenge: Challenge,
  answer: string,
): ChallengeAttempt {
  const feedback = evaluateChallenge(challenge, answer);
  const attemptsForChallenge = state.attempts.filter(
    (attempt) => attempt.challengeId === challenge.id,
  ).length;
  const elapsedMs = Date.now() - state.startedAt;
  const scoreDelta = calculateScoreDelta({
    correct: feedback.correct,
    elapsedMs,
    attemptsForChallenge,
    streak: state.streak,
  });

  return {
    challengeId: challenge.id,
    answer,
    correct: feedback.correct,
    elapsedMs,
    scoreDelta,
    attemptedAt: new Date().toISOString(),
  };
}

export function deriveChallengeStats(state: ChallengeState): ChallengeStats {
  const correct = state.attempts.filter((attempt) => attempt.correct).length;
  const wrong = state.attempts.length - correct;
  const completedChallengeIds = Array.from(
    new Set(
      state.attempts
        .filter((attempt) => attempt.correct)
        .map((attempt) => attempt.challengeId),
    ),
  );

  return {
    correct,
    wrong,
    successRate:
      state.attempts.length > 0
        ? Math.round((correct / state.attempts.length) * 100)
        : 0,
    streak: state.streak,
    bestStreak: state.bestStreak,
    progress: Math.round(
      (completedChallengeIds.length / challenges.length) * 100,
    ),
    score: state.score,
    completedChallengeIds,
  };
}

export function deriveBadges(stats: ChallengeStats): ChallengeBadge[] {
  return [
    {
      id: 'first-correct',
      title: 'Primeiro acerto',
      description: 'Acerte seu primeiro desafio.',
      earned: stats.correct >= 1,
    },
    {
      id: 'streak-5',
      title: 'Sequencia 5',
      description: 'Acerte 5 desafios seguidos.',
      earned: stats.bestStreak >= 5,
    },
    {
      id: 'streak-10',
      title: 'Sequencia 10',
      description: 'Acerte 10 desafios seguidos.',
      earned: stats.bestStreak >= 10,
    },
    {
      id: 'score-1000',
      title: 'Mil pontos',
      description: 'Acumule 1000 pontos.',
      earned: stats.score >= 1000,
    },
    {
      id: 'half-bank',
      title: 'Meio caminho',
      description: 'Conclua metade do banco de desafios.',
      earned: stats.progress >= 50,
    },
    {
      id: 'challenge-master',
      title: 'Challenge Master',
      description: 'Conclua todos os desafios.',
      earned: stats.progress >= 100,
    },
  ];
}

export function loadChallengeState(): ChallengeState {
  if (typeof window === 'undefined') {
    return initialChallengeState;
  }

  try {
    const raw = window.localStorage.getItem(challengeStorageKey);

    if (!raw) {
      return initialChallengeState;
    }

    return { ...initialChallengeState, ...JSON.parse(raw) } as ChallengeState;
  } catch {
    return initialChallengeState;
  }
}

export function saveChallengeState(state: ChallengeState) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(challengeStorageKey, JSON.stringify(state));
}

export function createSyncPayload(state: ChallengeState): ChallengeSyncPayload {
  return {
    state,
    stats: deriveChallengeStats(state),
    updatedAt: new Date().toISOString(),
  };
}
