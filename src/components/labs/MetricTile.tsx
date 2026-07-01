import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { memo } from 'react';
import { subnetUpdateDelays } from '../../utils/motion';

type MetricTileProps = {
  label: string;
  value: ReactNode;
  muted?: boolean;
};

export const MetricTile = memo(function MetricTile({
  label,
  value,
  muted = false,
}: MetricTileProps) {
  const valueKey =
    typeof value === 'string' || typeof value === 'number'
      ? String(value)
      : label;

  return (
    <motion.div
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="min-h-24 rounded-lg border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-blue-200 hover:bg-white hover:shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-blue-300/20 dark:hover:bg-white/[0.07]"
      initial={{ opacity: 0, y: 8, scale: 0.99 }}
      layout
      transition={{ duration: 0.24, delay: subnetUpdateDelays.cards }}
      whileHover={{ y: -2 }}
    >
      <p className="text-xs font-medium uppercase text-slate-500 dark:text-slate-500">
        {label}
      </p>
      <div
        className={
          muted
            ? 'mt-3 text-sm font-medium text-slate-400 dark:text-slate-500'
            : 'mt-3 break-words font-mono text-base font-semibold text-slate-950 dark:text-white'
        }
      >
        <AnimatePresence mode="wait">
          <motion.span
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            initial={{ opacity: 0, y: 6 }}
            key={valueKey}
            transition={{
              duration: 0.24,
              delay: subnetUpdateDelays.cards,
            }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
    </motion.div>
  );
});
