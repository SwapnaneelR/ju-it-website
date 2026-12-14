"use client";

import { useState, useEffect } from "react";
import { api, type Faculty, type FacultyCategory } from "@/lib/api";
import { ExternalLink, Mail, User } from "lucide-react";

const TABS: { key: FacultyCategory | "all"; label: string }[] = [
  { key: "faculty", label: "Faculty" },
  { key: "staff", label: "Staff" },
  { key: "ex_faculty", label: "Ex-Faculty" },
];

function FacultyCard({ member }: { member: Faculty }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface-1 transition-all duration-200 hover:border-line-hover hover:bg-surface-2">
      {/* Photo — square, shorter */}
      <div className="relative aspect-square overflow-hidden bg-surface-3">
        {member.photo_url ? (
          <img
            src={member.photo_url}
            alt={member.name}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
              const next = e.currentTarget.nextElementSibling as HTMLElement | null;
              if (next) next.style.display = "flex";
            }}
          />
        ) : null}
        <div className={`${member.photo_url ? "hidden" : "flex"} absolute inset-0 items-center justify-center`}>
          <User className="h-14 w-14 text-fg-ghost" />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-4">

        {/* Tags row + name below */}
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-2 py-0.5 font-heading text-[0.6rem] font-semibold uppercase tracking-wider text-accent-cyan">
              {member.designation}
            </span>
            <span className="rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-2 py-0.5 font-heading text-[0.6rem] font-semibold uppercase tracking-wider text-accent-cyan">
              {member.qualification}
            </span>
          </div>
          <h3 className="mt-2 font-heading text-[1.1rem] font-semibold leading-snug text-fg-1">
            {member.name}
          </h3>
        </div>

        {/* Email — prominent */}
        <a
          href={`mailto:${member.email}`}
          className="flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-3 py-2 transition-colors duration-150 hover:border-line-hover hover:bg-surface-3"
        >
          <Mail className="h-3.5 w-3.5 shrink-0 text-accent-cyan" />
          <span className="truncate font-body text-[0.78rem] font-medium text-fg-1">
            {member.email}
          </span>
        </a>

        {/* Links — always shown side by side */}
        <div className="flex gap-2">
          {member.relevant_links.ieee_explore ? (
            <a
              href={member.relevant_links.ieee_explore}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-2 font-heading text-[0.72rem] font-semibold uppercase tracking-wider text-fg-muted transition-colors duration-150 hover:border-accent-cyan/40 hover:bg-accent-cyan/5 hover:text-accent-cyan"
            >
              <ExternalLink className="h-3 w-3 shrink-0" />
              IEEE Xplore
            </a>
          ) : (
            <span className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line/40 bg-surface-2/50 px-3 py-2 font-heading text-[0.72rem] font-semibold uppercase tracking-wider text-fg-ghost/40 select-none">
              <ExternalLink className="h-3 w-3 shrink-0" />
              IEEE Xplore
            </span>
          )}
          {member.relevant_links.dblp ? (
            <a
              href={member.relevant_links.dblp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-2 font-heading text-[0.72rem] font-semibold uppercase tracking-wider text-fg-muted transition-colors duration-150 hover:border-accent-cyan/40 hover:bg-accent-cyan/5 hover:text-accent-cyan"
            >
              <ExternalLink className="h-3 w-3 shrink-0" />
              DBLP
            </a>
          ) : (
            <span className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line/40 bg-surface-2/50 px-3 py-2 font-heading text-[0.72rem] font-semibold uppercase tracking-wider text-fg-ghost/40 select-none">
              <ExternalLink className="h-3 w-3 shrink-0" />
              DBLP
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function SkeletonCard() {
  return (
    <div className="flex flex-col overflow-hidden rounded-[var(--radius-panel)] border border-line bg-surface-1">
      <div className="aspect-square animate-pulse bg-surface-3" />
      <div className="flex flex-col gap-3 p-4">
        <div className="space-y-2">
          <div className="h-4 w-3/4 animate-pulse rounded bg-surface-3" />
          <div className="h-3 w-full animate-pulse rounded bg-surface-3" />
          <div className="h-3 w-4/5 animate-pulse rounded bg-surface-3" />
        </div>
        <div className="h-9 animate-pulse rounded-lg bg-surface-3" />
        <div className="flex gap-2">
          <div className="h-9 flex-1 animate-pulse rounded-lg bg-surface-3" />
          <div className="h-9 flex-1 animate-pulse rounded-lg bg-surface-3" />
        </div>
      </div>
    </div>
  );
}

export default function FacultyPage() {
  const [activeTab, setActiveTab] = useState<FacultyCategory>("faculty");
  const [members, setMembers] = useState<Faculty[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    api.faculty
      .list(activeTab)
      .then((res) => setMembers(res.data))
      .catch(() => setError("Could not load faculty. Please try again."))
      .finally(() => setLoading(false));
  }, [activeTab]);

  return (
    <main id="main" className="min-h-[70svh] pt-(--nav-h)">
      <div className="mx-auto max-w-page px-(--gutter) py-[clamp(3rem,8vh,6rem)]">
        <header className="mb-10 border-b border-line pb-6">
          <p className="mb-3 font-heading text-eyebrow font-semibold uppercase tracking-[0.2em] text-fg-muted">
            Department of Information Technology
          </p>
          <h1 className="font-heading text-h1 font-light uppercase">Faculty &amp; Staff</h1>
          <p className="mt-3 max-w-2xl font-body text-lead font-light text-fg-2">
            Meet the faculty, staff, and former members of the department.
          </p>
        </header>

        {/* Tabs */}
        <div className="mb-8 flex gap-1 rounded-lg border border-line bg-surface-1 p-1 w-fit">
          {TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as FacultyCategory)}
              className={`rounded-md px-5 py-2 font-heading text-[0.78rem] font-semibold uppercase tracking-wider transition-colors ${
                activeTab === key
                  ? "bg-accent-cyan text-bg"
                  : "text-fg-muted hover:text-fg-1"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {error && (
          <p className="mb-6 rounded-lg border border-accent-red/20 bg-accent-red/5 px-4 py-3 text-small text-accent-red-soft">
            {error}
          </p>
        )}

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : members.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-body text-small text-fg-ghost">
              No {TABS.find((t) => t.key === activeTab)?.label.toLowerCase()} members listed yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {members.map((member) => (
              <FacultyCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
