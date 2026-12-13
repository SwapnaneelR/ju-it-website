"use client";

import { useEffect, useState } from "react";
import { Trash2, Mail, MailOpen, RefreshCw } from "lucide-react";
import { api, type ContactMessage, type PaginationMeta } from "@/lib/api";
import { cn } from "@/lib/cn";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

const fmt = (iso: string) => dateFormatter.format(new Date(iso));

interface Result {
  key: string;
  messages: ContactMessage[];
  pagination: PaginationMeta | null;
  error: string;
}

export function ManageMessages() {
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");
  const [page, setPage] = useState(1);
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState<Result>({ key: "", messages: [], pagination: null, error: "" });
  const [expanded, setExpanded] = useState<string | null>(null);
  const [confirmingId, setConfirmingId] = useState("");
  const [busyId, setBusyId] = useState("");
  const [message, setMessage] = useState<{ text: string; failed: boolean } | null>(null);

  const listKey = `${filter}|${version}`;
  const key = `${listKey}|${page}`;
  const loading = result.key !== key;
  const stale = !result.key.startsWith(`${listKey}|`);

  useEffect(() => {
    let cancelled = false;
    const readParam = filter === "unread" ? "false" : filter === "read" ? "true" : undefined;
    api.contact
      .list({ page, read: readParam })
      .then(({ data, pagination }) => {
        if (cancelled) return;
        setResult((prev) => ({
          key,
          messages: page > 1 ? [...prev.messages, ...data] : data,
          pagination,
          error: "",
        }));
      })
      .catch((err: Error) => {
        if (!cancelled) setResult({ key, messages: [], pagination: null, error: err.message });
      });
    return () => { cancelled = true; };
  }, [key, filter, page]);

  function reload() { setPage(1); setVersion((v) => v + 1); }

  function handleExpand(id: string) {
    setExpanded((prev) => (prev === id ? null : id));
  }

  async function markAsRead(id: string) {
    try {
      await api.contact.markRead(id);
      if (filter === "unread") {
        // inbox pattern: move out of unread list immediately
        setExpanded((prev) => (prev === id ? null : prev));
        setResult((prev) => ({
          ...prev,
          messages: prev.messages.filter((m) => m.id !== id),
        }));
      } else {
        setResult((prev) => ({
          ...prev,
          messages: prev.messages.map((m) => m.id === id ? { ...m, read: true } : m),
        }));
      }
    } catch (err) {
      setMessage({ text: (err as Error).message, failed: true });
    }
  }

  async function del(id: string) {
    setBusyId(id);
    setMessage(null);
    try {
      await api.contact.delete(id);
      setMessage({ text: "Message deleted.", failed: false });
      reload();
    } catch (err) {
      setMessage({ text: (err as Error).message, failed: true });
    } finally {
      setBusyId("");
      setConfirmingId("");
    }
  }

  const unreadCount = result.messages.filter((m) => !m.read).length;

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter" className="flex flex-wrap gap-2">
          {(["all", "unread", "read"] as const).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => { setFilter(f); setPage(1); setMessage(null); setConfirmingId(""); }}
              className={cn(
                "h-9 rounded-full border px-4 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.1em]",
                filter === f
                  ? "border-transparent bg-white text-ink"
                  : "border-line-strong bg-surface-4 text-fg-muted hover:text-fg-2",
              )}
            >
              {f === "all" ? "All" : f === "unread" ? "Unread" : "Read"}
              {f === "unread" && unreadCount > 0 && !stale && (
                <span className="ml-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-accent-cyan/20 px-1 text-[0.6rem] text-accent-cyan">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={reload}
          className="inline-flex h-9 items-center gap-2 border border-line-strong bg-surface-4 px-4 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-fg-muted hover:text-fg-2"
        >
          <RefreshCw className="size-3.5" /> Refresh
        </button>
      </div>

      {message && (
        <p
          role="status"
          className={cn(
            "mb-4 border px-4 py-3 font-body text-small",
            message.failed ? "border-accent-red-soft/30 text-accent-red-soft" : "border-accent-green/30 text-accent-green",
          )}
        >
          {message.text}
        </p>
      )}

      {result.error && !loading ? (
        <p role="alert" className="py-10 text-center font-body text-small text-accent-red-soft">
          {result.error}{" "}
          <button type="button" onClick={reload} className="underline">Try again</button>
        </p>
      ) : stale ? (
        <p className="py-10 text-center font-body text-small text-fg-muted">Loading…</p>
      ) : result.messages.length === 0 ? (
        <p className="py-10 text-center font-body text-small text-fg-muted">No messages found.</p>
      ) : (
        <ul className="border-t border-line">
          {result.messages.map((msg) => (
            <li key={msg.id} className="border-b border-line">
              <div className="flex items-start justify-between gap-4 py-4">
                <button
                  type="button"
                  onClick={() => handleExpand(msg.id)}
                  className="flex min-w-0 flex-1 items-start gap-3 text-left"
                >
                  <span className="mt-0.5 shrink-0">
                    {msg.read
                      ? <MailOpen className="size-4 text-fg-ghost" />
                      : <Mail className="size-4 text-accent-cyan" />
                    }
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                      <span className={cn("font-heading text-[0.82rem] font-semibold", msg.read ? "text-fg-2" : "text-fg")}>
                        {msg.name}
                      </span>
                      <span className="font-body text-[0.72rem] text-fg-ghost">{msg.email}</span>
                      {!msg.read && (
                        <span className="inline-flex items-center rounded-full bg-accent-cyan/15 px-2 py-0.5 font-heading text-[0.6rem] font-semibold uppercase tracking-wide text-accent-cyan">
                          New
                        </span>
                      )}
                    </div>
                    <p className={cn("mt-0.5 font-body text-[0.82rem]", msg.read ? "text-fg-muted" : "text-fg-2")}>
                      {msg.subject}
                    </p>
                    <p className="mt-0.5 font-body text-[0.68rem] text-fg-ghost">{fmt(msg.created_at)}</p>
                  </div>
                </button>

                {confirmingId === msg.id ? (
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <span className="font-body text-[0.78rem] text-fg-2">Delete?</span>
                    <button
                      type="button"
                      disabled={busyId === msg.id}
                      onClick={() => void del(msg.id)}
                      className={cn(actionClass, "border-accent-red-soft/50 text-accent-red-soft")}
                    >
                      Yes
                    </button>
                    <button type="button" onClick={() => setConfirmingId("")} className={actionClass}>No</button>
                  </div>
                ) : (
                  <div className="flex shrink-0 gap-2">
                    {!msg.read && (
                      <button
                        type="button"
                        onClick={() => void markAsRead(msg.id)}
                        className={actionClass}
                        title="Mark as read"
                      >
                        <MailOpen className="size-3.5" /> Mark read
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setConfirmingId(msg.id)}
                      className={actionClass}
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {expanded === msg.id && (
                <div className="mb-4 ml-7 border-l-2 border-accent-cyan/20 pl-4">
                  <p className="whitespace-pre-wrap font-body text-[0.85rem] leading-relaxed text-fg-2">
                    {msg.message}
                  </p>
                  <a
                    href={`mailto:${msg.email}`}
                    className="mt-3 inline-flex items-center gap-1.5 font-heading text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-accent-cyan underline-offset-4 hover:underline"
                  >
                    <Mail className="size-3" /> Reply to {msg.email}
                  </a>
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
