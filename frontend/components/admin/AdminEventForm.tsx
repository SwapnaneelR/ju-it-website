"use client";

import { useState, useRef } from "react";
import { AlertCircle, ImageIcon, Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { api, type AnyEvent } from "@/lib/api";
import { uploadImage } from "@/lib/api/images";

const EVENT_STATUSES = [
  { value: "upcoming", label: "Upcoming" },
  { value: "ongoing", label: "Ongoing" },
  { value: "completed", label: "Completed" },
  { value: "draft", label: "Draft" },
] as const;

export function AdminEventForm({
  event,
  onSaved,
  onCancel,
}: {
  event?: AnyEvent;
  onSaved: (message: string) => void;
  onCancel: () => void;
}) {
  const isEdit = !!event;
  const activeCat = event?.eventCategory ?? "departmental";

  const [category, setCategory] = useState<"departmental" | "extramural">(activeCat);
  const [title, setTitle] = useState(event?.title ?? "");
  const [type, setType] = useState(event?.type ?? "");
  const [startDate, setStartDate] = useState(event?.startDate ? event.startDate.substring(0, 10) : "");
  const [endDate, setEndDate] = useState(event?.endDate ? event.endDate.substring(0, 10) : "");
  const [description, setDesc] = useState(event?.description ?? "");
  const [venue, setVenue] = useState(event?.venue ?? "");
  const [coverImage, setCoverImage] = useState(event?.coverImage ?? "");
  const [status, setStatus] = useState<string>(event?.status ?? "upcoming");

  const [sponsor, setSponsor] = useState(() =>
    event?.eventCategory === "departmental" ? (event.sponsor ?? "") : "",
  );
  const [coordinator, setCoordinator] = useState(() =>
    event?.eventCategory === "departmental" ? (event.coordinator ?? "") : "",
  );
  const [organizer, setOrganizer] = useState(() =>
    event?.eventCategory === "extramural" ? (event.organizer ?? "") : "",
  );
  const [participants, setParticipants] = useState(() =>
    event?.eventCategory === "extramural" ? (event.participants ?? []).join("\n") : "",
  );
  const [achievement, setAchievement] = useState(() =>
    event?.eventCategory === "extramural" ? (event.achievement ?? "") : "",
  );

  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const coverImageInputRef = useRef<HTMLInputElement>(null);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const currentCat = isEdit ? event.eventCategory : category;

  function onCoverImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Cover image must be JPEG, PNG, or WebP.");
      return;
    }
    setCoverImageFile(file);
    setCoverImage(URL.createObjectURL(file));
    setError("");
  }

  async function save() {
    if (!title.trim()) return setError("Please add a title.");
    if (!type.trim()) return setError("Please add a type (e.g. Workshop, Competition).");
    if (!startDate) return setError("Please set a start date.");
    if (!endDate) return setError("Please set an end date.");
    if (new Date(endDate) < new Date(startDate)) return setError("End date must be on or after start date.");

    setSaving(true);
    setError("");

    let resolvedCoverImage = coverImageFile ? null : (coverImage.trim() || null);

    if (coverImageFile) {
      try {
        setUploading(true);
        resolvedCoverImage = await uploadImage(coverImageFile, (p) => setUploadProgress(p));
        setUploading(false);
      } catch (err) {
        setUploading(false);
        setSaving(false);
        setError(err instanceof Error ? err.message : "Image upload failed.");
        return;
      }
    }

    try {
      if (isEdit) {
        const payload: Record<string, unknown> = {
          title: title.trim(),
          type: type.trim(),
          startDate: new Date(startDate).toISOString(),
          endDate: new Date(endDate).toISOString(),
          status,
          description: description.trim() || null,
          venue: venue.trim() || null,
          coverImage: resolvedCoverImage,
        };
        if (event.eventCategory === "departmental") {
          payload.sponsor = sponsor.trim() || null;
          payload.coordinator = coordinator.trim() || null;
        } else {
          payload.organizer = organizer.trim() || null;
          payload.participants = participants
            .split("\n")
            .map((p) => p.trim())
            .filter(Boolean);
          payload.achievement = achievement.trim() || null;
        }
        await api.events.update(event.id, payload);
        onSaved("Event updated.");
      } else {
        const payload: Record<string, unknown> = {
          eventCategory: category,
          title: title.trim(),
          type: type.trim(),
          startDate: new Date(startDate).toISOString(),
          endDate: new Date(endDate).toISOString(),
          status,
        };
        if (description.trim()) payload.description = description.trim();
        if (venue.trim()) payload.venue = venue.trim();
        if (resolvedCoverImage) payload.coverImage = resolvedCoverImage;
        if (category === "departmental") {
          if (sponsor.trim()) payload.sponsor = sponsor.trim();
          if (coordinator.trim()) payload.coordinator = coordinator.trim();
        } else {
          if (organizer.trim()) payload.organizer = organizer.trim();
          const parts = participants
            .split("\n")
            .map((p) => p.trim())
            .filter(Boolean);
          if (parts.length) payload.participants = parts;
          if (achievement.trim()) payload.achievement = achievement.trim();
        }
        await api.events.create(payload);
        onSaved(status === "draft" ? "Draft saved." : "Event created.");
      }
    } catch (err) {
      setError(err instanceof TypeError ? "Could not reach the backend." : (err as Error).message);
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void save();
      }}
      noValidate
      className="space-y-6"
    >
      {/* Category — only selectable when creating */}
      {!isEdit ? (
        <div>
          <span className={labelClass}>Category</span>
          <div className="mt-2 flex gap-2">
            {(["departmental", "extramural"] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={cn(
                  "h-9 rounded-full border px-4 font-heading text-[0.72rem] font-semibold uppercase tracking-[0.1em] transition-colors",
                  category === c
                    ? "border-transparent bg-white text-ink"
                    : "border-line-strong bg-surface-4 text-fg-muted hover:text-fg-2",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <span className={labelClass}>Category</span>
          <p className="mt-1 font-body text-small text-fg-2 capitalize">{event.eventCategory}</p>
        </div>
      )}

      {/* Title */}
      <div>
        <label className={labelClass} htmlFor="ev-title">
          Title <span className="text-accent-red-soft">*</span>
        </label>
        <input
          id="ev-title"
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Annual Tech Fest"
          className={inputClass}
        />
      </div>

      {/* Type */}
      <div>
        <label className={labelClass} htmlFor="ev-type">
          Type <span className="text-accent-red-soft">*</span>
        </label>
        <input
          id="ev-type"
          type="text"
          required
          value={type}
          onChange={(e) => setType(e.target.value)}
          placeholder="e.g. Workshop, Competition, Seminar"
          className={inputClass}
        />
      </div>

      {/* Dates */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="ev-start">
            Start date <span className="text-accent-red-soft">*</span>
          </label>
          <input
            id="ev-start"
            type="date"
            required
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="ev-end">
            End date <span className="text-accent-red-soft">*</span>
          </label>
          <input
            id="ev-end"
            type="date"
            required
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {/* Status */}
      <div>
        <label className={labelClass} htmlFor="ev-status">Status</label>
        <select
          id="ev-status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className={inputClass}
        >
          {EVENT_STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {/* Description */}
      <div>
        <label className={labelClass} htmlFor="ev-desc">Description</label>
        <textarea
          id="ev-desc"
          rows={3}
          value={description}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Optional — additional details…"
          className={cn(inputClass, "resize-y")}
        />
      </div>

      {/* Venue */}
      <div>
        <label className={labelClass} htmlFor="ev-venue">Venue</label>
        <input
          id="ev-venue"
          type="text"
          value={venue}
          onChange={(e) => setVenue(e.target.value)}
          placeholder="e.g. Seminar Hall, Block A"
          className={inputClass}
        />
      </div>

      {/* Cover image */}
      <div>
        <span className={labelClass}>Cover image</span>
        <div
          className="relative flex items-center justify-center border border-line-strong bg-surface-5 cursor-pointer overflow-hidden"
          style={{ minHeight: "120px" }}
          onClick={() => coverImageInputRef.current?.click()}
        >
          {coverImage ? (
            <img
              src={coverImage}
              alt="Cover preview"
              className="max-h-48 w-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 py-8 text-fg-ghost">
              <ImageIcon className="size-6" strokeWidth={1.5} />
              <span className="font-heading text-[0.68rem] uppercase tracking-widest">Click to upload</span>
            </div>
          )}
          {uploading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-bg/80">
              <Loader2 className="size-5 animate-spin text-accent-cyan" />
              <span className="mt-1 font-heading text-[0.68rem] text-fg-ghost">{uploadProgress}%</span>
            </div>
          )}
        </div>
        {coverImage && !coverImageFile && (
          <p className="mt-1 font-body text-[0.68rem] text-fg-ghost break-all">{coverImage}</p>
        )}
        {coverImageFile && (
          <p className="mt-1 font-body text-[0.68rem] text-fg-ghost">{coverImageFile.name}</p>
        )}
        <div className="mt-2 flex gap-2">
          <button
            type="button"
            onClick={() => coverImageInputRef.current?.click()}
            className="font-heading text-[0.68rem] uppercase tracking-wider text-fg-muted hover:text-fg-1"
          >
            {coverImage ? "Change image" : "Upload image"}
          </button>
          {coverImage && (
            <button
              type="button"
              onClick={() => { setCoverImage(""); setCoverImageFile(null); }}
              className="font-heading text-[0.68rem] uppercase tracking-wider text-fg-ghost hover:text-accent-red-soft"
            >
              Remove
            </button>
          )}
        </div>
        <input
          ref={coverImageInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={onCoverImageChange}
          className="hidden"
        />
        <p className="mt-1 font-body text-[0.65rem] text-fg-ghost">JPEG, PNG, or WebP. Max 10 MB.</p>
      </div>

      {/* Departmental-specific */}
      {currentCat === "departmental" && (
        <>
          <div>
            <label className={labelClass} htmlFor="ev-sponsor">Sponsor</label>
            <input
              id="ev-sponsor"
              type="text"
              value={sponsor}
              onChange={(e) => setSponsor(e.target.value)}
              placeholder="Sponsoring organisation"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="ev-coord">Coordinator</label>
            <input
              id="ev-coord"
              type="text"
              value={coordinator}
              onChange={(e) => setCoordinator(e.target.value)}
              placeholder="Faculty coordinator name"
              className={inputClass}
            />
          </div>
        </>
      )}

      {/* Extramural-specific */}
      {currentCat === "extramural" && (
        <>
          <div>
            <label className={labelClass} htmlFor="ev-organizer">Organizer</label>
            <input
              id="ev-organizer"
              type="text"
              value={organizer}
              onChange={(e) => setOrganizer(e.target.value)}
              placeholder="Organising institution or body"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="ev-participants">
              Participants{" "}
              <span className="font-normal normal-case tracking-normal text-fg-ghost">(one per line)</span>
            </label>
            <textarea
              id="ev-participants"
              rows={4}
              value={participants}
              onChange={(e) => setParticipants(e.target.value)}
              placeholder={"Student Name\nStudent Name"}
              className={cn(inputClass, "resize-y font-mono text-[0.78rem]")}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="ev-achievement">Achievement</label>
            <input
              id="ev-achievement"
              type="text"
              value={achievement}
              onChange={(e) => setAchievement(e.target.value)}
              placeholder="e.g. 1st place, Best Paper Award"
              className={inputClass}
            />
          </div>
        </>
      )}

      {error && (
        <div role="alert" className="flex items-center gap-3 border border-accent-red-soft/30 bg-accent-red/5 px-5 py-4">
          <AlertCircle className="size-5 shrink-0 text-accent-red-soft" strokeWidth={1.5} />
          <p className="font-body text-small text-accent-red-soft">{error}</p>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={saving || uploading}
          className={cn(
            buttonClass,
            "border-white bg-white text-ink hover:border-accent-cyan hover:bg-accent-cyan/10 hover:text-accent-cyan sm:flex-1",
          )}
        >
          {uploading ? "Uploading…" : saving ? "Saving…" : isEdit ? "Save changes" : "Create event"}
        </button>
        <button
          type="button"
          disabled={saving || uploading}
          onClick={onCancel}
          className={cn(buttonClass, "border-transparent text-fg-muted hover:text-fg-2")}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

const labelClass =
  "mb-2 block font-heading text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-fg-muted";

const inputClass =
  "w-full border border-line-strong bg-surface-5 px-4 py-3 font-body text-small text-fg placeholder:text-fg-ghost focus:border-fg-muted focus:outline-none focus:ring-4 focus:ring-fg-ghost/20";

const buttonClass =
  "inline-flex h-11 items-center justify-center border px-6 font-heading text-[0.78rem] font-semibold uppercase tracking-[0.12em] transition-colors disabled:cursor-not-allowed disabled:opacity-40";
