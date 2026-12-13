import { cacheLife } from "next/cache";
import { fetchNotices } from "@/lib/api";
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

function isNew(createdAt: string): boolean {
  return Date.now() - new Date(createdAt).getTime() < 7 * 24 * 60 * 60 * 1000;
}

export async function Announcements() {
  "use cache";
  cacheLife("minutes");

  let notices: Awaited<ReturnType<typeof fetchNotices>>["data"] = [];

  try {
    const res = await fetchNotices({ limit: 4 });
    notices = res.data;
  } catch {
    // backend unreachable — render empty section gracefully
  }

  return (
    <section
      id="announcements"
      className="border-b border-line-section py-[clamp(3rem,8vh,6rem)]"
    >
      <div className="mx-auto max-w-page px-[var(--gutter)]">
        <SectionHeader
          eyebrow="Latest updates"
          title="Announcements"
          action={
            <Button href="/notices" variant="text-link">
              All notices
            </Button>
          }
        />

        <div className="border-t border-line">
          {notices.length === 0 ? (
            <p className="py-10 font-body text-small text-fg-ghost">
              No notices at the moment.
            </p>
          ) : (
            notices.map((notice, index) => (
              <Reveal
                key={notice.id}
                delay={([0, 80, 160, 240] as const)[index] ?? 0}
              >
                <article className="group grid gap-4 border-b border-line py-6 md:grid-cols-[8rem_1fr_auto] md:items-center md:gap-8">
                  <time
                    dateTime={notice.created_at}
                    className="font-heading text-small font-medium uppercase tracking-[0.12em] text-fg-muted"
                  >
                    {dateFormatter.format(new Date(notice.created_at))}
                  </time>

                  <div>
                    <h3 className="font-heading text-h3 font-light transition-colors duration-200 group-hover:text-accent-cyan">
                      {notice.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <Badge>{notice.category}</Badge>
                      {isNew(notice.created_at) && (
                        <Badge tone="highlight">New</Badge>
                      )}
                    </div>
                  </div>

                  <Button
                    href="/notices"
                    variant="text-link"
                    className="justify-self-start md:justify-self-end"
                  >
                    Read notice
                  </Button>
                </article>
              </Reveal>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
