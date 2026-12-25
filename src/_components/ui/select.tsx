import type { ComponentProps } from 'react';
import { ChevronDownIcon } from './icons';

interface SelectProps<T extends string> extends Omit<
  ComponentProps<'select'>,
  'value' | 'onChange'
> {
  value: T;
  options: readonly { value: T; label: string }[];
  onValueChange: (value: T) => void;
}

export function Select<T extends string>({
  value,
  options,
  onValueChange,
  className = '',
  ...props
}: SelectProps<T>) {
  return (
    <div className={`relative ${className}`}>
      <select
        value={value}
        onChange={(event) => {
          const selected = options.find((option) => option.value === event.target.value);
          if (selected) onValueChange(selected.value);
        }}
        className="h-9 w-full appearance-none border-b border-line bg-transparent pr-7 pl-2 text-body2 font-bold"
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute top-2 right-1 size-5 text-subtitle" />
    </div>
  );
}
