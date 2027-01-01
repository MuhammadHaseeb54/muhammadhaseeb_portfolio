import * as React from 'react';
import { cn } from '@/lib/utils';

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-slate-200/80 bg-white/80 shadow-sm shadow-slate-900/5 backdrop-blur-md transition-all duration-300 dark:border-slate-800/90 dark:bg-[#0c1222]/80 dark:shadow-black/30',
        className
      )}
      {...props}
    />
  );
}
