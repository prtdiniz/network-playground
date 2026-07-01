import { motion } from 'framer-motion';
import { Activity, Cpu, GraduationCap } from 'lucide-react';
import { labs } from '../data/labs';
import { LabCard } from '../components/dashboard/LabCard';
import { Ipv4SubnetVisualizer } from '../components/labs/Ipv4SubnetVisualizer';
import { Badge } from '../components/ui/Badge';

export function HomePage() {
  return (
    <div className="space-y-8 pb-12">
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
          initial={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.45 }}
        >
          <Badge tone="blue">Plataforma educacional de redes</Badge>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-normal text-slate-950 dark:text-white sm:text-5xl">
            Network Playground
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400 sm:text-lg">
            Laboratorios visuais para aprender redes de computadores com
            calculos, animacoes e explicacoes progressivas.
          </p>
        </motion.div>

        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-3 gap-3"
          initial={{ opacity: 0, y: 16 }}
          transition={{ delay: 0.08, duration: 0.45 }}
        >
          {[
            ['Labs', '6', Activity],
            ['Stack', 'IPv4', Cpu],
            ['Modo', 'Aula', GraduationCap],
          ].map(([label, value, Icon]) => (
            <div
              className="rounded-xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/[0.06]"
              key={label as string}
            >
              <Icon
                className="mb-4 text-blue-600 dark:text-blue-300"
                size={18}
              />
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {label as string}
              </p>
              <p className="mt-1 text-lg font-semibold">{value as string}</p>
            </div>
          ))}
        </motion.div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold">Dashboard de laboratorios</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              A base ja esta preparada para novos modulos educacionais.
            </p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {labs.map((lab) => (
            <LabCard key={lab.id} lab={lab} />
          ))}
        </div>
      </section>

      <Ipv4SubnetVisualizer />
    </div>
  );
}
