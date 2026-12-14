"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Building2, Calendar, MapPin, Search, User, X } from "lucide-react";
import type { DepartmentalEvent, EventStatus } from "@/lib/api";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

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
    day: "numeric", month: "long", year: "numeric",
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

function groupByYear(events: DepartmentalEvent[]) {
  const m = new Map<number, DepartmentalEvent[]>();
  for (const e of events) {
    const y = new Date(e.startDate).getFullYear();
    m.set(y, [...(m.get(y) ?? []), e]);
  }
  return [...m.entries()].sort(([a], [b]) => b - a);
}

function YearSection({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -40px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [shown]);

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
    <span className={`inline-flex items-center border px-2 py-1 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.08em] ${cls}`}>
      {label}
    </span>
  );
}

function TypeBadge({ type }: { type: string }) {
  return (
    <span className={`inline-flex items-center border px-2 py-1 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.08em] ${typeColor(type)}`}>
      {type}
    </span>
  );
}

function TimelineDot() {
  return (
    <div
      className="z-10 h-2.5 w-2.5 border-2 border-[var(--bg)] bg-[var(--accent-cyan)]"
      style={{ animation: "pulseDot 1.8s infinite" }}
    />
  );
}

function EventCard({
  event,
  selected,
  onClick,
}: {
  event: DepartmentalEvent;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`group w-full cursor-pointer overflow-hidden border bg-surface-1 text-left transition duration-300 ease-out-expo
        ${selected
          ? "border-accent-cyan"
          : "border-line hover:-translate-y-1 hover:border-line-hover hover:shadow-[0_12px_32px_rgba(0,0,0,0.7)]"
        }`}
    >
      {event.coverImage ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-surface-3">
          <Image
            src={event.coverImage}
            alt={event.title}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover brightness-[0.76] contrast-[1.08] saturate-[0.82] transition duration-[350ms] ease-out-expo group-hover:scale-[1.02] group-hover:brightness-[0.9] group-hover:contrast-[1.12] group-hover:saturate-100"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        </div>
      ) : null}
      <div className="p-5">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
          <TypeBadge type={event.type} />
          <StatusBadge status={event.status} />
        </div>
        <h3 className="mb-3 font-heading text-[1.05rem] font-semibold leading-snug tracking-[-0.01em] text-fg">
          {event.title}
        </h3>
        <div className="mb-1.5 flex items-center gap-2 font-body text-small text-fg-muted">
          <Calendar className="h-3.5 w-3.5 shrink-0 text-fg-muted" />
          <span>{formatDuration(event.startDate, event.endDate)}</span>
        </div>
        {event.sponsor && (
          <div className="mb-1.5 flex items-center gap-2 font-body text-small text-fg-muted">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-fg-muted" />
            <span className="truncate">{event.sponsor}</span>
          </div>
        )}
        {event.coordinator && (
          <div className="flex items-center gap-2 font-body text-small text-fg-muted">
            <User className="h-3.5 w-3.5 shrink-0 text-fg-muted" />
            <span className="truncate">{event.coordinator}</span>
          </div>
        )}
        <div className="mt-4 border-t border-line-faint pt-3">
          <span
            className={`inline-flex items-center gap-2 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-200 ${
              selected ? "text-accent-cyan" : "text-fg-muted group-hover:text-fg"
            }`}
          >
            {selected ? "Close" : "View details"}
            <span aria-hidden="true">{selected ? "↑" : "↗"}</span>
          </span>
        </div>
      </div>
    </button>
  );
}

function SidePanel({ event, onClose }: { event: DepartmentalEvent | null; onClose: () => void }) {
  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-black/70 transition-opacity duration-300 ${
          event ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        aria-label="Event details"
        aria-hidden={!event}
        className={`fixed top-0 right-0 z-40 flex h-full w-full max-w-md flex-col border-l border-line bg-surface-1 transition-transform duration-300 ease-out-expo ${
          event ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <span className="font-heading text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-fg-muted">
            Departmental Event
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="inline-flex h-11 w-11 items-center justify-center border border-line bg-surface-2 text-fg-muted transition-colors duration-200 hover:border-line-hover hover:bg-surface-3 hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {event && (
          <div className="flex-1 overflow-y-auto">
            {event.coverImage ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-surface-3">
                <Image
                  src={event.coverImage}
                  alt={event.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 28rem"
                  className="object-cover brightness-[0.72] contrast-[1.08] saturate-[0.8]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              </div>
            ) : null}
            <div className="space-y-6 px-6 py-6">
              <div className="flex flex-wrap items-center gap-3">
                <TypeBadge type={event.type} />
                <StatusBadge status={event.status} />
              </div>

              <h2 className="font-heading text-[1.75rem] font-light leading-tight tracking-[-0.01em] text-fg">
                {event.title}
              </h2>

              <div className="space-y-3">
                <div className="flex items-center gap-3 font-body text-body text-fg-2">
                  <Calendar className="h-4 w-4 shrink-0 text-fg-muted" />
                  <span>{formatDuration(event.startDate, event.endDate)}</span>
                </div>
                {event.venue && (
                  <div className="flex items-start gap-3 font-body text-body text-fg-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-fg-muted" />
                    <span>{event.venue}</span>
                  </div>
                )}
              </div>

              {(event.sponsor || event.coordinator) && (
                <>
                  <div className="h-px bg-line" />
                  <div className="space-y-4">
                    {event.sponsor && (
                      <div>
                        <p className="mb-2 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-fg-muted">
                          Sponsor
                        </p>
                        <div className="flex items-center gap-3 font-body text-body text-fg-2">
                          <Building2 className="h-4 w-4 shrink-0 text-fg-muted" />
                          <span>{event.sponsor}</span>
                        </div>
                      </div>
                    )}
                    {event.coordinator && (
                      <div>
                        <p className="mb-2 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-fg-muted">
                          Coordinator
                        </p>
                        <div className="flex items-center gap-3 font-body text-body text-fg-2">
                          <User className="h-4 w-4 shrink-0 text-fg-muted" />
                          <span>{event.coordinator}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {event.description && (
                <>
                  <div className="h-px bg-line" />
                  <div>
                    <h3 className="mb-3 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-fg-muted">
                      About
                    </h3>
                    <p className="font-body text-body leading-relaxed text-fg-2">{event.description}</p>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

function YearGroup({
  year,
  yearEvents,
  selectedId,
  toggle,
}: {
  year: number;
  yearEvents: DepartmentalEvent[];
  selectedId: string | null;
  toggle: (id: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const fillMobileRef = useRef<HTMLSpanElement>(null);
  const fillDesktopRef = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) { setShown(true); return; }
    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.6;
      const box = el.getBoundingClientRect();

      if (box.top < window.innerHeight * 0.95) setShown(true);

      const progress = Math.min(1, Math.max(0, (marker - box.top) / (box.height || 1)));
      if (fillMobileRef.current) fillMobileRef.current.style.transform = `scaleY(${progress})`;
      if (fillDesktopRef.current) fillDesktopRef.current.style.transform = `scaleY(${progress})`;

      for (const item of el.querySelectorAll<HTMLElement>("[data-event-row]")) {
        item.dataset.passed = String(item.getBoundingClientRect().top + 32 < marker);
      }
    };

    const queue = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="mb-20"
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(2.5rem)",
        transition: "opacity 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      <div className="flex items-center gap-6 mb-10">
        <h2 className="text-4xl md:text-5xl font-black text-[var(--fg-ghost)] shrink-0 tabular-nums">{year}</h2>
        <div className="h-px flex-1 bg-[var(--line-strong)]" />
        <span className="text-xs text-[var(--fg-ghost)] shrink-0">
          {yearEvents.length} event{yearEvents.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Mobile */}
      <div className="md:hidden relative">
        <div className="absolute top-0 bottom-0 left-[7px] w-px bg-[var(--line-strong)]">
          <span
            ref={fillMobileRef}
            className="block h-full w-full origin-top bg-[var(--accent-cyan)] [transform:scaleY(0)]"
          />
        </div>
        <div className="space-y-6">
          {yearEvents.map((event) => (
            <div key={event.id} data-event-row="1" className="group relative flex gap-5">
              <div className="shrink-0 flex flex-col items-center pt-5">
                <span className="size-[15px] rounded-full border border-[var(--line-hover)] bg-[var(--bg)] z-10 transition-all duration-500 group-data-[passed=true]:border-[var(--accent-cyan)] group-data-[passed=true]:bg-[var(--accent-cyan)] group-data-[passed=true]:shadow-[0_0_0_5px_rgba(0,229,255,0.15)]" />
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
        <div className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-px bg-[var(--line-strong)]">
          <span
            ref={fillDesktopRef}
            className="block h-full w-full origin-top bg-[var(--accent-cyan)] [transform:scaleY(0)]"
          />
        </div>
        <div className="space-y-10">
          {yearEvents.map((event, idx) => {
            const isRight = idx % 2 === 0;
            return (
              <div key={event.id} data-event-row="1" className="group relative flex items-start">
                <div className="w-1/2 pr-10 flex justify-end">
                  {!isRight && (
                    <div className="w-full">
                      <EventCard event={event} selected={selectedId === event.id} onClick={() => toggle(event.id)} />
                    </div>
                  )}
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 top-5 z-10">
                  <span className="block size-[15px] rounded-full border border-[var(--line-hover)] bg-[var(--bg)] transition-all duration-500 group-data-[passed=true]:border-[var(--accent-cyan)] group-data-[passed=true]:bg-[var(--accent-cyan)] group-data-[passed=true]:shadow-[0_0_0_5px_rgba(0,229,255,0.15)]" />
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
    </div>
  );
}

const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: "all",       label: "All" },
  { value: "upcoming",  label: "Upcoming" },
  { value: "ongoing",   label: "Ongoing" },
  { value: "completed", label: "Completed" },
];

export default function DepartmentalEventsPage() {
  const [events, setEvents] = useState<DepartmentalEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_BASE}/api/events/departmental?limit=100`, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<{ data: DepartmentalEvent[] }>;
      })
      .then((body) => {
        setEvents(body.data);
        setLoading(false);
      })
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
        (e.sponsor ?? "").toLowerCase().includes(q) ||
        (e.coordinator ?? "").toLowerCase().includes(q);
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
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <SectionHeader
            eyebrow="Department Programs"
            title="Departmental Events"
            description="Workshops, seminars, and faculty development programs organized by the department."
          />
        </Reveal>
      </div>

      {/* Controls */}
      <div
        className="mx-auto mb-12 flex max-w-6xl flex-col items-start gap-4 px-6 sm:flex-row"
        style={{ animation: "fadeIn 0.5s 0.15s ease both" }}
      >
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" />
          <input
            type="text"
            aria-label="Search events"
            placeholder="Search events…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full border border-line bg-surface-1 py-3 pl-10 pr-4 font-body text-small text-fg placeholder:text-fg-ghost transition-colors duration-200 focus:border-accent-cyan focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Status filter">
          {STATUS_FILTERS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={statusFilter === value}
              onClick={() => setStatusFilter(value)}
              className={`cursor-pointer border px-3 py-3 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-200 ${
                statusFilter === value
                  ? "border-accent-cyan bg-surface-4 text-accent-cyan"
                  : "border-line bg-surface-1 text-fg-muted hover:border-line-hover hover:bg-surface-2 hover:text-fg"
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
              ? "No departmental events have been added yet."
              : "No events match your search."}
          </p>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto px-6">
          {groups.map(([year, yearEvents]) => (
            <YearSection key={year}>
              <div className="mb-10 flex items-center gap-6">
                <h2 className="shrink-0 font-heading text-[clamp(2rem,4vw,3.5rem)] font-light tabular-nums tracking-[-0.02em] text-fg-dim">
                  {year}
                </h2>
                <div className="h-px flex-1 bg-line-strong" />
                <span className="shrink-0 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-fg-muted">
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
