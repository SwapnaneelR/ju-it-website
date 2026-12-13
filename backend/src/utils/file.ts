/**
 * Files uploaded before attachments moved to Google Drive. They are only read
 * (and deleted with their notice); nothing new is written here.
 */
import fs from "node:fs";
import path from "node:path";

export const UPLOADS_DIR = path.join(process.cwd(), "uploads", "notices");

export function safeDeleteFile(filename: string): void {
  try {
    fs.unlinkSync(path.join(UPLOADS_DIR, filename));
  } catch {
    // Ignore cleanup failures — the file may already be gone.
  }
}
