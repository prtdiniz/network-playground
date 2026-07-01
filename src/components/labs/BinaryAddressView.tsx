import { motion } from 'framer-motion';
import type { BinaryOctet } from '../../types/subnet';
import { cn } from '../../utils/cn';

type BinaryAddressViewProps = {
  octets: BinaryOctet[];
  cidr: number;
};

export function BinaryAddressView({ octets, cidr }: BinaryAddressViewProps) {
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
          <span className="rounded-full bg-violet-50 px-2.5 py-1 text-violet-700 ring-1 ring-violet-200 dark:bg-violet-500/10 dark:text-violet-200 dark:ring-violet-400/20">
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
              {octet.bits.map((bit) => (
                <motion.span
                  animate={{
                    scale: bit.isBorrowed ? [1, 1.14, 1] : 1,
                  }}
                  className={cn(
                    'grid aspect-square min-h-8 place-items-center rounded-md font-mono text-sm font-semibold ring-1 transition-colors sm:min-h-9',
                    bit.isBorrowed
                      ? 'bg-violet-100 text-violet-800 ring-violet-200 dark:bg-violet-400/20 dark:text-violet-100 dark:ring-violet-300/30'
                      : bit.isNetwork
                        ? 'bg-blue-100 text-blue-800 ring-blue-200 dark:bg-blue-400/20 dark:text-blue-100 dark:ring-blue-300/30'
                        : 'bg-slate-100 text-slate-600 ring-slate-200 dark:bg-white/10 dark:text-slate-300 dark:ring-white/10',
                  )}
                  key={bit.index}
                  layout
                  transition={{ duration: 0.25 }}
                >
                  {bit.value}
                </motion.span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
