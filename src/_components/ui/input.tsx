import type { ComponentProps } from 'react';

export function Input({ className = '', ...props }: ComponentProps<'input'>) {
  return (
    <input
      className={`h-9 w-full border-b border-primary px-2 text-body2 outline-none placeholder:text-subtitle ${className}`}
      {...props}
    />
  );
}
