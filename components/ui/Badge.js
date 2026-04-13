import { cn } from "@/lib/utils";

export default function Badge({ className, variant = 'default', children, ...props }) {
  const variants = {
    default: 'bg-cream-100 text-cream-800 border-cream-200',
    accent: 'bg-accent/10 text-accent border-accent/20',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    warning: 'bg-amber-50 text-amber-700 border-amber-100',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold border',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
