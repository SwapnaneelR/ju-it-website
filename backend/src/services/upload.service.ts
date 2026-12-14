/** Rules for files the browser has put in Drive, shared by everything that uses them. */
import type { ZodType } from "zod";
import { env } from "../config/env";
import { AppError } from "../middleware/error.middleware";
import { Curriculum } from "../models/Curriculum";
import { Faculty } from "../models/Faculty";
import { Notice } from "../models/Notice";
import { ATTACHMENT_TYPES, DRIVE_ID_PATTERN } from "../utils/attachment";
import logger from "../utils/logger";
import * as drive from "./drive.service";

async function isInUse(fileId: string): Promise<boolean> {
  return (
    !!(await Notice.exists({ drive_file_id: fileId })) ||
    !!(await Curriculum.exists({
      $or: [{ syllabus_file_id: fileId }, { curriculum_file_id: fileId }],
    })) ||
    !!(await Faculty.exists({ photo_drive_file_id: fileId }))
  );
}

/** Check a new upload, then make it viewable by link. Returns its short type. */
export async function claimUpload(
  fileId: string,
  allowed: readonly string[] = Object.values(ATTACHMENT_TYPES),
): Promise<string> {
  if (await isInUse(fileId)) {
    throw new AppError(400, "That file is already in use.");
  }
  const file = await drive.getFile(fileId);
  if (!file || file.trashed || !file.parents.includes(env.GOOGLE_DRIVE_FOLDER_ID)) {
    throw new AppError(400, "The uploaded file could not be found. Please attach it again.");
  }
  const type = ATTACHMENT_TYPES[file.mimeType];
  if (!type || !allowed.includes(type)) {
    throw new AppError(400, `Only ${allowed.join(", ").toUpperCase()} files can be attached here.`);
  }
  if (file.size > env.MAX_FILE_SIZE_MB * 1024 * 1024) {
    throw new AppError(400, `File too large. Maximum allowed size is ${env.MAX_FILE_SIZE_MB} MB.`);
  }
  await drive.shareWithLink(fileId);
  return type;
}

/** Trash an upload that did not end up in use. Never throws. */
export async function discardUpload(fileId: string): Promise<void> {
  try {
    if (await isInUse(fileId)) return;
    const file = await drive.getFile(fileId);
    if (file?.parents.includes(env.GOOGLE_DRIVE_FOLDER_ID)) await drive.trashFile(fileId);
  } catch (err) {
    logger.warn("Could not discard an upload", { fileId, error: (err as Error).message });
  }
}

/** Trash a file its record no longer uses. Never throws: the record is already saved. */
export async function trashReplaced(fileId: string): Promise<void> {
  try {
    await drive.trashFile(fileId);
  } catch (err) {
    logger.warn("Could not remove a file from Drive", { fileId, error: (err as Error).message });
  }
}

/** Validate a body, discarding the files it refers to if the rest is bad. */
export async function parseOrDiscard<T>(
  schema: ZodType<T>,
  body: unknown,
  fileKeys: readonly string[],
): Promise<T> {
  const parsed = schema.safeParse(body ?? {});
  if (parsed.success) return parsed.data;

  for (const key of fileKeys) {
    const fileId = (body as Record<string, unknown> | undefined)?.[key];
    if (typeof fileId === "string" && DRIVE_ID_PATTERN.test(fileId)) {
      await discardUpload(fileId);
    }
  }
  throw new AppError(400, parsed.error.issues.map((issue) => issue.message).join("; "));
}
