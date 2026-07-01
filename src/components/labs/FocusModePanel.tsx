import { ChevronLeft, ChevronRight, Focus } from 'lucide-react';
import { motion } from 'framer-motion';
import type { FocusStep } from '../../hooks/useFocusFlow';
import { Button } from '../ui/Button';

type FocusModePanelProps = {
  currentStep: FocusStep;
  isFirstStep: boolean;
  isLastStep: boolean;
  stepIndex: number;
  totalSteps: number;
  onNext: () => void;
  onPrevious: () => void;
};

export function FocusModePanel({
  currentStep,
  isFirstStep,
  isLastStep,
  onNext,
  onPrevious,
  stepIndex,
  totalSteps,
}: FocusModePanelProps) {
  const progress = ((stepIndex + 1) / totalSteps) * 100;

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-slate-950/60"
      initial={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.28 }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-200">
            <Focus size={19} />
          </div>
          <div>
            <p className="text-xs font-medium uppercase text-slate-500 dark:text-slate-500">
              Focus Mode · etapa {stepIndex + 1} de {totalSteps}
            </p>
            <h3 className="mt-1 text-lg font-semibold">{currentStep.title}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {currentStep.description}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            aria-label="Voltar etapa"
            disabled={isFirstStep}
            icon={<ChevronLeft size={16} />}
            onClick={onPrevious}
          >
            Voltar
          </Button>
          <Button
            aria-label="Avancar etapa"
            disabled={isLastStep}
            icon={<ChevronRight size={16} />}
            onClick={onNext}
            variant="primary"
          >
            Avancar
          </Button>
        </div>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        <motion.div
          animate={{ width: `${progress}%` }}
          className="h-full rounded-full bg-gradient-to-r from-blue-500 via-amber-400 to-emerald-500"
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}
