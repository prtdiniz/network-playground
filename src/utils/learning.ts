import type {
  LearningMission,
  MissionAttempt,
  MissionFeedback,
} from '../types/learning';
import type { SubnetResult } from '../types/subnet';

export function parseLocalizedNumber(value: string): number {
  return Number(value.replace(/\D/g, '')) || 0;
}

export function evaluateMissionAnswer(
  mission: LearningMission,
  result: SubnetResult,
): MissionFeedback {
  const availableHosts = parseLocalizedNumber(result.usableHosts);
  const growthMargin = availableHosts - mission.requiredHosts;
  const supportsDemand = growthMargin >= 0;
  const correct = result.cidr === mission.recommendedCidr;

  let technicalJustification = '';

  if (correct) {
    technicalJustification = `/${result.cidr} entrega ${availableHosts} host(s) utilizaveis, atende os ${mission.requiredHosts} host(s) necessarios e mantem margem de ${growthMargin} endereco(s).`;
  } else if (!supportsDemand) {
    technicalJustification = `/${result.cidr} entrega apenas ${availableHosts} host(s), abaixo dos ${mission.requiredHosts} necessarios. Use um prefixo menor para aumentar a area de hosts.`;
  } else {
    technicalJustification = `/${result.cidr} atende a demanda, mas nao e o prefixo mais eficiente para esta missao. O objetivo pedagogico espera /${mission.recommendedCidr}.`;
  }

  return {
    correct,
    availableHosts,
    requiredHosts: mission.requiredHosts,
    growthMargin,
    technicalJustification,
  };
}

export function createMissionAttempt(
  mission: LearningMission,
  result: SubnetResult,
  durationMs: number,
): MissionAttempt {
  const feedback = evaluateMissionAnswer(mission, result);

  return {
    missionId: mission.id,
    selectedCidr: result.cidr,
    correct: feedback.correct,
    requiredHosts: feedback.requiredHosts,
    availableHosts: feedback.availableHosts,
    growthMargin: feedback.growthMargin,
    durationMs,
    completedAt: new Date().toISOString(),
  };
}

export function formatDuration(ms: number): string {
  if (ms <= 0) {
    return '0s';
  }

  const seconds = Math.round(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  if (minutes === 0) {
    return `${remainingSeconds}s`;
  }

  return `${minutes}m ${remainingSeconds}s`;
}
