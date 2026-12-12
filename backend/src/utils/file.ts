import fs from "node:fs";
import path from "node:path";

export const UPLOADS_DIR = path.join(process.cwd(), "uploads", "notices");

export function ensureDir(dir: string): void {
  fs.mkdirSync(dir, { recursive: true });
}

export function safeDeleteFile(filename: string): void {
  try {
    fs.unlinkSync(path.join(UPLOADS_DIR, filename));
  } catch {
    // Ignore cleanup failures — the file may already be gone.
  }
}
