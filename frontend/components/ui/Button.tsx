import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "skew" | "text-link";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "inline-flex min-h-11 items-center justify-center gap-2.5 border border-contrast bg-contrast px-6 py-3.5 font-heading text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-contrast-fg transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-accent-red hover:bg-accent-red hover:text-white hover:shadow-[0_8px_24px_rgba(255,0,0,.35)]",
  skew: "group inline-flex min-h-11 -skew-x-[15deg] items-center justify-center bg-contrast px-[clamp(2rem,4vw,4rem)] py-4 font-heading text-[clamp(1rem,2vw,1.75rem)] font-bold uppercase tracking-[0.1em] text-contrast-fg shadow-[0_4px_8px_rgba(255,255,255,.2)] transition-all duration-300 ease-out-expo hover:scale-105 hover:bg-contrast/90 hover:shadow-[0_6px_12px_rgba(255,255,255,.4)]",
  "text-link":
    "group inline-flex items-center gap-1.5 font-heading text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-fg underline decoration-1 underline-offset-4 transition-colors hover:text-fg-2",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
}) {
  return (
    <Link href={href} className={cn(variantClasses[variant], className)}>
      {variant === "skew" ? (
        <span className="skew-x-[15deg]">{children}</span>
      ) : (
        children
      )}
      {variant === "text-link" && (
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-200 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        >
          ↗
        </span>
      )}
    </Link>
  );
}
