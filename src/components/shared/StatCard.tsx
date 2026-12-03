import React from 'react';
import { cn } from '../../lib/utils';

interface StatCardProps {
  label: string;
  value: string | number;
  helper?: string;
  trend?: string;
  trendTone?: 'positive' | 'neutral' | 'attention';
  className?: string;
}

export function StatCard({
  label,
  value,
  helper,
  trend,
  trendTone = 'neutral',
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        'bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between',
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-slate-500">{label}</p>
        {trend && (
          <span
            className={cn(
              'text-xs font-medium tabular-nums',
              trendTone === 'positive' && 'text-emerald-700',
              trendTone === 'attention' && 'text-amber-700',
              trendTone === 'neutral' && 'text-slate-500'
            )}
          >
            {trend}
          </span>
        )}
      </div>
      <p className="mt-2.5 text-2xl font-bold text-slate-900 font-mono tabular-nums tracking-tight">
        {value}
      </p>
      {helper && <p className="mt-1.5 text-xs text-slate-500">{helper}</p>}
    </div>
  );
}
