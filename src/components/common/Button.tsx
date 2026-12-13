import React from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  /** One light sweep across the button after load and on hover (primary CTAs only). */
  shine?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  shine = false,
  ...props
}) => {
  // `group` lets an <AnimatedIcon> inside play when the button is hovered.
  // The springy ease gives the press a small squish and rebound.
  const baseStyles = "group inline-flex items-center justify-center font-semibold rounded-xl transition-[transform,background-color,color,box-shadow,opacity] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-900 disabled:opacity-50 disabled:cursor-not-allowed enabled:active:scale-[0.96] motion-reduce:transition-colors motion-reduce:active:scale-100";
  const lift = "enabled:hover:-translate-y-px enabled:hover:shadow-md enabled:active:translate-y-0 enabled:active:shadow-sm motion-reduce:hover:translate-y-0";
  
  const variants = {
    primary: lift + " bg-slate-900 hover:bg-slate-800 text-slate-50 dark:bg-blue-500 dark:hover:bg-blue-400 dark:text-slate-900 focus:ring-blue-500",
    secondary: "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 focus:ring-slate-400",
    accent: lift + " bg-blue-500 hover:bg-blue-400 text-slate-900 focus:ring-slate-900 dark:focus:ring-blue-300",
    success: lift + " bg-green-600 hover:bg-green-700 text-white focus:ring-green-500",
    danger: lift + " bg-red-600 hover:bg-red-700 text-white focus:ring-red-500",
    ghost: "bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
  };

  const sizes = {
    sm: "px-3.5 py-1.5 text-xs h-9",
    md: "px-5 py-2.5 text-sm h-11",
    lg: "px-6 py-3.5 text-base h-13"
  };

  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        shine && "btn-shine",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
export default Button;
