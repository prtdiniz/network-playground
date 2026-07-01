import type { ReactNode } from 'react';

type MetricTileProps = {
  label: string;
  value: ReactNode;
  muted?: boolean;
};

export function MetricTile({ label, value, muted = false }: MetricTileProps) {
  return (
    <div className="min-h-24 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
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
        {value}
      </div>
    </div>
  );
}
