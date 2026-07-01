import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Eye, GraduationCap } from 'lucide-react';
import type { SubnetResult } from '../../types/subnet';
import { buildSmartExplanation } from '../../utils/subnetVisualLearning';
import { subnetUpdateDelays } from '../../utils/motion';
import { Button } from '../ui/Button';

type ExplanationPanelProps = {
  result: SubnetResult;
  previousCidr?: number;
  teacherMode: boolean;
  showStudentSolution: boolean;
  onShowStudentSolution: () => void;
};

export function ExplanationPanel({
  result,
  previousCidr,
  teacherMode,
  showStudentSolution,
  onShowStudentSolution,
}: ExplanationPanelProps) {
  const canShowDetails = teacherMode || showStudentSolution;
  const explanationItems = buildSmartExplanation(result, previousCidr);

  return (
    <motion.aside
      animate={{ opacity: 1, x: 0 }}
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.06] lg:sticky lg:top-28"
      initial={{ opacity: 0, x: 10 }}
      transition={{ duration: 0.28, delay: subnetUpdateDelays.explanation }}
    >
      <div className="mb-5 flex items-start gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-200">
          {teacherMode ? <GraduationCap size={20} /> : <BookOpen size={20} />}
        </div>
        <div>
          <h3 className="font-semibold">Explicacao</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {teacherMode
              ? `Professor acompanha a mudanca para /${result.cidr}.`
              : `Aluno pratica /${result.cidr} antes de revelar a solucao.`}
          </p>
        </div>
      </div>

      {!teacherMode && !showStudentSolution ? (
        <Button
          className="mb-5 w-full"
          icon={<Eye size={17} />}
          onClick={onShowStudentSolution}
          variant="primary"
        >
          Mostrar solucao
        </Button>
      ) : null}

      <AnimatePresence mode="wait">
        {canShowDetails ? (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
            exit={{ opacity: 0, y: -8 }}
            initial={{ opacity: 0, y: 8 }}
            key="details"
            transition={{
              duration: 0.22,
              delay: subnetUpdateDelays.explanation,
            }}
          >
            {explanationItems.map((item, index) => (
              <ExplanationItem
                key={`${result.cidr}-${index}-${item}`}
                label={`Passo ${index + 1}`}
                value={item}
              />
            ))}
            {result.warnings.map((warning) => (
              <div
                className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-300/20 dark:bg-amber-300/10 dark:text-amber-100"
                key={warning.title}
              >
                <p className="font-semibold">{warning.title}</p>
                <p className="mt-1 leading-6">{warning.message}</p>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg border border-dashed border-slate-300 p-4 text-sm leading-6 text-slate-500 dark:border-white/15 dark:text-slate-400"
            exit={{ opacity: 0, y: -8 }}
            initial={{ opacity: 0, y: 8 }}
            key="hidden"
          >
            As respostas estao ocultas. Use este modo para praticar antes de
            conferir a resolucao.
          </motion.div>
        )}
      </AnimatePresence>
    </motion.aside>
  );
}

function ExplanationItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-slate-50 p-3 dark:bg-white/[0.04]">
      <p className="text-xs font-medium uppercase text-slate-500 dark:text-slate-500">
        {label}
      </p>
      <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
        {value}
      </p>
    </div>
  );
}
