"use client";

import { useEffect, useState } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { api, type AnyEvent, type PaginationMeta } from "@/lib/api";
import { cn } from "@/lib/cn";
import { AdminEventForm } from "./AdminEventForm";

const STATUS_TABS = [
  { value: "upcoming", label: "Upcoming", empty: "No upcoming events." },
  { value: "ongoing", label: "Ongoing", empty: "No ongoing events." },
  { value: "completed", label: "Completed", empty: "No completed events." },
  { value: "draft", label: "Drafts", empty: "No drafts saved." },
] as const;

type StatusTab = (typeof STATUS_TABS)[number]["value"];

const CATEGORY_FILTERS = [
  { value: "", label: "All" },
  { value: "departmental", label: "Departmental" },
  { value: "extramural", label: "Extramural" },
] as const;

type CategoryFilter = (typeof CATEGORY_FILTERS)[number]["value"];

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const fmt = (iso: string) => dateFormatter.format(new Date(iso));

interface Result {
  key: string;
  events: AnyEvent[];
  pagination: PaginationMeta | null;
  error: string;
}

export function ManageEvents() {
  const [tab, setTab] = useState<StatusTab>("upcoming");
  const [category, setCategory] = useState<CategoryFilter>("");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState<Result>({ key: "", events: [], pagination: null, error: "" });
  const [editing, setEditing] = useState<AnyEvent | "new" | null>(null);
  const [confirmingId, setConfirmingId] = useState("");
  const [busyId, setBusyId] = useState("");
  const [message, setMessage] = useState<{ text: string; failed: boolean } | null>(null);

  const listKey = `${tab}|${category}|${query}|${version}`;
  const key = `${listKey}|${page}`;
  const loading = result.key !== key;
  const stale = !result.key.startsWith(`${listKey}|`);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [editing]);

  useEffect(() => {
    const t = setTimeout(() => {
      setQuery(search.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    let cancelled = false;
    api.events
      .manage({ status: tab, category: category || undefined, page, search: query })
      .then(({ data, pagination }) => {
        if (cancelled) return;
        setResult((prev) => ({
          key,
          events: page > 1 ? [...prev.events, ...data] : data,
          pagination,
          error: "",
        }));
      })
      .catch((err: Error) => {
        if (!cancelled) setResult({ key, events: [], pagination: null, error: err.message });
      });
    return () => {
      cancelled = true;
    };
  }, [key, tab, category, page, query]);

  function reload() {
    setPage(1);
    setVersion((v) => v + 1);
  }

  async function del(event: AnyEvent) {
    setBusyId(event.id);
    setMessage(null);
    try {
      await api.events.delete(event.id);
      setMessage({ text: "Event deleted.", failed: false });
      reload();
    } catch (err) {
      setMessage({ text: (err as Error).message, failed: true });
    } finally {
      setBusyId("");
      setConfirmingId("");
    }
  }

  if (editing) {
    return (
      <div className="mx-auto max-w-2xl">
        <h2 className="mb-6 font-heading text-h3 font-medium text-fg">
          {editing === "new" ? "New event" : "Edit event"}
        </h2>
        <AdminEventForm
          event={editing === "new" ? undefined : editing}
          onCancel={() => setEditing(null)}
          onSaved={(text) => {
            setEditing(null);
            setMessage({ text, failed: false });
            reload();
          }}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Event status" className="flex flex-wrap gap-2">
          {STATUS_TABS.map((t) => (
            <button
              key={t.value}
              type="button"
              aria-pressed={tab === t.value}
              onClick={() => {
                setTab(t.value);
                setPage(1);
                setConfirmingId("");
                setMessage(null);
              }}
              className={cn(
                "h-9 rounded-full border px-4 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.1em]",
                tab === t.value
                  ? "border-transparent bg-white text-ink"
                  : "border-line-strong bg-surface-4 text-fg-muted hover:text-fg-2",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-3.5 -translate-y-1/2 text-fg-ghost" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events…"
              aria-label="Search events"
              className="h-10 w-full rounded-full border border-line-strong bg-surface-5 pl-9 pr-4 font-body text-small text-fg placeholder:text-fg-ghost focus:border-fg-muted focus:outline-none sm:w-56"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              setMessage(null);
              setEditing("new");
            }}
            className="inline-flex h-10 items-center justify-center gap-2 border border-white bg-white px-5 font-heading text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-ink"
          >
            <Plus className="size-4" /> New event
          </button>
        </div>
      </div>

      <div role="group" aria-label="Event category" className="mb-6 flex flex-wrap gap-2">
        {CATEGORY_FILTERS.map((cf) => (
          <button
            key={cf.value}
            type="button"
            aria-pressed={category === cf.value}
            onClick={() => {
              setCategory(cf.value);
              setPage(1);
              setMessage(null);
            }}
            className={cn(
              "h-7 rounded-full border px-3 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.1em]",
              category === cf.value
                ? "border-fg-muted bg-surface-3 text-fg"
                : "border-line bg-surface-5 text-fg-ghost hover:text-fg-muted",
            )}
          >
            {cf.label}
          </button>
        ))}
      </div>

      {message && (
        <p
          role="status"
          className={cn(
            "mb-4 border px-4 py-3 font-body text-small",
            message.failed
              ? "border-accent-red-soft/30 text-accent-red-soft"
              : "border-accent-green/30 text-accent-green",
          )}
        >
          {message.text}
        </p>
      )}

      {result.error && !loading ? (
        <p role="alert" className="py-10 text-center font-body text-small text-accent-red-soft">
          {result.error}{" "}
          <button type="button" onClick={reload} className="underline">
            Try again
          </button>
        </p>
      ) : stale ? (
        <p className="py-10 text-center font-body text-small text-fg-muted">Loading…</p>
      ) : result.events.length === 0 ? (
        <p className="py-10 text-center font-body text-small text-fg-muted">
          {query ? "No events match your search." : STATUS_TABS.find((t) => t.value === tab)?.empty}
        </p>
      ) : (
        <ul className="border-t border-line">
          {result.events.map((event) => (
            <li
              key={event.id}
              className="flex flex-col gap-3 border-b border-line py-4 xl:flex-row xl:items-center xl:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>{event.eventCategory}</Badge>
                  <Badge>{event.type}</Badge>
                </div>
                <h3 className="mt-2 break-words font-heading text-h3 font-medium text-fg">{event.title}</h3>
                <p className="mt-1 font-body text-[0.72rem] text-fg-muted">
                  {fmt(event.startDate)} – {fmt(event.endDate)}
                  {event.venue ? ` · ${event.venue}` : ""}
                </p>
              </div>

              {confirmingId === event.id ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-body text-small text-fg-2">Delete this event for good?</span>
                  <button
                    type="button"
                    disabled={busyId === event.id}
                    onClick={() => void del(event)}
                    className={cn(actionClass, "border-accent-red-soft/50 text-accent-red-soft")}
                  >
                    Yes, delete
                  </button>
                  <button type="button" onClick={() => setConfirmingId("")} className={actionClass}>
                    No
                  </button>
                </div>
              ) : (
                <div className="flex shrink-0 flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMessage(null);
                      setEditing(event);
                    }}
                    className={actionClass}
                  >
                    <Pencil className="size-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingId(event.id)}
                    className={actionClass}
                  >
                    <Trash2 className="size-3.5" /> Delete
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {!stale && result.pagination && result.pagination.page < result.pagination.totalPages && (
        <div className="mt-6 text-center">
          <button
            type="button"
            disabled={loading}
            onClick={() => setPage(result.pagination!.page + 1)}
            className={actionClass}
          >
            {loading ? "Loading…" : "Load more"}
          </button>
        </div>
      )}
    </div>
  );
}

const actionClass =
  "inline-flex h-9 items-center gap-1.5 border border-line-strong bg-surface-4 px-3 font-heading text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-fg-2 hover:border-line-hover hover:text-fg disabled:opacity-40";
