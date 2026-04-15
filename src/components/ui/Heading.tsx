import React from 'react';

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  variant?: 'brand' | 'neutral' | 'success' | 'danger';
}

export const Heading = ({
  children,
  level = 1,
  variant = 'neutral',
  className = '',
  ...props
}: HeadingProps) => {
  const levels = {
    1: 'text-5xl font-extrabold tracking-tight',
    2: 'text-3xl font-bold',
    3: 'text-2xl font-semibold',
    4: 'text-xl font-semibold',
    5: 'text-lg font-medium',
    6: 'text-base font-medium',
  };

  const variants = {
    brand: 'text-brand-600',
    neutral: 'text-neutral-900',
    success: 'text-emerald-700',
    danger: 'text-rose-700',
  };

  const classes = `${levels[level]} ${variants[variant]} ${className}`;

  switch (level) {
    case 1: return <h1 className={classes} {...props}>{children}</h1>;
    case 2: return <h2 className={classes} {...props}>{children}</h2>;
    case 3: return <h3 className={classes} {...props}>{children}</h3>;
    case 4: return <h4 className={classes} {...props}>{children}</h4>;
    case 5: return <h5 className={classes} {...props}>{children}</h5>;
    case 6: return <h6 className={classes} {...props}>{children}</h6>;
    default: return <h1 className={classes} {...props}>{children}</h1>;
  }
};

export const Text = ({
  children,
  variant = 'muted',
  className = '',
  ...props
}: React.HTMLAttributes<HTMLParagraphElement> & { variant?: 'body' | 'muted' | 'small' }) => {
  const variants = {
    body: 'text-lg text-neutral-800 leading-relaxed',
    muted: 'text-base text-neutral-500',
    small: 'text-sm text-neutral-400 font-mono',
  };

  return (
    <p
      className={`${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </p>
  );
};
