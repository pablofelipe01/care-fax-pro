'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      error,
      hint,
      icon,
      iconPosition = 'left',
      type = 'text',
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s/g, '-');

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[#1e3a5f] mb-1.5"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {icon && iconPosition === 'left' && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6c757d]">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            type={type}
            id={inputId}
            className={cn(
              'w-full px-4 py-2.5 rounded-lg border transition-all duration-200',
              'text-[#1e3a5f] placeholder:text-[#6c757d]/60',
              'focus:outline-none focus:ring-2 focus:ring-[#4a90a4] focus:border-transparent',
              error
                ? 'border-[#dc3545] focus:ring-[#dc3545]'
                : 'border-gray-300 hover:border-[#4a90a4]',
              icon && iconPosition === 'left' && 'pl-10',
              icon && iconPosition === 'right' && 'pr-10',
              className
            )}
            {...props}
          />
          {icon && iconPosition === 'right' && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6c757d]">
              {icon}
            </div>
          )}
        </div>
        {error && <p className="mt-1.5 text-sm text-[#dc3545]">{error}</p>}
        {hint && !error && <p className="mt-1.5 text-sm text-[#6c757d]">{hint}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
