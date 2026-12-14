import Link from "next/link";
import { importantLinks, type ImportantLink } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const stagger = [0, 80, 160] as const;

function ImportantLinkButton({ item }: { item: ImportantLink }) {
  const buttonClasses =
    "group flex h-full min-h-11 w-full items-center justify-between gap-4 border border-line-strong bg-surface-3 px-5 py-3.5 font-heading text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-fg transition-all duration-700 ease-out-expo hover:-translate-y-0.5 hover:border-contrast hover:bg-contrast hover:text-contrast-fg hover:shadow-[0_4px_16px_rgba(255,255,255,.15)]";

  const content = (
    <>
      <span>{item.title}</span>
      <span
        aria-hidden="true"
        className="shrink-0 transition-transform duration-700 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      >
        ↗
      </span>
    </>
  );

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={item.href} className={buttonClasses}>
      {content}
    </Link>
  );
}

export function ImportantLinks() {
  return (
    <section
      id="important-links"
      className="border-b border-line-section py-[clamp(1rem,4vh,2rem)]"
    >
      <div className="mx-auto grid max-w-page gap-8 px-[var(--gutter)] lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-[4vw]">
        <SectionHeader
          eyebrow="Quick access"
          title="Important links"
          className="mb-0 border-b-0 pb-0"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:border-l lg:border-line lg:pl-[3vw]">
          {importantLinks.map((item, index) => (
            <Reveal key={item.id} delay={stagger[index] ?? 0} className="h-full">
              <ImportantLinkButton item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
