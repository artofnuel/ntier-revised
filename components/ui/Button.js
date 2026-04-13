'use client';

import { cn } from "@/lib/utils";

export default function Button({ 
  className, 
  variant = 'primary', 
  size = 'md',
  as: Component = 'button',
  ...props 
}) {
  const variants = {
    primary: 'bg-accent text-white hover:bg-accent-light',
    secondary: 'bg-cream-100 text-cream-900 hover:bg-cream-200 border border-cream-200',
    outline: 'bg-transparent text-accent border border-accent hover:bg-accent hover:text-white',
    ghost: 'bg-transparent text-cream-800 hover:bg-cream-100',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  return (
    <Component
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent/20 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
