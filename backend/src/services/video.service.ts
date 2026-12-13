import { AppError } from "../middleware/error.middleware";
import { VideoLecture, type IVideoLecture } from "../models/VideoLecture";
import type { CreateVideoInput, UpdateVideoInput } from "../validators/video.validator";

export function toPublicVideo(doc: IVideoLecture) {
  return {
    id: String(doc._id),
    subject: doc.subject,
    title: doc.title,
    date: doc.date ?? null,
    url: doc.url,
  };
}

/** Grouped by subject, oldest lecture first. */
export async function listVideos() {
  const docs = await VideoLecture.find().sort({ subject: 1, date: 1, createdAt: 1 });
  return docs.map(toPublicVideo);
}

export async function createVideo(input: CreateVideoInput) {
  const doc = await VideoLecture.create({ ...input, date: input.date || null });
  return toPublicVideo(doc);
}

export async function updateVideo(id: string, input: UpdateVideoInput) {
  const changes = input.date === "" ? { ...input, date: null } : input;
  const doc = await VideoLecture.findByIdAndUpdate(id, changes, { returnDocument: "after" });
  if (!doc) throw new AppError(404, "Video not found.");
  return toPublicVideo(doc);
}

export async function deleteVideo(id: string): Promise<void> {
  if (!(await VideoLecture.findByIdAndDelete(id))) {
    throw new AppError(404, "Video not found.");
  }
}
