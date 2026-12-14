"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { api, type Faculty, type FacultyCategory } from "@/lib/api";
import { Mail, User, ArrowUpRight } from "lucide-react";

const TABS: { key: FacultyCategory | "all"; label: string }[] = [
  { key: "faculty", label: "Faculty" },
  { key: "staff", label: "Staff" },
  { key: "ex_faculty", label: "Ex-Faculty" },
];

function FacultyCard({ member }: { member: Faculty }) {
  const { google_scholar, ieee_explore, dblp } = member.relevant_links;
  const links = [
    { label: "Google Scholar", href: google_scholar, icon: "/icons/google-scholar.png" },
    { label: "IEEE Xplore", href: ieee_explore, icon: "/icons/ieee-xplore.png" },
    { label: "DBLP", href: dblp, icon: "/icons/dblp.png" },
  ].filter((link): link is { label: string; href: string; icon: string } => Boolean(link.href));

  return (
    <article className="group flex flex-col overflow-hidden border border-line bg-surface-1 transition duration-300 hover:-translate-y-1 hover:border-line-hover hover:shadow-[0_12px_32px_rgba(0,0,0,.7)]">
      <div className="relative aspect-square overflow-hidden border-b border-line bg-bg">
        <div className="absolute inset-0 flex items-center justify-center">
          <User aria-hidden="true" className="size-13 text-fg-ghost" />
        </div>
        {member.photo_url && (
          <img
            src={member.photo_url}
            alt={member.name}
            loading="lazy"
            // Google Drive answers 429 to image requests that carry a referrer.
            referrerPolicy="no-referrer"
            className="relative h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h2 className="font-heading text-[1.35rem] font-light tracking-[0.02em] text-fg">
          {member.name}
        </h2>
        {member.designation && (
          <p className="mt-1.5 text-[0.78rem] uppercase tracking-wide text-fg-muted">
            {member.designation}
          </p>
        )}
        {member.qualification && (
          <p className="mt-2 font-body text-small text-fg-3">{member.qualification}</p>
        )}

        {member.email && (
          <a
            href={`mailto:${member.email}`}
            className="mt-3 flex min-h-11 items-center gap-2 font-body text-small text-fg-1 hover:text-accent-red-soft"
          >
            <Mail aria-hidden="true" className="size-4 shrink-0 text-accent-cyan" />
            <span className="truncate">{member.email}</span>
          </a>
        )}

        <div className="mt-auto space-y-2.5 border-t border-line-faint pt-3">
          {member.category === "faculty" && (
            <Link
              href={`/faculty/${member.id}`}
              className="group flex w-full items-center justify-between border border-line bg-surface-2 px-3.5 py-2.5 transition-colors hover:border-line-hover hover:bg-surface-3"
            >
              <span className="font-heading text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-fg-2 group-hover:text-fg">
                View Profile
              </span>
              <ArrowUpRight aria-hidden="true" className="size-3.5 text-fg-ghost transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg-2" />
            </Link>
          )}

          {links.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on ${link.label}`}
                    title={link.label}
                    className="flex h-9 min-w-9 items-center justify-center border border-line-strong bg-bg transition hover:-translate-y-0.5 hover:border-line-hover hover:bg-surface-3"
                  >
                    <img src={link.icon} alt="" className="mx-2 h-5 w-auto" />
                  </a>
                </li>
              ))}
            </ul>
            )}
          </div>
        </div>
    </article>
  );
}

function SkeletonCard() {
  return (
    <div className="flex flex-col overflow-hidden border border-line bg-surface-1">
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
        <div className="mb-8 inline-flex max-w-full overflow-x-auto border border-line bg-surface-1">
          {TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as FacultyCategory)}
              aria-pressed={activeTab === key}
              className={`min-h-11 whitespace-nowrap border-r border-line px-5 font-heading text-[0.75rem] font-medium uppercase tracking-[0.12em] transition-colors last:border-r-0 ${
                activeTab === key
                  ? "bg-fg font-semibold text-bg"
                  : "text-fg-muted hover:bg-surface-3 hover:text-fg-1"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {error && (
          <p className="mb-6 border border-accent-red/20 bg-accent-red/5 px-4 py-3 text-small text-accent-red-soft">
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
