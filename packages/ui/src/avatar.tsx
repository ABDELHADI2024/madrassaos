'use client';
import * as React from 'react';
import { cn } from '@sms-pro/ui';

export interface AvatarProps {
  src?: string | null;
  alt?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'square';
  className?: string;
}

const sizeClasses = {
  xs: 'h-6 w-6 text-xs',
  sm: 'h-8 w-8 text-sm',
  md: 'h-10 w-10 text-base',
  lg: 'h-12 w-12 text-lg',
  xl: 'h-16 w-16 text-xl',
};

const shapeClasses = {
  circle: 'rounded-full',
  square: 'rounded-lg',
};

const colorPalette = [
  'bg-red-500',
  'bg-orange-500',
  'bg-amber-500',
  'bg-green-500',
  'bg-teal-500',
  'bg-blue-500',
  'bg-indigo-500',
  'bg-violet-500',
  'bg-purple-500',
  'bg-pink-500',
];

function getColorFromName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colorPalette[Math.abs(hash) % colorPalette.length] ?? 'bg-slate-400';
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function Avatar({ src, alt, name, size = 'md', shape = 'circle', className }: AvatarProps) {
  const safeName = name ?? '';
  const color = name ? getColorFromName(safeName) : 'bg-slate-400';
  const initials = name ? getInitials(safeName) : '?';
  const ariaLabel = alt ?? name ?? 'Avatar';

  return (
    <div
      className={cn(
        'inline-flex items-center justify-center font-medium text-white overflow-hidden',
        sizeClasses[size],
        shapeClasses[shape],
        className
      )}
      role="img"
      aria-label={ariaLabel}
    >
      {src ? (
        <img
          src={src}
          alt={alt || name || ''}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        <span className={color}>{initials}</span>
      )}
    </div>
  );
}

export interface AvatarGroupProps {
  avatars: Array<{ src?: string; name: string; id: string }>;
  max?: number;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function AvatarGroup({ avatars, max = 5, size = 'md', className }: AvatarGroupProps) {
  const visibleAvatars = avatars.slice(0, max);
  const remaining = avatars.length - max;

  return (
    <div className={cn('flex -space-x-2', className)} aria-label={`${avatars.length} personnes`}>
      {visibleAvatars.map((avatar, index) => (
        <Avatar
          key={avatar.id}
          src={avatar.src}
          name={avatar.name}
          size={size}
          className="border-2 border-white ring-1 ring-slate-200 transition-transform hover:z-10 hover:scale-105"
        />
      ))}
      {remaining > 0 && (
        <div
          className={cn(
            'inline-flex items-center justify-center font-medium text-white border-2 border-white ring-1 ring-slate-200 bg-slate-400',
            sizeClasses[size],
            shapeClasses.circle
          )}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
}