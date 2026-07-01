import type { LearningMission, MissionAttempt } from './learning';
import type { SubnetResult } from './subnet';

export type AiTutorContext = {
  mission: LearningMission;
  result: SubnetResult;
  latestAttempt?: MissionAttempt;
};

export type AiTutorMessage = {
  id: string;
  role: 'student' | 'tutor' | 'system';
  content: string;
  createdAt: string;
};

export type AiTutorPromptRequest = {
  context: AiTutorContext;
  messages: AiTutorMessage[];
};

export type AiTutorAdapter = {
  explainMistake: (request: AiTutorPromptRequest) => Promise<AiTutorMessage>;
  suggestNextStep: (request: AiTutorPromptRequest) => Promise<AiTutorMessage>;
};

export type AiTutorExtensionPoint = {
  enabled: boolean;
  adapter?: AiTutorAdapter;
};
