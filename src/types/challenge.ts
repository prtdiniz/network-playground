export type ChallengeCategory =
  | 'CIDR'
  | 'Mascara'
  | 'Broadcast'
  | 'Primeiro Host'
  | 'Ultimo Host'
  | 'Hosts Utilizaveis'
  | 'Wildcard'
  | 'Sub-redes';

export type ChallengeDifficulty = 'Iniciante' | 'Intermediario' | 'Avancado';

export type Challenge = {
  id: string;
  title: string;
  description: string;
  category: ChallengeCategory;
  difficulty: ChallengeDifficulty;
  question: string;
  correctAnswer: string;
  explanation: string;
  hint: string;
  tags: string[];
};

export type ChallengeAttempt = {
  challengeId: string;
  answer: string;
  correct: boolean;
  elapsedMs: number;
  scoreDelta: number;
  attemptedAt: string;
};

export type ChallengeFeedback = {
  correct: boolean;
  reason: string;
  calculation: string;
  correctAnswer: string;
  hint: string;
};

export type ChallengeBadge = {
  id: string;
  title: string;
  description: string;
  earned: boolean;
};

export type ChallengeStats = {
  correct: number;
  wrong: number;
  successRate: number;
  streak: number;
  bestStreak: number;
  progress: number;
  score: number;
  completedChallengeIds: string[];
};

export type ChallengeState = {
  currentIndex: number;
  answer: string;
  attempts: ChallengeAttempt[];
  score: number;
  streak: number;
  bestStreak: number;
  startedAt: number;
};

export type ChallengeSyncPayload = {
  userId?: string;
  state: ChallengeState;
  stats: ChallengeStats;
  updatedAt: string;
};

export type ChallengeSyncAdapter = {
  push: (payload: ChallengeSyncPayload) => Promise<void>;
  pull: (userId: string) => Promise<ChallengeState | null>;
};
