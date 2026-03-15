'use client';

import { forwardRef } from 'react';
export { Skeleton, CardSkeleton, ListSkeleton } from './Skeleton';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  ...props
}) => {
  const baseStyles =
    'font-semibold rounded-lg transition-smooth transition-colors disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary: 'bg-primary-600 hover:bg-primary-700 text-white',
    secondary: 'glass text-white hover:bg-opacity-10',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
    ghost: 'text-primary-400 hover:text-primary-300',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card = ({ children, className = '' }) => (
  <div className={`glass p-6 rounded-lg ${className}`}>{children}</div>
);

export const Input = forwardRef(({ label, error, ...props }, ref) => (
  <div className="mb-4">
    {label && <label htmlFor={props.name} className="block text-sm font-medium mb-2">{label}</label>}
    <input
      ref={ref}
      {...props}
      className={`w-full bg-dark-700 border rounded-lg px-4 py-2 transition-smooth focus:outline-none focus:border-primary-500 ${
        error ? 'border-red-500' : 'border-dark-600'
      }`}
    />
    {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
  </div>
));

Input.displayName = 'Input';

export const Badge = ({ children, variant = 'primary' }) => {
  const variants = {
    primary: 'bg-primary-600 text-white',
    success: 'bg-green-600 text-white',
    warning: 'bg-yellow-600 text-white',
    danger: 'bg-red-600 text-white',
  };

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm ${variants[variant]}`}>
      {children}
    </span>
  );
};
