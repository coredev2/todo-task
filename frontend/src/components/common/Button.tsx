import { type ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
}

const variantClasses = {
  primary: 'bg-ink text-paper hover:bg-accent',
  secondary: 'bg-transparent text-ink border border-hairline hover:border-ink',
  danger: 'bg-transparent text-priority-high border border-priority-high hover:bg-priority-high hover:text-paper',
};

const Button = ({ isLoading, variant = 'primary', children, disabled, className = '', ...rest }: ButtonProps) => (
  <button
    disabled={disabled || isLoading}
    className={`px-4 py-2.5 font-display font-medium text-sm tracking-wide transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed ${variantClasses[variant]} ${className}`}
    {...rest}
  >
    {isLoading ? 'Working…' : children}
  </button>
);

export default Button;