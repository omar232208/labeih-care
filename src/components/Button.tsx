import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Loading2 } from '@/components/Icons';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  full?: boolean;
  children: ReactNode;
}

const variants: Record<Variant, string> = {
  primary: 'bg-gradient-brand text-white shadow-float hover:shadow-glow active:scale-[0.98]',
  secondary: 'bg-primary-50 text-primary-700 hover:bg-primary-100 active:scale-[0.98]',
  ghost: 'text-ink-600 hover:bg-ink-100 active:scale-[0.98]',
  outline: 'border-2 border-ink-200 text-ink-700 hover:border-primary-300 hover:text-primary-700 active:scale-[0.98]',
  danger: 'bg-error-500 text-white hover:bg-error-600 active:scale-[0.98]',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm rounded-xl',
  md: 'h-12 px-5 text-[15px] rounded-2xl',
  lg: 'h-14 px-6 text-base rounded-2xl',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  full = false,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${full ? 'w-full' : ''} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loading2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}
