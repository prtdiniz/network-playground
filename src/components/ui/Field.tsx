import type { InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: ReactNode;
  error?: string;
};

export function Field({
  label,
  hint,
  error,
  className,
  id,
  ...props
}: FieldProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  return (
    <label className="grid gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
      <span>{label}</span>
      <input
        id={inputId}
        className={cn(
          'h-11 rounded-lg border border-slate-200 bg-white px-3 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 dark:border-white/10 dark:bg-white/10 dark:text-white dark:placeholder:text-slate-500',
          error &&
            'border-red-400 focus:border-red-500 focus:ring-red-500/15 dark:border-red-400',
          className,
        )}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {hint && !error ? (
        <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
          {hint}
        </span>
      ) : null}
      {error ? (
        <span
          id={`${inputId}-error`}
          className="text-xs font-normal text-red-600"
        >
          {error}
        </span>
      ) : null}
    </label>
  );
}
