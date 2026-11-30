import { DatabaseSync } from "node:sqlite";
import path from "node:path";

const DB_PATH =
  process.env["DB_PATH"] ?? path.join(process.cwd(), "notices.db");

export const db = new DatabaseSync(DB_PATH);

db.exec("PRAGMA journal_mode = WAL");
db.exec("PRAGMA foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS notices (
    id              TEXT PRIMARY KEY,
    title           TEXT NOT NULL,
    description     TEXT,
    category        TEXT NOT NULL DEFAULT 'General',
    attachment_url  TEXT,
    attachment_type TEXT,
    created_at      TEXT NOT NULL,
    updated_at      TEXT NOT NULL,
    expires_at      TEXT,
    is_pinned       INTEGER NOT NULL DEFAULT 0,
    status          TEXT NOT NULL DEFAULT 'published',
    created_by      TEXT
  );

  CREATE INDEX IF NOT EXISTS idx_notices_status_created ON notices (status, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_notices_pinned ON notices (is_pinned DESC);
`);
import mongoose from "mongoose";

export async function connectDB(): Promise<void> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set in environment variables");

  await mongoose.connect(uri);
  console.log("MongoDB connected");
}
