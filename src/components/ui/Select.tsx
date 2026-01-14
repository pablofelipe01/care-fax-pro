'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  label?: string;
  error?: string;
  hint?: string;
  options: SelectOption[];
  placeholder?: string;
  onChange?: (value: string) => void;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      className,
      label,
      error,
      hint,
      options,
      placeholder = 'Select an option',
      id,
      onChange,
      ...props
    },
    ref
  ) => {
    const selectId = id || label?.toLowerCase().replace(/\s/g, '-');

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      if (onChange) {
        onChange(e.target.value);
      }
    };

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-sm font-medium text-[#1e3a5f] mb-1.5"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            onChange={handleChange}
            className={cn(
              'w-full px-4 py-2.5 rounded-lg border appearance-none cursor-pointer',
              'text-[#1e3a5f] bg-white transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-[#4a90a4] focus:border-transparent',
              error
                ? 'border-[#dc3545] focus:ring-[#dc3545]'
                : 'border-gray-300 hover:border-[#4a90a4]',
              className
            )}
            {...props}
          >
            <option value="" disabled>
              {placeholder}
            </option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6c757d] pointer-events-none" />
        </div>
        {error && <p className="mt-1.5 text-sm text-[#dc3545]">{error}</p>}
        {hint && !error && <p className="mt-1.5 text-sm text-[#6c757d]">{hint}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;
