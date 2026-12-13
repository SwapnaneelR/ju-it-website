import { z } from "zod";
import { isSupportedVideoUrl } from "../utils/video";

const subject = z.string().trim().min(1, "Subject is required.").max(120);
const title = z.string().trim().min(1, "Title is required.").max(200);
const url = z.string().trim().refine(isSupportedVideoUrl, "Paste a YouTube or Google Drive video link.");
// An empty string means no date.
const date = z.union([z.literal(""), z.iso.date("Use a valid date.")]);

export const createVideoSchema = z.object({ subject, title, url, date: date.default("") });

export const updateVideoSchema = z.object({
  subject: subject.optional(),
  title: title.optional(),
  url: url.optional(),
  date: date.optional(),
});

export type CreateVideoInput = z.infer<typeof createVideoSchema>;
export type UpdateVideoInput = z.infer<typeof updateVideoSchema>;
