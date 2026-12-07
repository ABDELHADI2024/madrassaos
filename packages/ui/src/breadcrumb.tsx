'use client';

import * as React from 'react';
import { cn } from '@sms-pro/ui';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Fil d'Ariane"
      className={cn('flex flex-wrap items-center gap-1 text-[11px] font-medium text-slate-500', className)}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={item.label}>
            {index > 0 && (
              <span className="mx-1 text-slate-400">
                <ChevronRight className="h-3 w-3" />
              </span>
            )}
            {item.href && !isLast ? (
              <a
                href={item.href}
                className={cn('hover:text-teal-600 transition-colors', isLast ? 'text-slate-900 font-semibold' : '')}
              >
                {item.label}
              </a>
            ) : (
              <span className={cn(isLast ? 'text-slate-900 font-semibold' : 'text-slate-500')}>
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
