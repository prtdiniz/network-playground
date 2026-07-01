import { memo } from 'react';
import { motion } from 'framer-motion';
import type { SubnetResult } from '../../types/subnet';
import type { SubnetTreeNode } from '../../types/visualLearning';
import { buildSubnetTree } from '../../utils/subnetVisualLearning';
import { subnetUpdateDelays } from '../../utils/motion';

type SubnetTreePanelProps = {
  result: SubnetResult;
};

export const SubnetTreePanel = memo(function SubnetTreePanel({
  result,
}: SubnetTreePanelProps) {
  const tree = buildSubnetTree(result);
  const clipped = result.borrowedBits > 4;

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-950/60"
      initial={{ opacity: 0, y: 10 }}
      layout
      transition={{ duration: 0.28, delay: subnetUpdateDelays.tree }}
    >
      <div className="mb-4">
        <h3 className="font-semibold">Arvore de sub-redes</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Cada nivel representa um bit adicional emprestado.
        </p>
      </div>

      <div className="overflow-x-auto">
        <TreeNode node={tree} />
      </div>

      {clipped ? (
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Exibindo os primeiros 4 niveis para manter a leitura clara.
        </p>
      ) : null}
    </motion.div>
  );
});

function TreeNode({ node }: { node: SubnetTreeNode }) {
  return (
    <motion.div
      animate={{ opacity: 1, x: 0 }}
      className="min-w-56"
      initial={{ opacity: 0, x: -8 }}
      transition={{
        duration: 0.28,
        delay: subnetUpdateDelays.tree + node.depth * 0.04,
      }}
    >
      <div className="flex items-center gap-2 py-1">
        <span className="h-px w-5 bg-slate-300 dark:bg-white/20" />
        <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-xs font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-200">
          {node.label}
        </span>
      </div>
      {node.children.length > 0 ? (
        <div className="ml-5 border-l border-slate-200 pl-3 dark:border-white/10">
          {node.children.map((child) => (
            <TreeNode key={child.id} node={child} />
          ))}
        </div>
      ) : null}
    </motion.div>
  );
}
