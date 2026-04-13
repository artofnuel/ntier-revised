import { cn } from "@/lib/utils";

export default function StatusPill({ status }) {
  const isPublished = status === 'published';
  
  return (
    <div className="flex items-center gap-1.5">
      <div className={cn(
        "w-2 h-2 rounded-full",
        isPublished ? "bg-emerald-500" : "bg-amber-500"
      )} />
      <span className="text-[11px] font-medium uppercase tracking-wider text-cream-800">
        {status}
      </span>
    </div>
  );
}
