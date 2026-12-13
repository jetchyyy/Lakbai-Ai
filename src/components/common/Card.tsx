import React from 'react';
import { cn } from '../../lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  borderType?: 'none' | 'slate' | 'accent' | 'success' | 'danger';
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hoverable = false,
  borderType = 'slate',
  ...props
}) => {
  const borderColors = {
    none: "border-transparent",
    slate: "border-slate-100 dark:border-slate-800",
    accent: "border-blue-500/25 dark:border-blue-500/20",
    success: "border-green-500/20 dark:border-green-500/10",
    danger: "border-red-500/20 dark:border-red-500/10"
  };

  return (
    <div
      className={cn(
        "bg-white dark:bg-slate-900 border rounded-2xl shadow-sm transition-[transform,box-shadow,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        borderColors[borderType],
        // Lift rather than scale: text stays crisp and neighbours don't get overlapped.
        hoverable && "group hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5 dark:hover:shadow-black/30 hover:border-slate-200 dark:hover:border-slate-700 active:translate-y-0 active:shadow-md cursor-pointer motion-reduce:hover:translate-y-0",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
export default Card;
