import { memo } from 'react';

const legendItems = [
  {
    label: 'Rede',
    className:
      'bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-500/10 dark:text-blue-200 dark:ring-blue-400/20',
  },
  {
    label: 'Host',
    className:
      'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-400/20',
  },
  {
    label: 'Bits emprestados',
    className:
      'bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-200 dark:ring-amber-300/20',
  },
  {
    label: 'Auxiliar',
    className:
      'bg-slate-100 text-slate-600 ring-slate-200 dark:bg-white/10 dark:text-slate-300 dark:ring-white/10',
  },
];

export const NetworkLegend = memo(function NetworkLegend() {
  return (
    <div
      aria-label="Legenda de cores"
      className="flex flex-wrap gap-2 text-xs"
      role="list"
    >
      {legendItems.map((item) => (
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-1 font-medium ring-1 ${item.className}`}
          key={item.label}
          role="listitem"
        >
          {item.label}
        </span>
      ))}
    </div>
  );
});
