import { motion } from 'framer-motion';
import type { SubnetResult } from '../../types/subnet';
import { buildComparisonRows } from '../../utils/subnetVisualLearning';

type SubnetComparisonPanelProps = {
  result: SubnetResult;
  hideAnswers: boolean;
};

export function SubnetComparisonPanel({
  hideAnswers,
  result,
}: SubnetComparisonPanelProps) {
  const rows = buildComparisonRows(result);

  return (
    <motion.div
      animate={{ opacity: 1, height: 'auto', y: 0 }}
      className="overflow-hidden rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-950/60"
      exit={{ opacity: 0, height: 0, y: -8 }}
      initial={{ opacity: 0, height: 0, y: -8 }}
      transition={{ duration: 0.25 }}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold">Comparacao</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Prefixo base /{result.classfulPrefix} comparado com /{result.cidr}.
          </p>
        </div>
        <div className="flex gap-2 font-mono text-xs font-semibold">
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 dark:bg-white/10 dark:text-slate-200">
            /{result.classfulPrefix}
          </span>
          <span className="rounded-lg bg-blue-100 px-2.5 py-1 text-blue-700 dark:bg-blue-400/10 dark:text-blue-200">
            /{result.cidr}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[38rem] border-separate border-spacing-0 text-sm">
          <thead>
            <tr className="text-left text-xs uppercase text-slate-500 dark:text-slate-500">
              <th className="border-b border-slate-200 pb-2 font-medium dark:border-white/10">
                Item
              </th>
              <th className="border-b border-slate-200 pb-2 font-medium dark:border-white/10">
                /{result.classfulPrefix}
              </th>
              <th className="border-b border-slate-200 pb-2 font-medium dark:border-white/10">
                /{result.cidr}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <td className="border-b border-slate-100 py-3 font-medium text-slate-700 dark:border-white/5 dark:text-slate-300">
                  {row.label}
                </td>
                <td className="border-b border-slate-100 py-3 font-mono text-slate-600 dark:border-white/5 dark:text-slate-400">
                  {hideAnswers ? 'Oculto no modo aluno' : row.baseline}
                </td>
                <td className="border-b border-slate-100 py-3 font-mono font-semibold text-slate-950 dark:border-white/5 dark:text-white">
                  {hideAnswers ? 'Mostrar solucao' : row.current}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
