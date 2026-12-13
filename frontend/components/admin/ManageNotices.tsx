"use client";

import { useEffect, useState } from "react";
import { Paperclip, Pencil, Pin, PinOff, Plus, Search, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { AttachmentModal } from "@/components/features/notices/NoticeCard";
import { api, type AdminNotice, type ManageTab, type PaginationMeta } from "@/lib/api";
import { cn } from "@/lib/cn";
import { AdminNoticeForm } from "./AdminNoticeForm";

const TABS: { value: ManageTab; label: string; empty: string }[] = [
  { value: "live", label: "Live", empty: "No notices are on the board." },
  { value: "drafts", label: "Drafts", empty: "No drafts saved." },
  { value: "expired", label: "Expired", empty: "No expired notices." },
];

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const fmt = (iso: string) => dateFormatter.format(new Date(iso));

interface Result {
  key: string;
  notices: AdminNotice[];
  pagination: PaginationMeta | null;
  error: string;
}

export function ManageNotices() {
  const [tab, setTab] = useState<ManageTab>("live");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState<Result>({ key: "", notices: [], pagination: null, error: "" });
  // null = the list, "new" = a blank form, a notice = editing it.
  const [editing, setEditing] = useState<AdminNotice | "new" | null>(null);
  const [viewing, setViewing] = useState<AdminNotice | null>(null);
  const [confirmingId, setConfirmingId] = useState("");
  const [busyId, setBusyId] = useState("");
  const [message, setMessage] = useState<{ text: string; failed: boolean } | null>(null);

  const listKey = `${tab}|${query}|${version}`;
  const key = `${listKey}|${page}`;
  const loading = result.key !== key;
  const stale = !result.key.startsWith(`${listKey}|`);

  // Opening or closing the form starts at the top, so messages are not missed.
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
    api.notices
      .manage({ tab, page, search: query })
      .then(({ data, pagination }) => {
        if (cancelled) return;
        setResult((prev) => ({
          key,
          notices: page > 1 ? [...prev.notices, ...data] : data,
          pagination,
          error: "",
        }));
      })
      .catch((err: Error) => {
        if (!cancelled) setResult({ key, notices: [], pagination: null, error: err.message });
      });
    return () => {
      cancelled = true;
    };
  }, [key, tab, page, query]);

  function reload() {
    setPage(1);
    setVersion((v) => v + 1);
  }

  async function act(notice: AdminNotice, action: () => Promise<unknown>, done: string) {
    setBusyId(notice.id);
    setMessage(null);
    try {
      await action();
      setMessage({ text: done, failed: false });
      reload();
    } catch (err) {
      setMessage({ text: (err as Error).message, failed: true });
    } finally {
      setBusyId("");
      setConfirmingId("");
    }
  }

  function togglePin(notice: AdminNotice) {
    const input = { isPinned: String(!notice.is_pinned) };
    void act(notice, () => api.notices.update(notice.id, input), notice.is_pinned ? "Notice unpinned." : "Notice pinned.");
  }

  if (editing) {
    return (
      <div className="mx-auto max-w-2xl">
        <h2 className="mb-6 font-heading text-h3 font-medium text-fg">
          {editing === "new" ? "New notice" : "Edit notice"}
        </h2>
        <AdminNoticeForm
          notice={editing === "new" ? undefined : editing}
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
      {viewing?.attachment_url && (
        <AttachmentModal url={viewing.attachment_url} type={viewing.attachment_type} title={viewing.title} onClose={() => setViewing(null)} />
      )}

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Notice status" className="flex flex-wrap gap-2">
          {TABS.map((t) => (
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
                tab === t.value ? "border-transparent bg-contrast text-contrast-fg" : "border-line-strong bg-surface-4 text-fg-muted hover:text-fg-2",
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
              placeholder="Search notices…"
              aria-label="Search notices"
              className="h-10 w-full rounded-full border border-line-strong bg-surface-5 pl-9 pr-4 font-body text-small text-fg placeholder:text-fg-ghost focus:border-fg-muted focus:outline-none sm:w-56"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              setMessage(null);
              setEditing("new");
            }}
            className="inline-flex h-10 items-center justify-center gap-2 border border-contrast bg-contrast px-5 font-heading text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-contrast-fg"
          >
            <Plus className="size-4" /> New notice
          </button>
        </div>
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
      ) : result.notices.length === 0 ? (
        <p className="py-10 text-center font-body text-small text-fg-muted">
          {query ? "No notices match your search." : TABS.find((t) => t.value === tab)?.empty}
        </p>
      ) : (
        <ul className="border-t border-line">
          {result.notices.map((notice) => (
            <li key={notice.id} className="flex flex-col gap-3 border-b border-line py-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>{notice.category}</Badge>
                  {notice.is_pinned && <Pin aria-label="Pinned" className="size-3.5 text-accent-cyan" />}
                </div>
                <h3 className="mt-2 break-words font-heading text-h3 font-medium text-fg">{notice.title}</h3>
                <p className="mt-1 font-body text-[0.72rem] text-fg-muted">
                  {fmt(notice.created_at)}
                  {notice.created_by_name && ` · by ${notice.created_by_name}`}
                  {notice.expires_at ? ` · expires ${fmt(notice.expires_at)}` : " · never expires"}
                </p>
              </div>

              {confirmingId === notice.id ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-body text-small text-fg-2">
                    Delete this notice{notice.created_by_name ? ` posted by ${notice.created_by_name}` : ""} for good?
                  </span>
                  <button
                    type="button"
                    disabled={busyId === notice.id}
                    onClick={() => void act(notice, () => api.notices.remove(notice.id), "Notice deleted.")}
                    className={cn(actionClass, "border-accent-red-soft/50 text-accent-red-soft")}
                  >
                    Yes, delete
                  </button>
                  <button type="button" onClick={() => setConfirmingId("")} className={actionClass}>No</button>
                </div>
              ) : (
                <div className="flex shrink-0 flex-wrap gap-2">
                  {notice.attachment_url &&
                    (notice.attachment_download_url ? (
                      <a href={notice.attachment_url} target="_blank" rel="noopener noreferrer" className={actionClass}>
                        <Paperclip className="size-3.5" /> View
                      </a>
                    ) : (
                      <button type="button" onClick={() => setViewing(notice)} className={actionClass}>
                        <Paperclip className="size-3.5" /> View
                      </button>
                    ))}
                  <button type="button" onClick={() => { setMessage(null); setEditing(notice); }} className={actionClass}>
                    <Pencil className="size-3.5" /> {tab === "drafts" ? "Edit / Publish" : tab === "expired" ? "Republish" : "Edit"}
                  </button>
                  {tab === "live" && (
                    <button type="button" disabled={busyId === notice.id} onClick={() => togglePin(notice)} className={actionClass}>
                      {notice.is_pinned ? <PinOff className="size-3.5" /> : <Pin className="size-3.5" />}
                      {notice.is_pinned ? "Unpin" : "Pin"}
                    </button>
                  )}
                  <button type="button" onClick={() => setConfirmingId(notice.id)} className={actionClass}>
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
          <button type="button" disabled={loading} onClick={() => setPage(result.pagination!.page + 1)} className={actionClass}>
            {loading ? "Loading…" : "Load more"}
          </button>
        </div>
      )}
    </div>
  );
}

const actionClass =
  "inline-flex h-9 items-center gap-1.5 border border-line-strong bg-surface-4 px-3 font-heading text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-fg-2 hover:border-line-hover hover:text-fg disabled:opacity-40";
