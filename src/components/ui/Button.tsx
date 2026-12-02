import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-cyan-dark text-white hover:bg-[#085575] active:bg-[#06455F] shadow-sm border border-transparent',
  secondary:
    'bg-surface-base text-brand-graphite hover:bg-brand-ice border border-brand-border shadow-sm',
  outline:
    'bg-transparent text-brand-cyan-dark hover:bg-brand-ice border border-brand-cyan-dark/40',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm sm:text-base',
  lg: 'px-6 py-3.5 text-base',
};

function buildButtonClasses(variant: ButtonVariant, size: ButtonSize, className: string): string {
  return [
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-150',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan-dark',
    'disabled:opacity-60 disabled:cursor-not-allowed',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly children: ReactNode;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buildButtonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

interface ActionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  readonly children: ReactNode;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
}

export function ActionLink({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...rest
}: ActionLinkProps) {
  return (
    <a className={buildButtonClasses(variant, size, className)} {...rest}>
      {children}
    </a>
  );
}
