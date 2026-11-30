import { announcements } from "@/content/home";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const eyebrow = "Latest updates";
const title = "Announcements";
const viewAllLabel = "All notices";
const viewAllHref = "/notices";
const readLabel = "Read notice";

export function Announcements() {
  return (
    <section
      id="announcements"
      className="border-b border-line-section py-[clamp(3rem,8vh,6rem)]"
    >
      <div className="mx-auto max-w-page px-[var(--gutter)]">
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          action={
            <Button href={viewAllHref} variant="text-link">
              {viewAllLabel}
            </Button>
          }
        />

        <div className="border-t border-line">
          {announcements.map((item, index) => (
            <Reveal
              key={item.id}
              delay={([0, 80, 160, 240] as const)[index] ?? 0}
            >
              <article className="group grid gap-4 border-b border-line py-6 md:grid-cols-[8rem_1fr_auto] md:items-center md:gap-8">
                <time
                  dateTime={item.date}
                  className="font-heading text-small font-medium uppercase tracking-[0.12em] text-fg-muted"
                >
                  {dateFormatter.format(new Date(item.date))}
                </time>

                <div>
                  <h3 className="font-heading text-h3 font-light transition-colors duration-200 group-hover:text-accent-cyan">
                    {item.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <Badge>{item.category}</Badge>
                    {item.isNew && <Badge tone="highlight">New</Badge>}
                  </div>
                </div>

                <Button
                  href={item.href}
                  variant="text-link"
                  className="justify-self-start md:justify-self-end"
                >
                  {readLabel}
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
