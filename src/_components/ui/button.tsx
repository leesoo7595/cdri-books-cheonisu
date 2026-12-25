import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'gray' | 'outline';
type Size = 'sm' | 'md';

interface StyleProps {
  variant?: Variant;
  size?: Size;
}

const VARIANT_CLASS: Record<Variant, string> = {
  primary: 'bg-primary hover:bg-primary-strong text-white',
  gray: 'bg-surface text-secondary hover:bg-line',
  outline: 'border-subtitle text-subtitle hover:bg-surface border',
};

const SIZE_CLASS: Record<Size, string> = {
  sm: 'text-body2 h-9 px-3',
  md: 'text-caption h-12 px-5 font-medium',
};

function getClassName({ variant = 'primary', size = 'md' }: StyleProps, className = '') {
  return `inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg whitespace-nowrap transition-colors ${VARIANT_CLASS[variant]} ${SIZE_CLASS[size]} ${className}`;
}

export function Button({
  variant,
  size,
  className,
  type = 'button',
  ...props
}: StyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={getClassName({ variant, size }, className)} {...props} />;
}

export function ExternalLinkButton({
  variant,
  size,
  className,
  ...props
}: StyleProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={getClassName({ variant, size }, className)}
      {...props}
    />
  );
}
