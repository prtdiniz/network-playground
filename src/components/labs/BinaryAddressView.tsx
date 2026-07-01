import { motion } from 'framer-motion';
import type { BinaryOctet } from '../../types/subnet';
import { cn } from '../../utils/cn';

type BinaryAddressViewProps = {
  octets: BinaryOctet[];
  cidr: number;
  previousCidr?: number;
};

export function BinaryAddressView({
  octets,
  cidr,
  previousCidr,
}: BinaryAddressViewProps) {
  const changedRange =
    previousCidr === undefined
      ? null
      : {
          start: Math.min(previousCidr, cidr),
          end: Math.max(previousCidr, cidr),
          borrowed: cidr > previousCidr,
        };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-950/60">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold">Endereco em binario</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            O limite /{cidr} separa bits de rede e bits de host.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-500/10 dark:text-blue-200 dark:ring-blue-400/20">
            Rede
          </span>
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-400/20">
            Emprestado
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-300 dark:ring-white/10">
            Host
          </span>
        </div>
      </div>

      <div className="grid gap-3">
        {octets.map((octet, octetIndex) => (
          <div
            className="grid gap-2 sm:grid-cols-[4rem_1fr] sm:items-center"
            key={`${octet.decimal}-${octetIndex}`}
          >
            <span className="font-mono text-sm text-slate-500 dark:text-slate-400">
              {octet.decimal}
            </span>
            <div className="grid grid-cols-8 gap-1">
              {octet.bits.map((bit) => {
                const migrated =
                  changedRange !== null &&
                  bit.index >= changedRange.start &&
                  bit.index < changedRange.end;

                return (
                  <motion.span
                    animate={{
                      scale: migrated ? [1, 1.18, 1] : 1,
                      y: migrated
                        ? changedRange.borrowed
                          ? [-8, 0]
                          : [8, 0]
                        : 0,
                    }}
                    className={cn(
                      'grid aspect-square min-h-8 place-items-center rounded-md font-mono text-sm font-semibold ring-1 transition-colors sm:min-h-9',
                      bit.isBorrowed
                        ? 'bg-emerald-100 text-emerald-800 ring-emerald-200 dark:bg-emerald-400/20 dark:text-emerald-100 dark:ring-emerald-300/30'
                        : bit.isNetwork
                          ? 'bg-blue-100 text-blue-800 ring-blue-200 dark:bg-blue-400/20 dark:text-blue-100 dark:ring-blue-300/30'
                          : 'bg-slate-100 text-slate-600 ring-slate-200 dark:bg-white/10 dark:text-slate-300 dark:ring-white/10',
                    )}
                    key={bit.index}
                    layout
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  >
                    {bit.value}
                  </motion.span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
