import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import { useChallengeEngine } from '../../hooks/useChallengeEngine';
import type { ChallengeBadge } from '../../types/challenge';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export function ChallengeEnginePanel() {
  const engine = useChallengeEngine();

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
            <Badge tone="green">Challenge Engine</Badge>
            <Badge tone="blue">
              {engine.currentIndex + 1}/{engine.challengeCount}
            </Badge>
            <Badge tone="neutral">{engine.currentChallenge.category}</Badge>
          </div>
          <h3 className="text-lg font-semibold">
            {engine.currentChallenge.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
            {engine.currentChallenge.description}
          </p>
        </div>

        <div className="grid min-w-48 gap-2 rounded-lg bg-slate-50 p-3 text-sm dark:bg-white/[0.04]">
          <StatLine label="Score" value={engine.stats.score} />
          <StatLine label="Sequencia" value={engine.stats.streak} />
          <StatLine label="Progresso" value={`${engine.stats.progress}%`} />
        </div>
      </div>

      <div className="mb-5 grid gap-3 sm:grid-cols-5">
        <DashboardTile label="Acertos" value={engine.stats.correct} />
        <DashboardTile label="Erros" value={engine.stats.wrong} />
        <DashboardTile label="Taxa" value={`${engine.stats.successRate}%`} />
        <DashboardTile
          label="Melhor sequencia"
          value={engine.stats.bestStreak}
        />
        <DashboardTile label="Banco" value={`${engine.challengeCount}`} />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_19rem]">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-200">
                <Target size={18} />
              </span>
              <div>
                <h4 className="font-semibold">Pergunta</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {engine.currentChallenge.tags.join(' · ')}
                </p>
              </div>
            </div>
            <Badge
              tone={
                engine.currentChallenge.difficulty === 'Avancado'
                  ? 'amber'
                  : engine.currentChallenge.difficulty === 'Intermediario'
                    ? 'blue'
                    : 'green'
              }
            >
              {engine.currentChallenge.difficulty}
            </Badge>
          </div>

          <p className="mb-4 text-base font-medium leading-7 text-slate-800 dark:text-slate-100">
            {engine.currentChallenge.question}
          </p>

          <label className="grid gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
            Resposta
            <input
              className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 dark:border-white/10 dark:bg-white/10 dark:text-white dark:placeholder:text-slate-500"
              onChange={(event) => engine.setAnswer(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  engine.verifyAnswer();
                }
              }}
              placeholder="Digite sua resposta"
              value={engine.answer}
            />
          </label>

          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              disabled={!engine.answer.trim()}
              icon={<CheckCircle2 size={16} />}
              onClick={engine.verifyAnswer}
              variant="primary"
            >
              Verificar
            </Button>
            <Button
              icon={<ChevronRight size={16} />}
              onClick={engine.nextChallenge}
            >
              Proxima missao
            </Button>
            <Button icon={<RotateCcw size={16} />} onClick={engine.resetEngine}>
              Reiniciar
            </Button>
          </div>

          <AnimatePresence mode="wait">
            {engine.feedback ? (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className={`mt-5 rounded-lg border p-4 ${
                  engine.feedback.correct
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-300/20 dark:bg-emerald-400/10 dark:text-emerald-100'
                    : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-300/20 dark:bg-rose-400/10 dark:text-rose-100'
                }`}
                exit={{ opacity: 0, y: -8 }}
                initial={{ opacity: 0, y: 8 }}
                key={`${engine.currentChallenge.id}-${engine.feedback.correct}`}
              >
                <div className="mb-3 flex items-center gap-2 font-semibold">
                  {engine.feedback.correct ? (
                    <CheckCircle2 size={18} />
                  ) : (
                    <XCircle size={18} />
                  )}
                  {engine.feedback.correct ? 'Correto' : 'Incorreto'}
                </div>
                <div className="grid gap-3 text-sm leading-6">
                  <p>
                    <strong>Motivo:</strong> {engine.feedback.reason}
                  </p>
                  <p>
                    <strong>Calculo:</strong> {engine.feedback.calculation}
                  </p>
                  <p>
                    <strong>Resposta correta:</strong>{' '}
                    {engine.feedback.correctAnswer}
                  </p>
                  <p>
                    <strong>Dica:</strong> {engine.feedback.hint}
                  </p>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-slate-950/60">
            <div className="mb-3 flex items-center gap-2">
              <BarChart3
                className="text-blue-600 dark:text-blue-300"
                size={17}
              />
              <h4 className="text-sm font-semibold">Dashboard</h4>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
              <motion.div
                animate={{ width: `${engine.stats.progress}%` }}
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500"
                transition={{ duration: 0.45 }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {engine.stats.completedChallengeIds.length} desafios concluidos.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-slate-950/60">
            <div className="mb-3 flex items-center gap-2">
              <Award className="text-blue-600 dark:text-blue-300" size={17} />
              <h4 className="text-sm font-semibold">Conquistas</h4>
            </div>
            <div className="grid gap-2">
              {engine.badges.map((badge) => (
                <BadgeRow key={badge.id} badge={badge} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function DashboardTile({
  label,
  value,
}: {
  label: string;
  value: number | string;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/[0.04]">
      <p className="text-xs font-medium uppercase text-slate-500 dark:text-slate-500">
        {label}
      </p>
      <p className="mt-2 font-mono text-lg font-semibold text-slate-950 dark:text-white">
        {value}
      </p>
    </div>
  );
}

function StatLine({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-slate-500 dark:text-slate-400">{label}</span>
      <span className="font-mono font-semibold">{value}</span>
    </div>
  );
}

function BadgeRow({ badge }: { badge: ChallengeBadge }) {
  return (
    <div
      className={`rounded-lg border p-3 ${
        badge.earned
          ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-300/20 dark:bg-emerald-400/10'
          : 'border-slate-200 bg-slate-50 opacity-70 dark:border-white/10 dark:bg-white/[0.04]'
      }`}
    >
      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
        {badge.title}
      </p>
      <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
        {badge.description}
      </p>
    </div>
  );
}
