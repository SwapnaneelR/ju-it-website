import { cn } from "@/lib/cn";

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6",
        className,
      )}
    >
      <div>
        <p className="mb-3 font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-fg-muted">
          {eyebrow}
        </p>
        <h2 className="font-heading text-h2 font-light uppercase">{title}</h2>
        {description && (
          <p className="mt-3 font-body text-small text-fg-3">{description}</p>
        )}
      </div>
      {action}
    </header>
  );
}
