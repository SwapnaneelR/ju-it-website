import { put, del } from "@vercel/blob";
import { env } from "../config/env";
import logger from "../utils/logger";

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function isAllowedImageType(mimeType: string): boolean {
  return ALLOWED_MIME_TYPES.includes(mimeType);
}

export function isBlobUrl(url: string): boolean {
  return url.includes(".blob.vercel-storage.com");
}

export async function uploadImage(
  buffer: Buffer,
  filename: string,
  contentType: string,
): Promise<string> {
  const { url } = await put(filename, buffer, {
    access: "public",
    contentType,
    addRandomSuffix: true,
    token: env.BLOB_READ_WRITE_TOKEN || undefined,
  });
  return url;
}

export async function deleteImage(url: string): Promise<void> {
  if (!isBlobUrl(url)) return;
  try {
    await del(url, { token: env.BLOB_READ_WRITE_TOKEN || undefined });
  } catch (err) {
    logger.warn("Could not delete blob image", { url, error: (err as Error).message });
  }
}
