"use client";

import { useState } from "react";
import { ExternalLink, Pencil, Plus } from "lucide-react";
import { VIDEO_SUBJECTS } from "@/config/courses";
import { api, type VideoInput, type VideoLecture } from "@/lib/api";
import { useList } from "@/lib/useList";
import { formatLectureDate, videoSource } from "@/lib/video";
import { DeleteButton } from "./DeleteButton";
import { actionClass, inputClass, labelClass, primaryClass } from "./styles";

function VideoForm({
  video,
  subjects,
  onDone,
}: {
  video?: VideoLecture;
  subjects: string[];
  onDone: (saved: boolean) => void;
}) {
  const [form, setForm] = useState<VideoInput>({
    url: video?.url ?? "",
    title: video?.title ?? "",
    subject: video?.subject ?? "",
    date: video?.date ?? "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const source = videoSource(form.url.trim());

  const set = (field: keyof VideoInput) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  async function save() {
    if (!source) return setError("Paste a YouTube or Google Drive video link.");
    if (!form.title.trim()) return setError("Please add a title.");
    if (!form.subject.trim()) return setError("Please choose or type a subject.");
    setSaving(true);
    setError("");
    try {
      if (video) await api.videos.update(video.id, form);
      else await api.videos.create(form);
      onDone(true);
    } catch (err) {
      setError(err instanceof TypeError ? "Could not reach the backend." : (err as Error).message);
      setSaving(false);
    }
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        void save();
      }}
      className="mx-auto max-w-2xl space-y-6"
    >
      <h2 className="font-heading text-h3 font-medium">{video ? "Edit lecture" : "New lecture"}</h2>
      <div>
        <label htmlFor="v-url" className={labelClass}>YouTube or Google Drive link</label>
        <input id="v-url" type="url" value={form.url} onChange={set("url")} placeholder="https://youtu.be/…" className={inputClass} />
        {form.url && (
          <p className="mt-2 text-small text-fg-muted">
            {source
              ? `${source.provider} video found.${source.provider === "Drive" ? " Set its sharing to “Anyone with the link”." : ""}`
              : "This link is not recognised yet."}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="v-title" className={labelClass}>Title</label>
        <input id="v-title" value={form.title} onChange={set("title")} placeholder="Live Session 1" className={inputClass} />
      </div>
      <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
        <div>
          <label htmlFor="v-subject" className={labelClass}>Subject</label>
          <input id="v-subject" list="v-subjects" value={form.subject} onChange={set("subject")} placeholder="Choose or type a new one" className={inputClass} />
          <datalist id="v-subjects">
            {subjects.map((subject) => <option key={subject} value={subject} />)}
          </datalist>
        </div>
        <div>
          <label htmlFor="v-date" className={labelClass}>Date (optional)</label>
          <input id="v-date" type="date" value={form.date} onChange={set("date")} className={inputClass} />
        </div>
      </div>

      {error && <p role="alert" className="text-small text-accent-red-soft">{error}</p>}

      <div className="flex gap-3">
        <button type="submit" disabled={saving} className={primaryClass}>{saving ? "Saving…" : "Save"}</button>
        <button type="button" disabled={saving} onClick={() => onDone(false)} className={actionClass}>Cancel</button>
      </div>
    </form>
  );
}

export function ManageVideos() {
  const { items, error, reload } = useList(api.videos.list);
  const [editing, setEditing] = useState<VideoLecture | "new" | null>(null);
  const [failure, setFailure] = useState("");
  const subjects = [...new Set([...VIDEO_SUBJECTS, ...(items ?? []).map((v) => v.subject)])];

  if (editing) {
    return (
      <VideoForm
        video={editing === "new" ? undefined : editing}
        subjects={subjects}
        onDone={(saved) => {
          setEditing(null);
          if (saved) reload();
        }}
      />
    );
  }

  async function remove(id: string) {
    setFailure("");
    try {
      await api.videos.remove(id);
      reload();
    } catch (err) {
      setFailure((err as Error).message);
    }
  }

  return (
    <div>
      <div className="mb-6 flex justify-end">
        <button type="button" onClick={() => setEditing("new")} className={primaryClass}>
          <Plus className="size-4" /> New lecture
        </button>
      </div>

      {(failure || error) && <p role="alert" className="mb-4 text-small text-accent-red-soft">{failure || error}</p>}

      {!items ? (
        !error && <p className="py-10 text-center text-small text-fg-muted">Loading…</p>
      ) : items.length === 0 ? (
        <p className="py-10 text-center text-small text-fg-muted">No lectures have been added.</p>
      ) : (
        <ul className="border-t border-line">
          {items.map((video) => (
            <li key={video.id} className="flex flex-col gap-3 border-b border-line py-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0">
                <h3 className="break-words font-heading text-h3 font-medium">{video.title}</h3>
                <p className="mt-1 text-[0.72rem] text-fg-muted">
                  {video.subject}
                  {video.date && ` · ${formatLectureDate(video.date)}`}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <a href={video.url} target="_blank" rel="noopener noreferrer" className={actionClass}>
                  <ExternalLink className="size-3.5" /> View
                </a>
                <button type="button" onClick={() => setEditing(video)} className={actionClass}>
                  <Pencil className="size-3.5" /> Edit
                </button>
                <DeleteButton question="Delete this lecture?" onConfirm={() => remove(video.id)} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
