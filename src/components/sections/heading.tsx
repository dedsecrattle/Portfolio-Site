import { cn } from "@/lib/utils";

// Section header: numbered colour block + uppercase title + heavy rule.
export function SectionHeading({
  n,
  title,
  color = "bg-brand",
  className,
}: {
  n: string;
  title: string;
  color?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-10 flex items-center gap-2 sm:min-h-[88px] sm:gap-4", className)}>
      <span
        className={cn(
          "flex size-11 shrink-0 items-center justify-center border-2 border-ink font-mono text-base font-bold text-on-accent shadow-nb",
          color,
        )}
      >
        {n}
      </span>
      <h2 className="min-w-0 break-words text-[clamp(1.15rem,5.4vw,1.875rem)] font-bold uppercase tracking-tight sm:text-4xl">{title}</h2>
      <span className="h-[3px] flex-1 bg-ink" aria-hidden />
      <canvas
        aria-hidden
        data-section-art={n}
        width={256}
        height={256}
        className="-my-3 hidden size-16 shrink-0 data-[ready]:block sm:size-28"
      />
    </div>
  );
}
