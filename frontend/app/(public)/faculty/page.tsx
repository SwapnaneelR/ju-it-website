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
    <article className="flex gap-5 rounded-[var(--radius-panel)] border border-line bg-surface-1 p-5 transition-colors hover:border-line-hover hover:bg-surface-2">
      <div className="shrink-0">
        {member.photo_url ? (
          <img
            src={member.photo_url}
            alt={member.name}
            className="h-20 w-20 rounded-lg object-cover ring-1 ring-line"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
              const next = e.currentTarget.nextElementSibling as HTMLElement | null;
              if (next) next.style.display = "flex";
            }}
          />
        ) : null}
        <div
          className={`${member.photo_url ? "hidden" : "flex"} h-20 w-20 items-center justify-center rounded-lg bg-surface-3 ring-1 ring-line`}
        >
          <User className="h-8 w-8 text-fg-ghost" />
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-[1rem] font-semibold text-fg-1 leading-snug">
          {member.name}
        </h3>
        <p className="mt-0.5 font-body text-small text-accent-cyan">{member.designation}</p>
        <p className="mt-1 font-body text-small text-fg-muted leading-relaxed">
          {member.qualification}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${member.email}`}
            className="flex items-center gap-1.5 font-body text-[0.72rem] text-fg-ghost transition-colors hover:text-fg-1"
          >
            <Mail className="h-3 w-3 shrink-0" />
            <span className="truncate max-w-[180px]">{member.email}</span>
          </a>

          {member.relevant_links.ieee_explore && (
            <a
              href={member.relevant_links.ieee_explore}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 font-heading text-[0.65rem] font-semibold uppercase tracking-wider text-fg-ghost transition-colors hover:text-fg-1"
            >
              <ExternalLink className="h-3 w-3" />
              IEEE Xplore
            </a>
          )}
          {member.relevant_links.dblp && (
            <a
              href={member.relevant_links.dblp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 font-heading text-[0.65rem] font-semibold uppercase tracking-wider text-fg-ghost transition-colors hover:text-fg-1"
            >
              <ExternalLink className="h-3 w-3" />
              DBLP
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function SkeletonCard() {
  return (
    <div className="flex gap-5 rounded-[var(--radius-panel)] border border-line bg-surface-1 p-5">
      <div className="h-20 w-20 shrink-0 animate-pulse rounded-lg bg-surface-3" />
      <div className="flex-1 space-y-2 pt-1">
        <div className="h-4 w-40 animate-pulse rounded bg-surface-3" />
        <div className="h-3 w-28 animate-pulse rounded bg-surface-3" />
        <div className="h-3 w-56 animate-pulse rounded bg-surface-3" />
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
          <div className="grid gap-4 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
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
          <div className="grid gap-4 sm:grid-cols-2">
            {members.map((member) => (
              <FacultyCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
