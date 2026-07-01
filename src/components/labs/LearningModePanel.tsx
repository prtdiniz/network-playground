import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock3,
  GraduationCap,
  ListChecks,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import type { ReactNode } from 'react';
import type { AiTutorExtensionPoint } from '../../types/aiTutor';
import type {
  LearningMission,
  LearningStep,
  MissionAttempt,
} from '../../types/learning';
import type { SubnetResult } from '../../types/subnet';
import { evaluateMissionAnswer, formatDuration } from '../../utils/learning';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

type LearningModePanelProps = {
  result: SubnetResult;
  currentCidr: number;
  tutorExtension: AiTutorExtensionPoint;
  session: {
    attempts: MissionAttempt[];
    history: {
      completedMissions: number;
      correctAttempts: number;
      totalAttempts: number;
      averageTimeMs: number;
      accuracyPercent: number;
    };
    latestAttempt?: MissionAttempt;
    mission: LearningMission;
    missionIndex: number;
    missions: LearningMission[];
    progressPercent: number;
    step: LearningStep;
    confirmAnswer: (result: SubnetResult) => void;
    goToStep: (nextStep: LearningStep) => void;
    nextMission: () => void;
    repeatMission: () => void;
    selectMission: (index: number) => void;
    showExplanation: () => void;
    showFeedback: () => void;
  };
  onSelectCidr: (cidr: number) => void;
};

const stepLabels: Record<LearningStep, string> = {
  scenario: 'Ler cenario',
  'choose-cidr': 'Escolher CIDR',
  confirm: 'Confirmar',
  animation: 'Assistir animacao',
  feedback: 'Receber feedback',
  explanation: 'Ver explicacao',
};

export function LearningModePanel({
  currentCidr,
  onSelectCidr,
  result,
  session,
  tutorExtension,
}: LearningModePanelProps) {
  const feedback = evaluateMissionAnswer(session.mission, result);

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-950/60"
      initial={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.25 }}
    >
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge tone="green">Learning Mode</Badge>
            <Badge tone="blue">
              Missao {session.missionIndex + 1}/{session.missions.length}
            </Badge>
          </div>
          <h3 className="text-lg font-semibold">{session.mission.title}</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
            {session.mission.description}
          </p>
        </div>

        <div className="grid min-w-48 gap-2 rounded-lg bg-slate-50 p-3 text-sm dark:bg-white/[0.04]">
          <HistoryItem
            label="Concluidas"
            value={`${session.history.completedMissions}/${session.missions.length}`}
          />
          <HistoryItem
            label="Acertos"
            value={`${session.history.accuracyPercent}%`}
          />
          <HistoryItem
            label="Tempo medio"
            value={formatDuration(session.history.averageTimeMs)}
          />
        </div>
      </div>

      <div className="mb-5">
        <div className="mb-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Progresso da trilha</span>
          <span>{session.progressPercent}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
          <motion.div
            animate={{ width: `${session.progressPercent}%` }}
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500"
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />
        </div>
      </div>

      <div className="mb-5 grid gap-2 md:grid-cols-6">
        {(Object.keys(stepLabels) as LearningStep[]).map((step, index) => (
          <button
            className={`rounded-lg border px-2.5 py-2 text-left text-xs transition ${
              session.step === step
                ? 'border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-300/30 dark:bg-blue-400/10 dark:text-blue-100'
                : 'border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:bg-white/10'
            }`}
            key={step}
            onClick={() => session.goToStep(step)}
            type="button"
          >
            <span className="mb-1 block font-mono">{index + 1}</span>
            <span className="font-medium">{stepLabels[step]}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_19rem]">
        <AnimatePresence mode="wait">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.04]"
            exit={{ opacity: 0, y: -8 }}
            initial={{ opacity: 0, y: 8 }}
            key={session.step}
            transition={{ duration: 0.2 }}
          >
            <StepContent
              currentCidr={currentCidr}
              feedback={feedback}
              mission={session.mission}
              onSelectCidr={onSelectCidr}
              result={result}
              session={session}
              tutorExtension={tutorExtension}
            />
          </motion.div>
        </AnimatePresence>

        <MissionLibrary
          activeIndex={session.missionIndex}
          missions={session.missions}
          onSelectMission={session.selectMission}
        />
      </div>
    </motion.div>
  );
}

function StepContent({
  currentCidr,
  feedback,
  mission,
  onSelectCidr,
  result,
  session,
  tutorExtension,
}: {
  currentCidr: number;
  feedback: ReturnType<typeof evaluateMissionAnswer>;
  mission: LearningMission;
  onSelectCidr: (cidr: number) => void;
  result: SubnetResult;
  session: LearningModePanelProps['session'];
  tutorExtension: AiTutorExtensionPoint;
}) {
  if (session.step === 'scenario') {
    return (
      <div className="space-y-4">
        <StepHeading
          icon={<Target size={18} />}
          title="1. Ler cenario"
          value={`${mission.requiredHosts} host(s) necessarios`}
        />
        <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
          {mission.description}
        </p>
        <p className="rounded-lg bg-white p-3 text-sm text-slate-700 ring-1 ring-slate-200 dark:bg-slate-950/60 dark:text-slate-300 dark:ring-white/10">
          Objetivo pedagogico: {mission.pedagogicalGoal}
        </p>
        <Button
          onClick={() => session.goToStep('choose-cidr')}
          variant="primary"
        >
          Comecar missao
        </Button>
      </div>
    );
  }

  if (session.step === 'choose-cidr') {
    return (
      <div className="space-y-4">
        <StepHeading
          icon={<ListChecks size={18} />}
          title="2. Escolher CIDR"
          value={`Selecionado /${currentCidr}`}
        />
        <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
          Use o campo CIDR ou o slider principal para escolher o prefixo que
          atende a missao com o menor desperdicio.
        </p>
        <div className="flex flex-wrap gap-2">
          {[32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22].map((cidr) => (
            <Button
              className="min-h-9 px-3"
              key={cidr}
              onClick={() => onSelectCidr(cidr)}
              variant={currentCidr === cidr ? 'primary' : 'secondary'}
            >
              /{cidr}
            </Button>
          ))}
        </div>
        <Button onClick={() => session.goToStep('confirm')} variant="primary">
          Continuar
        </Button>
      </div>
    );
  }

  if (session.step === 'confirm') {
    return (
      <div className="space-y-4">
        <StepHeading
          icon={<CheckCircle2 size={18} />}
          title="3. Confirmar"
          value={`Resposta /${result.cidr}`}
        />
        <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
          Confirme sua resposta para registrar a tentativa e liberar a animacao
          guiada.
        </p>
        <Button onClick={() => session.confirmAnswer(result)} variant="primary">
          Confirmar resposta
        </Button>
      </div>
    );
  }

  if (session.step === 'animation') {
    return (
      <div className="space-y-4">
        <StepHeading
          icon={<Sparkles size={18} />}
          title="4. Assistir a animacao"
          value={`/${result.cidr}`}
        />
        <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
          <motion.div
            animate={{ width: `${(result.cidr / 32) * 100}%` }}
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500"
            transition={{ duration: 0.7, ease: 'easeOut' }}
          />
        </div>
        <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
          Observe a barra de bits e a visualizacao binaria: quanto maior o CIDR,
          mais bits passam para a area de rede.
        </p>
        <Button onClick={session.showFeedback} variant="primary">
          Ver feedback
        </Button>
      </div>
    );
  }

  if (session.step === 'feedback') {
    return (
      <div className="space-y-4">
        <StepHeading
          icon={
            feedback.correct ? (
              <CheckCircle2 size={18} />
            ) : (
              <XCircle size={18} />
            )
          }
          title="5. Feedback inteligente"
          value={feedback.correct ? 'Correta' : 'Incorreta'}
        />
        <div className="grid gap-3 sm:grid-cols-3">
          <FeedbackMetric
            label="Hosts maximos"
            value={feedback.availableHosts}
          />
          <FeedbackMetric label="Necessarios" value={feedback.requiredHosts} />
          <FeedbackMetric label="Margem" value={feedback.growthMargin} />
        </div>
        <p className="rounded-lg bg-white p-3 text-sm leading-6 text-slate-700 ring-1 ring-slate-200 dark:bg-slate-950/60 dark:text-slate-300 dark:ring-white/10">
          {feedback.technicalJustification}
        </p>
        <Button onClick={session.showExplanation} variant="primary">
          Ver explicacao
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <StepHeading
        icon={<GraduationCap size={18} />}
        title="6. Ver explicacao"
        value={`Melhor prefixo /${mission.recommendedCidr}`}
      />
      <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
        Para {mission.requiredHosts} host(s), a escolha esperada e /
        {mission.recommendedCidr}. O prefixo /{result.cidr} entrega{' '}
        {feedback.availableHosts} host(s) utilizaveis e margem de{' '}
        {feedback.growthMargin}.
      </p>
      <div className="rounded-lg border border-dashed border-slate-300 p-3 text-sm text-slate-500 dark:border-white/15 dark:text-slate-400">
        Tutor IA preparado:{' '}
        {tutorExtension.enabled ? 'ativo' : 'ponto de extensao criado'}.
      </div>
      <div className="flex flex-wrap gap-2">
        <Button icon={<RotateCcw size={16} />} onClick={session.repeatMission}>
          Repetir
        </Button>
        <Button onClick={session.nextMission} variant="primary">
          Avancar
        </Button>
      </div>
    </div>
  );
}

function MissionLibrary({
  activeIndex,
  missions,
  onSelectMission,
}: {
  activeIndex: number;
  missions: LearningMission[];
  onSelectMission: (index: number) => void;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-slate-950/60">
      <div className="mb-3 flex items-center gap-2">
        <ListChecks className="text-blue-600 dark:text-blue-300" size={17} />
        <h4 className="text-sm font-semibold">Biblioteca de missoes</h4>
      </div>
      <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
        {missions.map((mission, index) => (
          <button
            className={`w-full rounded-lg border p-3 text-left transition ${
              index === activeIndex
                ? 'border-blue-300 bg-blue-50 dark:border-blue-300/30 dark:bg-blue-400/10'
                : 'border-slate-200 bg-slate-50 hover:bg-slate-100 dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/10'
            }`}
            key={mission.id}
            onClick={() => onSelectMission(index)}
            type="button"
          >
            <span className="block text-sm font-medium text-slate-800 dark:text-slate-100">
              {mission.title}
            </span>
            <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
              {mission.requiredHosts} host(s) · {mission.difficulty}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepHeading({
  icon,
  title,
  value,
}: {
  icon: ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-200">
          {icon}
        </span>
        <h4 className="font-semibold">{title}</h4>
      </div>
      <span className="rounded-lg bg-slate-950 px-2.5 py-1 font-mono text-xs font-semibold text-white dark:bg-white dark:text-slate-950">
        {value}
      </span>
    </div>
  );
}

function FeedbackMetric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-white p-3 ring-1 ring-slate-200 dark:bg-slate-950/60 dark:ring-white/10">
      <p className="text-xs font-medium uppercase text-slate-500 dark:text-slate-500">
        {label}
      </p>
      <p className="mt-1 font-mono text-lg font-semibold text-slate-950 dark:text-white">
        {value}
      </p>
    </div>
  );
}

function HistoryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
        <Clock3 size={13} />
        {label}
      </span>
      <span className="font-mono font-semibold">{value}</span>
    </div>
  );
}
