import { Wand2 } from 'lucide-react';
import { Button } from '../ui/Button';

type QuickExperimentsProps = {
  currentCidr: number;
  onSelectCidr: (cidr: number) => void;
};

const suggestions = [29, 30, 27, 25];

export function QuickExperiments({
  currentCidr,
  onSelectCidr,
}: QuickExperimentsProps) {
  const visibleSuggestions = suggestions.filter((cidr) => cidr !== currentCidr);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
      <div className="mb-3 flex items-center gap-2">
        <Wand2 className="text-blue-600 dark:text-blue-300" size={18} />
        <h3 className="font-semibold">O que acontece se...</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {visibleSuggestions.map((cidr) => (
          <Button
            className="min-h-9 px-3"
            key={cidr}
            onClick={() => onSelectCidr(cidr)}
            type="button"
            variant="secondary"
          >
            eu mudar para /{cidr}?
          </Button>
        ))}
      </div>
    </div>
  );
}
