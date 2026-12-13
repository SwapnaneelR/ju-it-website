"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { X, Search, Calendar, MapPin, Users, Trophy, Building2 } from "lucide-react";
import type { ExtramuralEvent, EventStatus } from "@/lib/api";

const API_BASE = (process.env["NEXT_PUBLIC_API_URL"] ?? "http://localhost:5000").replace(/\/$/, "");

type StatusFilter = "all" | EventStatus;

const STATUS_META: Record<Exclude<StatusFilter, "all">, { label: string; cls: string }> = {
  upcoming:  { label: "Upcoming",  cls: "bg-cyan-500/10 text-[var(--accent-cyan)] border-cyan-500/20" },
  ongoing:   { label: "Ongoing",   cls: "bg-green-500/10 text-green-300 border-green-500/20" },
  completed: { label: "Completed", cls: "bg-[var(--surface-2)] text-[var(--fg-muted)] border-[var(--line)]" },
  draft:     { label: "Draft",     cls: "bg-amber-500/10 text-amber-300 border-amber-500/20" },
};

const TYPE_COLORS = [
  "bg-blue-500/10 text-blue-300 border-blue-500/20",
  "bg-purple-500/10 text-purple-300 border-purple-500/20",
  "bg-cyan-500/10 text-[var(--accent-cyan)] border-cyan-500/20",
  "bg-orange-500/10 text-orange-300 border-orange-500/20",
  "bg-rose-500/10 text-rose-300 border-rose-500/20",
  "bg-teal-500/10 text-teal-300 border-teal-500/20",
];

function typeColor(t: string): string {
  let h = 0;
  for (const c of t) h = (h * 31 + c.charCodeAt(0)) & 0xffff;
  return TYPE_COLORS[h % TYPE_COLORS.length]!;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatDuration(start: string, end: string) {
  const s = new Date(start);
  const e = new Date(end);
  if (s.toDateString() === e.toDateString()) return formatDate(start);
  const sameMonth = s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear();
  if (sameMonth) {
    return `${s.getDate()} – ${e.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}`;
  }
  return `${formatDate(start)} – ${formatDate(end)}`;
}

function groupByYear(events: ExtramuralEvent[]) {
  const m = new Map<number, ExtramuralEvent[]>();
  for (const e of events) {
    const y = new Date(e.startDate).getFullYear();
    m.set(y, [...(m.get(y) ?? []), e]);
  }
  return [...m.entries()].sort(([a], [b]) => b - a);
}

function YearSection({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry?.isIntersecting) { setShown(true); obs.disconnect(); } },
      { threshold: 0.04, rootMargin: "0px 0px -40px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="mb-20"
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(2.5rem)",
        transition: "opacity 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      {children}
    </div>
  );
}

function StatusBadge({ status }: { status: EventStatus }) {
  const { label, cls } = STATUS_META[status] ?? STATUS_META.completed;
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[0.68rem] font-semibold tracking-wide border ${cls}`}>
      {label}
    </span>
  );
}

function TypeBadge({ type }: { type: string }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[0.68rem] font-semibold tracking-wide border ${typeColor(type)}`}>
      {type}
    </span>
  );
}

function TimelineDot() {
  return (
    <div
      className="w-2.5 h-2.5 rounded-full border-2 border-[var(--bg)] z-10 bg-[var(--accent-cyan)]"
      style={{ animation: "pulseDot 1.8s infinite" }}
    />
  );
}

function EventCard({
  event,
  selected,
  onClick,
}: {
  event: ExtramuralEvent;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`group w-full text-left rounded-2xl border p-5 cursor-pointer transition-all duration-200
        ${selected
          ? "border-[var(--accent-cyan)] bg-[var(--accent-cyan)]/5"
          : "border-[var(--line)] bg-[var(--surface-1)] hover:border-[var(--line-hover)] hover:bg-[var(--surface-2)]"
        }`}
    >
      <div className="flex items-start justify-between gap-2 mb-3 flex-wrap">
        <TypeBadge type={event.type} />
        <StatusBadge status={event.status} />
      </div>
      <h3 className="text-sm font-semibold text-[var(--fg-1)] mb-2 leading-snug">{event.title}</h3>
      <div className="flex items-center gap-1.5 text-xs text-[var(--fg-muted)] mb-1">
        <Calendar className="w-3 h-3 shrink-0" />
        <span>{formatDuration(event.startDate, event.endDate)}</span>
      </div>
      {event.organizer && (
        <div className="flex items-center gap-1.5 text-xs text-[var(--fg-ghost)] mb-1">
          <Building2 className="w-3 h-3 shrink-0" />
          <span className="truncate">{event.organizer}</span>
        </div>
      )}
      {event.achievement && (
        <div className="flex items-center gap-1.5 text-xs text-amber-400/80 mt-1">
          <Trophy className="w-3 h-3 shrink-0" />
          <span className="truncate">{event.achievement}</span>
        </div>
      )}
      <div className="mt-3">
        {selected ? (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)] border border-[var(--accent-cyan)]/30">
            Close ↑
          </span>
        ) : (
          <span className="text-xs font-medium text-[var(--fg-ghost)] group-hover:text-[var(--fg-muted)] transition-colors duration-200">
            View details →
          </span>
        )}
      </div>
    </button>
  );
}

function SidePanel({ event, onClose }: { event: ExtramuralEvent | null; onClose: () => void }) {
  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 bg-black/60 z-30 transition-opacity duration-300 ${
          event ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />
      <aside
        aria-label="Event details"
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[var(--surface-1)] border-l border-[var(--line)] z-40 flex flex-col transition-transform duration-300 ease-out ${
          event ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--line)] shrink-0">
          <span className="text-[0.68rem] font-semibold tracking-widest uppercase text-[var(--fg-muted)]">
            Extramural Event
          </span>
          <button
            onClick={onClose}
            aria-label="Close panel"
            className="p-1.5 rounded-lg cursor-pointer transition-colors hover:bg-[var(--surface-3)] text-[var(--fg-muted)] hover:text-[var(--fg-2)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {event && (
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
            <div className="flex items-center gap-3 flex-wrap">
              <TypeBadge type={event.type} />
              <StatusBadge status={event.status} />
            </div>

            <h2 className="text-xl font-bold text-[var(--fg)] leading-tight">{event.title}</h2>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 text-sm text-[var(--fg-2)]">
                <Calendar className="w-4 h-4 text-[var(--fg-muted)] shrink-0" />
                <span>{formatDuration(event.startDate, event.endDate)}</span>
              </div>
              {event.venue && (
                <div className="flex items-start gap-2.5 text-sm text-[var(--fg-2)]">
                  <MapPin className="w-4 h-4 text-[var(--fg-muted)] shrink-0 mt-px" />
                  <span>{event.venue}</span>
                </div>
              )}
              {event.organizer && (
                <div className="flex items-start gap-2.5 text-sm text-[var(--fg-2)]">
                  <Building2 className="w-4 h-4 text-[var(--fg-muted)] shrink-0 mt-px" />
                  <span>{event.organizer}</span>
                </div>
              )}
            </div>

            {event.achievement && (
              <>
                <div className="h-px bg-[var(--line)]" />
                <div className="rounded-xl bg-amber-500/5 border border-amber-500/20 px-4 py-3 flex items-start gap-3">
                  <Trophy className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[0.68rem] font-semibold tracking-widest uppercase text-amber-400/70 mb-0.5">
                      Achievement
                    </p>
                    <p className="text-sm text-amber-300">{event.achievement}</p>
                  </div>
                </div>
              </>
            )}

            {event.participants && event.participants.length > 0 && (
              <>
                <div className="h-px bg-[var(--line)]" />
                <div>
                  <h4 className="text-[0.68rem] font-semibold tracking-widest uppercase text-[var(--fg-muted)] mb-3 flex items-center gap-2">
                    <Users className="w-3.5 h-3.5" />
                    <span>Participants ({event.participants.length})</span>
                  </h4>
                  <ul className="space-y-2">
                    {event.participants.map((p, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--fg-2)]">
                        <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)]/50 shrink-0 mt-1.5" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}

            {event.description && (
              <>
                <div className="h-px bg-[var(--line)]" />
                <div>
                  <h4 className="text-[0.68rem] font-semibold tracking-widest uppercase text-[var(--fg-muted)] mb-3">
                    About
                  </h4>
                  <p className="text-sm text-[var(--fg-2)] leading-relaxed">{event.description}</p>
                </div>
              </>
            )}
          </div>
        )}
      </aside>
    </>
  );
}

const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: "all",       label: "All" },
  { value: "upcoming",  label: "Upcoming" },
  { value: "ongoing",   label: "Ongoing" },
  { value: "completed", label: "Completed" },
];

export default function ExtramuralEventsPage() {
  const [events, setEvents] = useState<ExtramuralEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(`${API_BASE}/api/events/extramural?limit=100`, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<{ data: ExtramuralEvent[] }>;
      })
      .then((body) => { setEvents(body.data); setLoading(false); })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === "AbortError") return;
        setError("Failed to load events.");
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setSelectedId(null); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return events.filter((e) => {
      const matchStatus = statusFilter === "all" || e.status === statusFilter;
      const matchQ =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.type.toLowerCase().includes(q) ||
        (e.organizer ?? "").toLowerCase().includes(q) ||
        (e.achievement ?? "").toLowerCase().includes(q) ||
        e.participants.some((p) => p.toLowerCase().includes(q));
      return matchStatus && matchQ;
    });
  }, [events, query, statusFilter]);

  const groups = useMemo(() => groupByYear(filtered), [filtered]);

  const selectedEvent = useMemo(
    () => events.find((e) => e.id === selectedId) ?? null,
    [events, selectedId],
  );

  function toggle(id: string) {
    setSelectedId((prev) => (prev === id ? null : id));
  }

  return (
    <main id="main" className="min-h-screen bg-[var(--bg)] pt-24 pb-32">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 mb-12">
        <p
          className="text-[0.68rem] font-bold tracking-widest uppercase text-[var(--accent-cyan)] mb-3"
          style={{ animation: "fadeIn 0.4s ease both" }}
        >
          Dept. of Information Technology
        </p>
        <h1
          className="font-black text-[var(--fg)] mb-4 leading-none tracking-tight"
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4.2rem)",
            animation: "revealUp 0.6s var(--ease-out-soft) both",
          }}
        >
          Extramural Events
        </h1>
        <p
          className="text-[var(--fg-2)] max-w-xl leading-relaxed"
          style={{
            fontSize: "clamp(1rem, 1.25vw, 1.1rem)",
            animation: "revealUp 0.6s 0.1s var(--ease-out-soft) both",
          }}
        >
          Inter-college competitions, external conferences, and events where our students represent the department.
        </p>
      </div>

      {/* Controls */}
      <div
        className="max-w-6xl mx-auto px-6 mb-12 flex flex-col sm:flex-row gap-4 items-start"
        style={{ animation: "fadeIn 0.5s 0.15s ease both" }}
      >
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--fg-muted)] pointer-events-none" />
          <input
            type="text"
            placeholder="Search events, participants…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--surface-1)] border border-[var(--line)] text-sm text-[var(--fg)] placeholder:text-[var(--fg-ghost)] focus:outline-none focus:border-[var(--accent-cyan)]/40 transition-colors"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {STATUS_FILTERS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setStatusFilter(value)}
              className={`px-3 py-2 rounded-lg text-xs font-medium border cursor-pointer transition-all duration-200 ${
                statusFilter === value
                  ? "bg-[var(--accent-cyan)]/10 text-[var(--accent-cyan)] border-[var(--accent-cyan)]/30"
                  : "bg-[var(--surface-1)] text-[var(--fg-muted)] border-[var(--line)] hover:border-[var(--line-hover)] hover:text-[var(--fg-2)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Body */}
      {loading ? (
        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <div className="inline-block w-6 h-6 rounded-full border-2 border-[var(--accent-cyan)] border-t-transparent animate-spin" />
          <p className="mt-4 text-sm text-[var(--fg-muted)]">Loading events…</p>
        </div>
      ) : error ? (
        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <p className="text-sm text-red-400">{error}</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <p className="text-[var(--fg-muted)] text-sm">
            {events.length === 0
              ? "No extramural events have been added yet."
              : "No events match your search."}
          </p>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto px-6">
          {groups.map(([year, yearEvents]) => (
            <YearSection key={year}>
              <div className="flex items-center gap-6 mb-10">
                <h2 className="text-4xl md:text-5xl font-black text-[var(--fg-ghost)] shrink-0 tabular-nums">
                  {year}
                </h2>
                <div className="h-px flex-1 bg-[var(--line-strong)]" />
                <span className="text-xs text-[var(--fg-ghost)] shrink-0">
                  {yearEvents.length} event{yearEvents.length !== 1 ? "s" : ""}
                </span>
              </div>

              {/* Mobile */}
              <div className="md:hidden relative">
                <div
                  className="absolute top-0 bottom-0 left-[11px] w-px"
                  style={{
                    background: "linear-gradient(to bottom, transparent, var(--accent-cyan) 10%, var(--line-strong) 50%, transparent)",
                  }}
                />
                <div className="space-y-6">
                  {yearEvents.map((event) => (
                    <div key={event.id} className="relative flex gap-5">
                      <div className="shrink-0 flex flex-col items-center pt-5">
                        <TimelineDot />
                      </div>
                      <div className="flex-1 min-w-0">
                        <EventCard event={event} selected={selectedId === event.id} onClick={() => toggle(event.id)} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Desktop alternating */}
              <div className="hidden md:block relative">
                <div
                  className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-px"
                  style={{
                    background: "linear-gradient(to bottom, transparent, var(--accent-cyan) 8%, var(--line-strong) 50%, transparent)",
                  }}
                />
                <div className="space-y-10">
                  {yearEvents.map((event, idx) => {
                    const isRight = idx % 2 === 0;
                    return (
                      <div key={event.id} className="relative flex items-start">
                        <div className="w-1/2 pr-10 flex justify-end">
                          {!isRight && (
                            <div className="w-full">
                              <EventCard event={event} selected={selectedId === event.id} onClick={() => toggle(event.id)} />
                            </div>
                          )}
                        </div>
                        <div className="absolute left-1/2 -translate-x-1/2 top-5 flex items-center justify-center">
                          <TimelineDot />
                        </div>
                        <div className="w-1/2 pl-10">
                          {isRight && (
                            <div className="w-full">
                              <EventCard event={event} selected={selectedId === event.id} onClick={() => toggle(event.id)} />
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </YearSection>
          ))}
        </div>
      )}

      <SidePanel event={selectedEvent} onClose={() => setSelectedId(null)} />
    </main>
  );
}
