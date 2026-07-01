export type MissionDifficulty = 'Iniciante' | 'Intermediario' | 'Avancado';

export type LearningStep =
  | 'scenario'
  | 'choose-cidr'
  | 'confirm'
  | 'animation'
  | 'feedback'
  | 'explanation';

export type LearningMission = {
  id: string;
  title: string;
  description: string;
  requiredHosts: number;
  difficulty: MissionDifficulty;
  pedagogicalGoal: string;
  recommendedCidr: number;
};

export type MissionAttempt = {
  missionId: string;
  selectedCidr: number;
  correct: boolean;
  requiredHosts: number;
  availableHosts: number;
  growthMargin: number;
  durationMs: number;
  completedAt: string;
};

export type MissionFeedback = {
  correct: boolean;
  availableHosts: number;
  requiredHosts: number;
  growthMargin: number;
  technicalJustification: string;
};

export type LearningHistory = {
  completedMissions: number;
  correctAttempts: number;
  totalAttempts: number;
  averageTimeMs: number;
  accuracyPercent: number;
};
