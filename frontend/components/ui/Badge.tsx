import { cn } from "@/lib/cn";

type BadgeTone = "default" | "highlight" | "status";

const toneClasses: Record<BadgeTone, string> = {
  default:
    "border border-line-strong bg-surface-4 px-3 py-1.5 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-fg-muted",
  highlight:
    "bg-contrast px-3.5 py-1.5 font-heading text-[0.72rem] font-bold uppercase tracking-[0.1em] text-contrast-fg shadow-[0_0_20px_rgba(255,255,255,.25)]",
  status:
    "inline-flex items-center gap-2 border border-line-strong bg-surface-4 px-3 py-1.5 font-heading text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-accent-green",
};

export function Badge({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span className={cn(toneClasses[tone], className)}>
      {tone === "status" && (
        <span
          aria-hidden="true"
          className="size-1.5 animate-pulse-dot rounded-full bg-accent-green"
        />
      )}
      {children}
    </span>
  );
}
