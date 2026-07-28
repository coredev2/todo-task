import { type ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
}

const variantClasses = {
  primary: 'bg-blue-600 hover:bg-blue-700 text-white',
  secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
  danger: 'bg-red-600 hover:bg-red-700 text-white',
};

const Button = ({ isLoading, variant = 'primary', children, disabled, ...rest }: ButtonProps) => (
  <button
    disabled={disabled || isLoading}
    className={`px-4 py-2 rounded-md font-medium transition disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]}`}
    {...rest}
  >
    {isLoading ? 'Loading...' : children}
  </button>
);

export default Button;