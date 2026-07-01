import { memo } from 'react';
import { motion } from 'framer-motion';
import type { SubnetResult } from '../../types/subnet';
import { buildTimeline } from '../../utils/subnetVisualLearning';
import { subnetUpdateDelays } from '../../utils/motion';

type SubnetTimelineProps = {
  result: SubnetResult;
  previousCidr?: number;
};

export const SubnetTimeline = memo(function SubnetTimeline({
  result,
  previousCidr,
}: SubnetTimelineProps) {
  const steps = buildTimeline(result, previousCidr);

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-950/60"
      initial={{ opacity: 0, y: 10 }}
      layout
      transition={{ duration: 0.28, delay: subnetUpdateDelays.timeline }}
    >
      <div className="mb-4">
        <h3 className="font-semibold">Timeline do prefixo</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          A sequencia mostra o impacto de cada mudanca no CIDR.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-4">
        {steps.map((step, index) => (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="relative rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/[0.04]"
            initial={{ opacity: 0, y: 10 }}
            key={`${step.id}-${step.value}`}
            transition={{
              duration: 0.32,
              delay: subnetUpdateDelays.timeline + index * 0.04,
            }}
          >
            <span className="mb-3 grid h-7 w-7 place-items-center rounded-full bg-slate-950 text-xs font-semibold text-white dark:bg-white dark:text-slate-950">
              {index + 1}
            </span>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              {step.title}
            </p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {step.value}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
});
