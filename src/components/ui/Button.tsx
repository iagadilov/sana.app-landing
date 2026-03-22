import { type ReactNode } from 'react';
import { getCtaLink } from '@/utils/cta';

interface ButtonBaseProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'md' | 'lg';
  pulse?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonProps =
  | (ButtonBaseProps & { asCta: true })
  | (ButtonBaseProps & { asCta?: false } & React.ButtonHTMLAttributes<HTMLButtonElement>);

const variantClasses = {
  primary: 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40',
  secondary: 'bg-[var(--bg-card)] hover:bg-[var(--bg-secondary)] text-gray-100 border border-[var(--border)]',
  ghost: 'text-gray-300 hover:text-white hover:bg-[var(--bg-card)]/50',
};

const sizeClasses = {
  md: 'px-6 py-3 text-sm min-h-[44px]',
  lg: 'px-8 py-4 text-base min-h-[48px]',
};

export function Button({ variant = 'primary', size = 'md', pulse, asCta, children, className = '', ...props }: ButtonProps) {
  const classes = `inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 cursor-pointer ${variantClasses[variant]} ${sizeClasses[size]} ${pulse ? 'animate-pulse-glow' : ''} ${className}`;

  if (asCta) {
    return (
      <a href={getCtaLink()} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>{children}</button>;
}
