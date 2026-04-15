import React from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'success' | 'danger' | 'warning' | 'info' | 'neutral';
  isPulse?: boolean;
}

export const Badge = ({
  children,
  variant = 'neutral',
  isPulse = false,
  className = '',
  ...props
}: BadgeProps) => {
  const variants = {
    success: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    danger: 'bg-rose-50 text-rose-700 border-rose-100',
    warning: 'bg-amber-50 text-amber-700 border-amber-100',
    info: 'bg-sky-50 text-sky-700 border-sky-100',
    neutral: 'bg-neutral-50 text-neutral-700 border-neutral-100',
  };

  const dotColors = {
    success: 'bg-success',
    danger: 'bg-danger',
    warning: 'bg-warning',
    info: 'bg-info',
    neutral: 'bg-neutral-400',
  };

  return (
    <div
      className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg border font-medium text-sm ${variants[variant]} ${className}`}
      {...props}
    >
      <div className={`w-2 h-2 rounded-full ${dotColors[variant]} ${isPulse ? 'animate-pulse' : ''}`} />
      <span>{children}</span>
    </div>
  );
};
