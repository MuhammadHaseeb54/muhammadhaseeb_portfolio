import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'aurora' | 'outline';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium tracking-tight transition-colors',
        variant === 'default' &&
          'bg-slate-200/80 text-slate-800 dark:bg-slate-800/90 dark:text-slate-200',
        variant === 'aurora' &&
          'border border-blue-500/30 bg-gradient-to-r from-violet-500/10 via-blue-500/10 to-cyan-500/10 text-blue-700 dark:border-cyan-400/30 dark:text-cyan-300',
        variant === 'outline' &&
          'border border-slate-300/80 text-slate-700 dark:border-slate-700/80 dark:text-slate-300',
        className
      )}
      {...props}
    />
  );
}
