import { AnimatePresence, motion } from 'framer-motion';
import {
  BrainCircuit,
  Focus,
  GitCompareArrows,
  GraduationCap,
  Lightbulb,
  PlayCircle,
  UserRound,
} from 'lucide-react';
import { lazy, Suspense, useMemo, useState } from 'react';
import {
  calculateSubnet,
  validateCidr,
  validateIpv4,
} from '../../services/ipv4Subnetting';
import { useFocusFlow } from '../../hooks/useFocusFlow';
import { usePrevious } from '../../hooks/usePrevious';
import { Button } from '../ui/Button';
import { Field } from '../ui/Field';
import { Badge } from '../ui/Badge';
import { useLearningSession } from '../../hooks/useLearningSession';
import { AddressSpaceVisualization } from './AddressSpaceVisualization';
import { BinaryAddressView } from './BinaryAddressView';
import { ExplanationPanel } from './ExplanationPanel';
import { FocusModePanel } from './FocusModePanel';
import { MetricTile } from './MetricTile';
import { NetworkLegend } from './NetworkLegend';
import { QuickExperiments } from './QuickExperiments';
import { SubnetComparisonPanel } from './SubnetComparisonPanel';
import { SubnetTimeline } from './SubnetTimeline';
import { SubnetTreePanel } from './SubnetTreePanel';

const LearningModePanel = lazy(() =>
  import('./LearningModePanel').then((module) => ({
    default: module.LearningModePanel,
  })),
);

const ChallengeEnginePanel = lazy(() =>
  import('./ChallengeEnginePanel').then((module) => ({
    default: module.ChallengeEnginePanel,
  })),
);

export function Ipv4SubnetVisualizer() {
  const [ip, setIp] = useState('192.168.10.34');
  const [cidr, setCidr] = useState(26);
  const [teacherMode, setTeacherMode] = useState(true);
  const [showStudentSolution, setShowStudentSolution] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [challengeMode, setChallengeMode] = useState(false);
  const previousCidr = usePrevious(cidr);
  const focusFlow = useFocusFlow();
  const learningSession = useLearningSession();

  const ipValidation = validateIpv4(ip);
  const cidrError = validateCidr(cidr);

  const result = useMemo(() => {
    if (!ipValidation.ok || cidrError) {
      return null;
    }

    return calculateSubnet(ip, cidr);
  }, [cidr, cidrError, ip, ipValidation]);

  const hidden = !teacherMode && !showStudentSolution;

  function handleModeChange(nextTeacherMode: boolean) {
    setTeacherMode(nextTeacherMode);
    setShowStudentSolution(false);
  }

  function handleLearningModeToggle() {
    if (learningSession.active) {
      learningSession.stopLearningMode();
      return;
    }

    learningSession.startLearningMode();
  }

  function handleCidrChange(nextCidr: number) {
    setCidr(nextCidr);
    setShowStudentSolution(false);
  }

  function shouldShowFocusStep(step: typeof focusFlow.currentStep.id) {
    return !focusFlow.active || focusFlow.currentStep.id === step;
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white/85 p-4 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70 sm:p-6">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge tone="green">Laboratorio ativo</Badge>
            <Badge tone="blue">IPv4</Badge>
          </div>
          <h2 className="text-2xl font-semibold tracking-normal">
            IPv4 Subnet Visualizer
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
            Calcule redes, visualize bits e acompanhe como o prefixo CIDR altera
            a fronteira entre rede e hosts.
          </p>
          <div className="mt-4">
            <NetworkLegend />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-white/10 dark:bg-white/[0.04]">
          <Button
            aria-pressed={teacherMode}
            className="min-h-9 px-3"
            icon={<GraduationCap size={16} />}
            onClick={() => handleModeChange(true)}
            variant={teacherMode ? 'primary' : 'ghost'}
          >
            Modo Professor
          </Button>
          <Button
            aria-pressed={!teacherMode}
            className="min-h-9 px-3"
            icon={<UserRound size={16} />}
            onClick={() => handleModeChange(false)}
            variant={!teacherMode ? 'primary' : 'ghost'}
          >
            Modo Aluno
          </Button>
          <Button
            aria-pressed={learningSession.active}
            className="min-h-9 px-3"
            icon={<Lightbulb size={16} />}
            onClick={handleLearningModeToggle}
            variant={learningSession.active ? 'primary' : 'ghost'}
          >
            Learning Mode
          </Button>
          <Button
            aria-pressed={challengeMode}
            className="min-h-9 px-3"
            icon={<BrainCircuit size={16} />}
            onClick={() => setChallengeMode((current) => !current)}
            variant={challengeMode ? 'primary' : 'ghost'}
          >
            Challenges
          </Button>
          <Button
            aria-pressed={focusFlow.active}
            className="min-h-9 px-3"
            icon={<Focus size={16} />}
            onClick={focusFlow.toggle}
            variant={focusFlow.active ? 'primary' : 'ghost'}
          >
            Focus Mode
          </Button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-5">
          {focusFlow.active ? (
            <FocusModePanel
              currentStep={focusFlow.currentStep}
              isFirstStep={focusFlow.isFirstStep}
              isLastStep={focusFlow.isLastStep}
              onNext={focusFlow.next}
              onPrevious={focusFlow.previous}
              stepIndex={focusFlow.stepIndex}
              totalSteps={focusFlow.focusSteps.length}
            />
          ) : null}

          {(shouldShowFocusStep('ip') || shouldShowFocusStep('cidr')) && (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              aria-label="Entradas do simulador"
              className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.04] md:grid-cols-[1fr_12rem]"
              initial={{ opacity: 0, y: 10 }}
              layout
              role="group"
              transition={{ duration: 0.28 }}
            >
              {shouldShowFocusStep('ip') ? (
                <Field
                  error={!ipValidation.ok ? ipValidation.errors[0] : undefined}
                  hint="Exemplo: 192.168.10.34"
                  label="Campo IP"
                  onChange={(event) => setIp(event.target.value)}
                  placeholder="192.168.10.34"
                  value={ip}
                />
              ) : null}
              {shouldShowFocusStep('cidr') ? (
                <>
                  <Field
                    error={cidrError ?? undefined}
                    label="Campo CIDR"
                    max={32}
                    min={0}
                    onChange={(event) =>
                      handleCidrChange(Number(event.target.value))
                    }
                    type="number"
                    value={cidr}
                  />
                  <div className={focusFlow.active ? '' : 'md:col-span-2'}>
                    <div className="mb-3 flex items-center justify-between gap-4">
                      <label
                        className="text-sm font-medium text-slate-700 dark:text-slate-200"
                        htmlFor="cidr-slider"
                      >
                        Slider CIDR
                      </label>
                      <motion.span
                        animate={{ scale: [1, 1.08, 1] }}
                        className="rounded-lg bg-slate-950 px-2.5 py-1 font-mono text-sm font-semibold text-white dark:bg-white dark:text-slate-950"
                        key={cidr}
                        transition={{ duration: 0.28 }}
                      >
                        /{cidr}
                      </motion.span>
                    </div>
                    <input
                      aria-label="Selecionar prefixo CIDR"
                      className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-blue-600 dark:bg-white/10"
                      id="cidr-slider"
                      max={32}
                      min={0}
                      onChange={(event) =>
                        handleCidrChange(Number(event.target.value))
                      }
                      type="range"
                      value={cidr}
                    />
                  </div>
                </>
              ) : null}
            </motion.div>
          )}

          {!focusFlow.active ? (
            <QuickExperiments
              currentCidr={cidr}
              onSelectCidr={handleCidrChange}
            />
          ) : null}

          <AnimatePresence mode="wait">
            {result ? (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="space-y-5"
                exit={{ opacity: 0, y: -10 }}
                initial={{ opacity: 0, y: 10 }}
                key={result.ip}
                transition={{ duration: 0.25 }}
              >
                <AnimatePresence>
                  {learningSession.active && !focusFlow.active ? (
                    <Suspense fallback={<PanelLoadingState />}>
                      <LearningModePanel
                        currentCidr={cidr}
                        onSelectCidr={handleCidrChange}
                        result={result}
                        session={learningSession}
                        tutorExtension={{ enabled: false }}
                      />
                    </Suspense>
                  ) : null}
                </AnimatePresence>

                <AnimatePresence>
                  {challengeMode && !focusFlow.active ? (
                    <Suspense fallback={<PanelLoadingState />}>
                      <ChallengeEnginePanel />
                    </Suspense>
                  ) : null}
                </AnimatePresence>

                {shouldShowFocusStep('visualization') ? (
                  <>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <PlayCircle
                            className="text-blue-600 dark:text-blue-300"
                            size={19}
                          />
                          <h3 className="font-semibold">Emprestimo de bits</h3>
                        </div>
                        <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 ring-1 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-200 dark:ring-amber-300/20">
                          Bits emprestados em laranja
                        </span>
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                        <motion.div
                          animate={{ width: `${(result.cidr / 32) * 100}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 via-amber-400 to-emerald-500"
                          transition={{ duration: 0.5, ease: 'easeOut' }}
                        />
                      </div>
                      <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>Prefixo classful /{result.classfulPrefix}</span>
                        <span>{result.borrowedBits} bit(s) emprestado(s)</span>
                        <span>{result.hostBits} bit(s) de host</span>
                      </div>
                    </div>

                    <AddressSpaceVisualization
                      hideAnswers={hidden}
                      result={result}
                    />

                    <div className="grid gap-5 xl:grid-cols-2">
                      <SubnetTreePanel result={result} />
                      <SubnetTimeline
                        previousCidr={previousCidr}
                        result={result}
                      />
                    </div>
                  </>
                ) : null}

                {shouldShowFocusStep('results') ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-lg font-semibold">
                        Resultados calculados
                      </h3>
                      <Button
                        className="min-h-9 px-3"
                        icon={<GitCompareArrows size={16} />}
                        onClick={() => setShowComparison((current) => !current)}
                        type="button"
                        variant={showComparison ? 'primary' : 'secondary'}
                      >
                        Comparar
                      </Button>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      <MetricTile
                        label="Network ID"
                        muted={hidden}
                        value={
                          hidden ? 'Oculto no modo aluno' : result.networkId
                        }
                      />
                      <MetricTile
                        label="Broadcast"
                        muted={hidden}
                        value={
                          hidden ? 'Oculto no modo aluno' : result.broadcast
                        }
                      />
                      <MetricTile
                        label="Primeiro Host"
                        muted={hidden}
                        value={
                          hidden ? 'Oculto no modo aluno' : result.firstHost
                        }
                      />
                      <MetricTile
                        label="Ultimo Host"
                        muted={hidden}
                        value={
                          hidden ? 'Oculto no modo aluno' : result.lastHost
                        }
                      />
                      <MetricTile
                        label="Hosts utilizaveis"
                        muted={hidden}
                        value={
                          hidden
                            ? 'Clique em Mostrar solucao'
                            : result.usableHosts
                        }
                      />
                      <MetricTile
                        label="Mascara Decimal"
                        muted={hidden}
                        value={
                          hidden
                            ? 'Clique em Mostrar solucao'
                            : result.decimalMask
                        }
                      />
                      <MetricTile
                        label="Mascara Binaria"
                        muted={hidden}
                        value={
                          hidden
                            ? 'Clique em Mostrar solucao'
                            : result.binaryMask
                        }
                      />
                      <MetricTile
                        label="Wildcard"
                        muted={hidden}
                        value={
                          hidden ? 'Clique em Mostrar solucao' : result.wildcard
                        }
                      />
                      <MetricTile
                        label="Block Size"
                        muted={hidden}
                        value={
                          hidden
                            ? 'Clique em Mostrar solucao'
                            : result.blockSize
                        }
                      />
                      <MetricTile
                        label="Numero de Sub-redes"
                        muted={hidden}
                        value={
                          hidden
                            ? 'Clique em Mostrar solucao'
                            : result.subnetCount
                        }
                      />
                      <MetricTile
                        label="Total de enderecos"
                        value={result.totalAddresses}
                      />
                      <MetricTile
                        label="Bits de host"
                        value={result.hostBits}
                      />
                    </div>

                    <AnimatePresence>
                      {showComparison ? (
                        <SubnetComparisonPanel
                          hideAnswers={hidden}
                          result={result}
                        />
                      ) : null}
                    </AnimatePresence>
                  </>
                ) : null}

                {shouldShowFocusStep('bits') ? (
                  <BinaryAddressView
                    cidr={result.cidr}
                    octets={result.binaryAddress}
                    previousCidr={previousCidr}
                  />
                ) : null}
              </motion.div>
            ) : (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-white/15 dark:text-slate-400"
                exit={{ opacity: 0, y: -10 }}
                initial={{ opacity: 0, y: 10 }}
                key="empty"
              >
                Informe um IP e um CIDR validos para iniciar o calculo
                automatico.
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {result && shouldShowFocusStep('explanation') ? (
          <ExplanationPanel
            onShowStudentSolution={() => setShowStudentSolution(true)}
            previousCidr={previousCidr}
            result={result}
            showStudentSolution={showStudentSolution}
            teacherMode={teacherMode}
          />
        ) : null}
      </div>
    </section>
  );
}

function PanelLoadingState() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-500 shadow-sm dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-400">
      Carregando modulo...
    </div>
  );
}
