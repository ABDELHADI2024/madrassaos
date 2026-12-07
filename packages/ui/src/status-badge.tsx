'use client';

import * as React from 'react';
import { cn } from '@sms-pro/ui';

export interface StatusBadgeProps {
  variant: 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'outline';
  children: React.ReactNode;
  className?: string;
}

const VARIANT_STYLES: Record<StatusBadgeProps['variant'], string> = {
  success: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border border-amber-200',
  danger: 'bg-rose-50 text-rose-700 border border-rose-200',
  info: 'bg-slate-50 text-slate-700 border border-slate-200',
  neutral: 'bg-slate-100 text-slate-800',
  outline: 'border border-slate-200 text-slate-700 bg-white',
};

export function StatusBadge({
  variant,
  children,
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border',
        VARIANT_STYLES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
