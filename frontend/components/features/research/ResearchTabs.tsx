"use client";

import { useState } from "react";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { PUBLICATIONS, PATENTS, SPONSORED_PROJECTS } from "@/config/research";
import type { Publication, Patent, SponsoredProject } from "@/config/research";

type Tab = "publications" | "patents" | "sponsored";

const TABS: { key: Tab; label: string; count: number }[] = [
  { key: "publications",  label: "Publications",       count: PUBLICATIONS.length },
  { key: "patents",       label: "Patents",             count: PATENTS.length },
  { key: "sponsored",     label: "Sponsored Projects",  count: SPONSORED_PROJECTS.length },
];

function PublicationCard({ pub }: { pub: Publication }) {
  return (
    <article className="group border-b border-line py-6 last:border-b-0">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-block rounded px-2 py-0.5 font-heading text-[0.62rem] font-semibold uppercase tracking-[0.1em]",
                pub.type === "journal"
                  ? "bg-accent-cyan/10 text-accent-cyan"
                  : "bg-fg-ghost/10 text-fg-muted",
              )}
            >
              {pub.type === "journal" ? "Journal" : "Conference"}
            </span>
            <span className="font-heading text-[0.72rem] font-medium uppercase tracking-wider text-fg-ghost">
              {pub.year}
            </span>
          </div>
          <h3 className="font-heading text-[0.95rem] font-semibold leading-snug text-fg transition-colors group-hover:text-accent-cyan">
            {pub.title}
          </h3>
          <p className="mt-1 font-body text-small text-fg-3">{pub.authors}</p>
          <p className="mt-0.5 font-body text-[0.78rem] italic text-fg-muted">
            {pub.venue}
          </p>
        </div>
        {pub.doi && (
          <a
            href={pub.doi}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View publication"
            className="shrink-0 flex size-9 items-center justify-center border border-line text-fg-ghost transition-all hover:border-line-strong hover:bg-surface-2 hover:text-fg"
          >
            <ArrowUpRight className="size-4" strokeWidth={1.5} />
          </a>
        )}
      </div>
    </article>
  );
}

function PatentCard({ patent }: { patent: Patent }) {
  const statusStyles: Record<Patent["status"], string> = {
    granted:   "bg-green-500/10 text-green-400",
    published: "bg-accent-cyan/10 text-accent-cyan",
    filed:     "bg-fg-ghost/10 text-fg-muted",
  };

  return (
    <article className="group border-b border-line py-6 last:border-b-0">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-block rounded px-2 py-0.5 font-heading text-[0.62rem] font-semibold uppercase tracking-[0.1em]",
                statusStyles[patent.status],
              )}
            >
              {patent.status.charAt(0).toUpperCase() + patent.status.slice(1)}
            </span>
            <span className="font-heading text-[0.72rem] font-medium uppercase tracking-wider text-fg-ghost">
              {patent.year} · {patent.country}
            </span>
          </div>
          <h3 className="font-heading text-[0.95rem] font-semibold leading-snug text-fg">
            {patent.title}
          </h3>
          <p className="mt-1 font-body text-small text-fg-3">
            {patent.inventors}
          </p>
          <p className="mt-0.5 font-heading text-[0.72rem] font-medium uppercase tracking-wider text-fg-muted">
            {patent.patentNumber}
          </p>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: SponsoredProject }) {
  return (
    <article className="group border border-line bg-surface-1 p-6 transition-colors hover:border-line-hover hover:bg-surface-2">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span
          className={cn(
            "inline-block rounded px-2 py-0.5 font-heading text-[0.62rem] font-semibold uppercase tracking-[0.1em]",
            project.status === "ongoing"
              ? "bg-accent-cyan/10 text-accent-cyan"
              : "bg-fg-ghost/10 text-fg-muted",
          )}
        >
          {project.status === "ongoing" ? "Ongoing" : "Completed"}
        </span>
        <span className="font-heading text-[0.72rem] font-medium uppercase tracking-wider text-fg-ghost">
          {project.duration}
        </span>
      </div>
      <h3 className="font-heading text-[0.95rem] font-semibold leading-snug text-fg transition-colors group-hover:text-accent-cyan">
        {project.title}
      </h3>
      <div className="mt-3 grid gap-1 sm:grid-cols-2">
        <div>
          <span className="font-heading text-[0.65rem] font-semibold uppercase tracking-widest text-fg-ghost">
            PI
          </span>
          <p className="mt-0.5 font-body text-small text-fg-2">{project.pi}</p>
        </div>
        <div>
          <span className="font-heading text-[0.65rem] font-semibold uppercase tracking-widest text-fg-ghost">
            Funding Agency
          </span>
          <p className="mt-0.5 font-body text-small text-fg-2">{project.agency}</p>
        </div>
        <div>
          <span className="font-heading text-[0.65rem] font-semibold uppercase tracking-widest text-fg-ghost">
            Amount
          </span>
          <p className="mt-0.5 font-heading text-[0.9rem] font-semibold text-fg">
            {project.amount}
          </p>
        </div>
      </div>
    </article>
  );
}

export function ResearchTabs() {
  const [active, setActive] = useState<Tab>("publications");

  return (
    <div>
      {/* Tab bar */}
      <div
        role="tablist"
        aria-label="Research categories"
        className="mb-8 flex gap-1 rounded-lg border border-line bg-surface-1 p-1 w-fit flex-wrap"
      >
        {TABS.map(({ key, label, count }) => (
          <button
            key={key}
            role="tab"
            type="button"
            aria-selected={active === key}
            aria-controls={`panel-${key}`}
            id={`tab-${key}`}
            onClick={() => setActive(key)}
            className={cn(
              "rounded-md px-5 py-2 font-heading text-[0.78rem] font-semibold uppercase tracking-wider transition-colors",
              active === key
                ? "bg-accent-cyan text-bg"
                : "text-fg-muted hover:text-fg",
            )}
          >
            {label}
            <span
              className={cn(
                "ml-2 rounded-full px-1.5 py-0.5 font-heading text-[0.62rem] font-bold",
                active === key
                  ? "bg-bg/20 text-bg"
                  : "bg-surface-3 text-fg-ghost",
              )}
            >
              {count}
            </span>
          </button>
        ))}
      </div>

      {/* Publications */}
      <div
        role="tabpanel"
        id="panel-publications"
        aria-labelledby="tab-publications"
        hidden={active !== "publications"}
      >
        <div>
          {PUBLICATIONS.map((pub) => (
            <PublicationCard key={pub.id} pub={pub} />
          ))}
        </div>
      </div>

      {/* Patents */}
      <div
        role="tabpanel"
        id="panel-patents"
        aria-labelledby="tab-patents"
        hidden={active !== "patents"}
      >
        <div>
          {PATENTS.map((patent) => (
            <PatentCard key={patent.id} patent={patent} />
          ))}
        </div>
      </div>

      {/* Sponsored Projects */}
      <div
        role="tabpanel"
        id="panel-sponsored"
        aria-labelledby="tab-sponsored"
        hidden={active !== "sponsored"}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {SPONSORED_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
