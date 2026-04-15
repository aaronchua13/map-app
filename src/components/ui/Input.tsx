import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = ({
  label,
  error,
  className = '',
  ...props
}: InputProps) => {
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label className="text-sm font-semibold text-neutral-700 block">
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-2.5 bg-white border border-neutral-200 rounded-xl text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-brand-300 focus:ring-4 focus:ring-brand-50 transition-all ${
          error ? 'border-danger focus:border-danger focus:ring-rose-50' : ''
        } ${className}`}
        {...props}
      />
      {error && (
        <p className="text-sm text-danger font-medium">{error}</p>
      )}
    </div>
  );
};
