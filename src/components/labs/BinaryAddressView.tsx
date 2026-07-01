import { memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { BinaryOctet } from '../../types/subnet';
import { cn } from '../../utils/cn';
import { subnetUpdateDelays } from '../../utils/motion';
import { NetworkLegend } from './NetworkLegend';

type BinaryAddressViewProps = {
  octets: BinaryOctet[];
  cidr: number;
  previousCidr?: number;
};

export const BinaryAddressView = memo(function BinaryAddressView({
  octets,
  cidr,
  previousCidr,
}: BinaryAddressViewProps) {
  const reduceMotion = useReducedMotion();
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
        <NetworkLegend />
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
                      scale: migrated && !reduceMotion ? [1, 1.18, 1] : 1,
                      y:
                        migrated && !reduceMotion
                          ? changedRange.borrowed
                            ? [-8, 0]
                            : [8, 0]
                          : 0,
                    }}
                    className={cn(
                      'grid aspect-square min-h-8 place-items-center rounded-md font-mono text-sm font-semibold ring-1 transition-colors sm:min-h-9',
                      bit.isBorrowed
                        ? 'bg-amber-100 text-amber-900 ring-amber-200 dark:bg-amber-400/20 dark:text-amber-100 dark:ring-amber-300/30'
                        : bit.isNetwork
                          ? 'bg-blue-100 text-blue-800 ring-blue-200 dark:bg-blue-400/20 dark:text-blue-100 dark:ring-blue-300/30'
                          : 'bg-emerald-100 text-emerald-800 ring-emerald-200 dark:bg-emerald-400/20 dark:text-emerald-100 dark:ring-emerald-300/30',
                    )}
                    key={bit.index}
                    layout
                    transition={{
                      duration: reduceMotion ? 0 : 0.5,
                      delay: subnetUpdateDelays.bits,
                      ease: 'easeOut',
                    }}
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
});
