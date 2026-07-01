import { Moon, Sun } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '../components/ui/Button';
import { useTheme } from '../hooks/useTheme';

type AppLayoutProps = {
  children: ReactNode;
};

export function AppLayout({ children }: AppLayoutProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 antialiased dark:bg-[#08090d] dark:text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.16),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.75),transparent_18%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.22),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.06),transparent_20%)]" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="sticky top-4 z-20 mb-8 flex items-center justify-between rounded-xl border border-slate-200/80 bg-white/80 px-4 py-3 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-slate-950 text-sm font-semibold text-white dark:bg-white dark:text-slate-950">
              NP
            </div>
            <div>
              <p className="text-sm font-semibold leading-none">
                Network Playground
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Computer Networks Lab
              </p>
            </div>
          </div>

          <Button
            aria-label="Alternar tema"
            icon={theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            onClick={toggleTheme}
            variant="ghost"
          >
            <span className="hidden sm:inline">
              {theme === 'dark' ? 'Light' : 'Dark'}
            </span>
          </Button>
        </header>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
