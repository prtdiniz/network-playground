import { ArrowRight, Lock } from 'lucide-react';
import type { Lab } from '../../types/lab';
import { Badge } from '../ui/Badge';

type LabCardProps = {
  lab: Lab;
};

export function LabCard({ lab }: LabCardProps) {
  const Icon = lab.icon;
  const isAvailable = lab.status === 'available';

  return (
    <article className="group flex min-h-48 flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft dark:border-white/10 dark:bg-white/[0.06]">
      <div className="flex items-start justify-between gap-4">
        <div className="grid h-11 w-11 place-items-center rounded-lg bg-slate-100 text-slate-900 dark:bg-white/10 dark:text-white">
          <Icon size={21} />
        </div>
        <Badge tone={isAvailable ? 'green' : 'neutral'}>
          {isAvailable ? 'Disponivel' : 'Planejado'}
        </Badge>
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center gap-2">
          <Badge tone="blue">{lab.level}</Badge>
        </div>
        <h3 className="text-lg font-semibold tracking-normal">{lab.title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
          {lab.description}
        </p>
      </div>

      <div className="mt-5 flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-slate-100">
        {isAvailable ? (
          <>
            Abrir laboratorio
            <ArrowRight
              className="transition group-hover:translate-x-1"
              size={16}
            />
          </>
        ) : (
          <>
            Em roadmap
            <Lock size={15} />
          </>
        )}
      </div>
    </article>
  );
}
