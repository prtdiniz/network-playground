import { AnimatePresence, motion } from 'framer-motion';
import { memo, useMemo, useState } from 'react';
import type { SubnetResult } from '../../types/subnet';
import type { AddressSpaceBlock } from '../../types/visualLearning';
import { buildAddressSpaceBlocks } from '../../utils/subnetVisualLearning';
import { subnetUpdateDelays } from '../../utils/motion';

type AddressSpaceVisualizationProps = {
  result: SubnetResult;
  hideAnswers: boolean;
};

const blockStyles = [
  'bg-blue-500',
  'bg-emerald-500',
  'bg-amber-500',
  'bg-slate-500',
  'bg-cyan-500',
  'bg-indigo-500',
  'bg-teal-500',
  'bg-rose-500',
];

export const AddressSpaceVisualization = memo(
  function AddressSpaceVisualization({
    hideAnswers,
    result,
  }: AddressSpaceVisualizationProps) {
    const [activeBlock, setActiveBlock] = useState<AddressSpaceBlock | null>(
      null,
    );
    const blocks = useMemo(() => buildAddressSpaceBlocks(result), [result]);
    const basePrefix = Math.min(result.classfulPrefix, result.cidr);

    return (
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-950/60"
        initial={{ opacity: 0, y: 10 }}
        layout
        transition={{ duration: 0.28, delay: subnetUpdateDelays.networkBar }}
      >
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold">Espaco de enderecamento</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              A rede base /{basePrefix} se divide em {result.subnetCount}{' '}
              bloco(s) quando o prefixo chega a /{result.cidr}.
            </p>
          </div>
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-200">
            /{basePrefix} {'->'} /{result.cidr}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
          <AnimatePresence mode="popLayout">
            {blocks.map((block) => (
              <motion.button
                animate={{ opacity: 1, scale: 1 }}
                aria-label={`Ver detalhes da subnet ${block.label}`}
                className="group min-h-14 overflow-hidden rounded-lg border border-white/40 bg-slate-100 text-left shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-white/10 dark:bg-white/10 dark:ring-white/10"
                exit={{ opacity: 0, scale: 0.92 }}
                initial={{ opacity: 0, scale: 0.92 }}
                key={block.id}
                layout
                onBlur={() => setActiveBlock(null)}
                onFocus={() => setActiveBlock(block)}
                onMouseEnter={() => setActiveBlock(block)}
                onMouseLeave={() => setActiveBlock(null)}
                transition={{
                  duration: 0.5,
                  delay: subnetUpdateDelays.networkBar,
                  ease: 'easeOut',
                }}
                whileTap={{ scale: 0.98 }}
                type="button"
              >
                <span
                  className={`block h-3 ${blockStyles[block.index % blockStyles.length]}`}
                />
                <span className="block px-2 py-2">
                  <span className="block truncate font-mono text-xs font-semibold text-slate-800 dark:text-slate-100">
                    {block.label}
                  </span>
                  <span className="mt-1 block text-[11px] text-slate-500 dark:text-slate-400">
                    subnet {block.index + 1}
                  </span>
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          {activeBlock ? (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 grid gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm dark:border-white/10 dark:bg-white/[0.04] sm:grid-cols-3"
              exit={{ opacity: 0, y: -6 }}
              initial={{ opacity: 0, y: 6 }}
              key={activeBlock.id}
              transition={{ duration: 0.18 }}
            >
              <BlockDetail
                label="Network"
                value={
                  hideAnswers ? 'Oculto no modo aluno' : activeBlock.network
                }
              />
              <BlockDetail
                label="Broadcast"
                value={
                  hideAnswers
                    ? 'Mostrar solucao para ver'
                    : activeBlock.broadcast
                }
              />
              <BlockDetail
                label="Hosts"
                value={
                  hideAnswers ? 'Mostrar solucao para ver' : activeBlock.hosts
                }
              />
            </motion.div>
          ) : (
            <motion.p
              animate={{ opacity: 1 }}
              className="mt-4 text-sm text-slate-500 dark:text-slate-400"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              key="hint"
            >
              Passe o mouse ou foque um bloco para ver Network, Broadcast e
              Hosts.
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    );
  },
);

function BlockDetail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase text-slate-500 dark:text-slate-500">
        {label}
      </p>
      <p className="mt-1 font-mono font-semibold text-slate-900 dark:text-white">
        {value}
      </p>
    </div>
  );
}
