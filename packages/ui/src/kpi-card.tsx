'use client';

import * as React from 'react';
import { cn } from '@sms-pro/ui';

export interface KpiCardProps {
  icon: React.ElementType;
  label: string;
  value: string | number;
  badge?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendLabel?: string;
  className?: string;
}

const TREND_STYLES: Record<'up' | 'down' | 'neutral', string> = {
  up: 'text-emerald-600 bg-emerald-50',
  down: 'text-rose-600 bg-rose-50',
  neutral: 'text-slate-500 bg-slate-100',
};

export function KpiCard({
  icon: Icon,
  label,
  value,
  badge,
  trend,
  trendLabel,
  className,
}: KpiCardProps) {
  return (
    <div
      className={cn(
        'horizon-card rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm',
        className
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="inline-flex items-center justify-center rounded-xl bg-teal-50 p-2.5 text-[#087F78]">
          <Icon className="h-5 w-5" />
        </div>
        {trend && (
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold',
              TREND_STYLES[trend]
            )}
          >
            {trend === 'up' ? '▲' : trend === 'down' ? '▼' : '—'}
            {trendLabel && <span>{trendLabel}</span>}
          </span>
        )}
      </div>
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</p>
      <div className="mt-1.5 flex items-baseline gap-1">
        <span className="text-2xl font-bold text-[#10243A] tabular-nums">{value}</span>
      </div>
      {badge && (
        <span className="mt-2 inline-flex items-center rounded-full bg-[#F4F7FB] px-2 py-0.5 text-[10px] font-medium text-[#087F78]">
          {badge}
        </span>
      )}
    </div>
  );
}
