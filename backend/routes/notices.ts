import { Router, type Request, type Response } from "express";
import multer from "multer";
import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { db } from "../db";
import { upload, UPLOADS_DIR, MAX_FILE_SIZE_MB } from "../middleware/upload";

const router = Router();

const DEFAULT_EXPIRY_DAYS = parseInt(
  process.env["DEFAULT_EXPIRY_DAYS"] ?? "30",
  10,
);
const ATTACHMENT_BASE_URL = (
  process.env["ATTACHMENT_BASE_URL"] ?? "http://localhost:3001"
).replace(/\/$/, "");

const VALID_STATUSES = new Set(["draft", "published", "archived"]);

interface NoticeRow {
  id: string;
  title: string;
  description: string | null;
  category: string;
  attachment_url: string | null;
  attachment_type: string | null;
  created_at: string;
  updated_at: string;
  expires_at: string | null;
  is_pinned: number;
  status: string;
  created_by: string | null;
}

function mimeToType(mime: string): string {
  const map: Record<string, string> = {
    "application/pdf": "pdf",
    "image/jpeg": "jpeg",
    "image/png": "png",
  };
  return map[mime] ?? "unknown";
}

function toPublicNotice(row: NoticeRow) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    attachment_url: row.attachment_url
      ? `${ATTACHMENT_BASE_URL}/uploads/notices/${row.attachment_url}`
      : null,
    attachment_type: row.attachment_type,
    created_at: row.created_at,
    updated_at: row.updated_at,
    expires_at: row.expires_at,
    is_pinned: Boolean(row.is_pinned),
    status: row.status,
    created_by: row.created_by,
  };
}

function safeDeleteFile(filename: string): void {
  try {
    fs.unlinkSync(path.join(UPLOADS_DIR, filename));
  } catch {
    // ignore — file may already be gone
  }
}

// ── GET /notices ─────────────────────────────────────────────────────────────
// Student-facing feed: published, non-expired, pinned first, newest first.

router.get("/notices", (req, res) => {
  const pageStr =
    typeof req.query["page"] === "string" ? req.query["page"] : "1";
  const limitStr =
    typeof req.query["limit"] === "string" ? req.query["limit"] : "20";
  const page = Math.max(1, parseInt(pageStr, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(limitStr, 10) || 20));
  const offset = (page - 1) * limit;

  const category =
    typeof req.query["category"] === "string"
      ? req.query["category"].trim()
      : "";
  const search =
    typeof req.query["search"] === "string"
      ? req.query["search"].trim()
      : "";

  let where =
    "WHERE status = 'published' AND (expires_at IS NULL OR expires_at > datetime('now'))";
  const params: (string | number)[] = [];

  if (category && category !== "All") {
    where += " AND category = ?";
    params.push(category);
  }

  if (search) {
    where += " AND (title LIKE ? OR description LIKE ?)";
    params.push(`%${search}%`, `%${search}%`);
  }

  const countRow = db
    .prepare(`SELECT COUNT(*) as total FROM notices ${where}`)
    .get(...(params as Parameters<ReturnType<typeof db.prepare>["get"]>)) as
    | { total: number }
    | undefined;

  const rows = db
    .prepare(
      `SELECT * FROM notices ${where} ORDER BY is_pinned DESC, created_at DESC LIMIT ? OFFSET ?`,
    )
    .all(
      ...(params as Parameters<ReturnType<typeof db.prepare>["all"]>),
      limit,
      offset,
    ) as NoticeRow[];

  const total = countRow?.total ?? 0;

  res.json({
    success: true,
    data: rows.map(toPublicNotice),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
});

// ── GET /notices/archive ──────────────────────────────────────────────────────
// Admin use: expired and manually-archived notices. Requires API key.

router.get("/notices/archive", (req, res) => {
  const pageStr =
    typeof req.query["page"] === "string" ? req.query["page"] : "1";
  const limitStr =
    typeof req.query["limit"] === "string" ? req.query["limit"] : "20";
  const page = Math.max(1, parseInt(pageStr, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(limitStr, 10) || 20));
  const offset = (page - 1) * limit;

  const where =
    "WHERE status = 'archived' OR (status = 'published' AND expires_at IS NOT NULL AND expires_at <= datetime('now'))";

  const countRow = db
    .prepare(`SELECT COUNT(*) as total FROM notices ${where}`)
    .get() as { total: number } | undefined;

  const rows = db
    .prepare(
      `SELECT * FROM notices ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
    )
    .all(limit, offset) as NoticeRow[];

  const total = countRow?.total ?? 0;

  res.json({
    success: true,
    data: rows.map(toPublicNotice),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
});

// ── GET /notices/:id ──────────────────────────────────────────────────────────
// Single published, non-expired notice.

router.get("/notices/:id", (req, res) => {
  const id = req.params["id"];
  if (!id) {
    res.status(400).json({ success: false, error: "Missing notice id." });
    return;
  }

  const row = db
    .prepare("SELECT * FROM notices WHERE id = ?")
    .get(id) as NoticeRow | undefined;

  if (!row) {
    res.status(404).json({ success: false, error: "Notice not found." });
    return;
  }

  const expired =
    row.expires_at !== null && new Date(row.expires_at) <= new Date();

  if (row.status !== "published" || expired) {
    res.status(404).json({ success: false, error: "Notice not found." });
    return;
  }

  res.json({ success: true, data: toPublicNotice(row) });
});

// ── POST /addnotice ───────────────────────────────────────────────────────────
// Create a new notice. Requires API key. Accepts multipart/form-data.

router.post("/addnotice", (req: Request, res: Response) => {
  upload.single("attachment")(req, res, (err: unknown) => {
    // ── Upload errors ─────────────────────────────────────────────────────
    if (err instanceof multer.MulterError) {
      const message =
        err.code === "LIMIT_FILE_SIZE"
          ? `File too large. Maximum allowed size is ${MAX_FILE_SIZE_MB} MB.`
          : err.message;
      res.status(400).json({ success: false, error: message });
      return;
    }
    if (err instanceof Error) {
      res.status(400).json({ success: false, error: err.message });
      return;
    }

    // ── Validate fields ───────────────────────────────────────────────────
    const title = (req.body.title as string | undefined)?.trim();
    if (!title) {
      if (req.file) safeDeleteFile(req.file.filename);
      res.status(400).json({ success: false, error: "title is required." });
      return;
    }

    const description =
      (req.body.description as string | undefined)?.trim() || null;
    const category =
      (req.body.category as string | undefined)?.trim() || "General";

    const rawStatus =
      (req.body.status as string | undefined)?.trim() ?? "published";
    if (!VALID_STATUSES.has(rawStatus)) {
      if (req.file) safeDeleteFile(req.file.filename);
      res.status(400).json({
        success: false,
        error: `Invalid status "${rawStatus}". Use draft, published, or archived.`,
      });
      return;
    }

    const isPinnedRaw = (req.body.isPinned as string | undefined)?.toLowerCase();
    const is_pinned = isPinnedRaw === "true" || isPinnedRaw === "1" ? 1 : 0;

    const createdBy =
      (req.body.createdBy as string | undefined)?.trim() || null;

    // ── Expiry calculation ────────────────────────────────────────────────
    // "never" / "null"  → store NULL (never expires)
    // omitted / ""      → default window (DEFAULT_EXPIRY_DAYS)
    // ISO date string   → parse, validate future date, store
    const expiresAtRaw =
      (req.body.expiresAt as string | undefined)?.trim() ?? "";
    let expires_at: string | null;

    if (expiresAtRaw === "never" || expiresAtRaw === "null") {
      expires_at = null;
    } else if (!expiresAtRaw) {
      const d = new Date();
      d.setUTCDate(d.getUTCDate() + DEFAULT_EXPIRY_DAYS);
      expires_at = d.toISOString();
    } else {
      const parsed = new Date(expiresAtRaw);
      if (isNaN(parsed.getTime())) {
        if (req.file) safeDeleteFile(req.file.filename);
        res.status(400).json({
          success: false,
          error: `Invalid expiresAt: "${expiresAtRaw}". Use an ISO date string, "never", or omit for the ${DEFAULT_EXPIRY_DAYS}-day default.`,
        });
        return;
      }
      if (parsed <= new Date()) {
        if (req.file) safeDeleteFile(req.file.filename);
        res.status(400).json({
          success: false,
          error: "expiresAt must be a future date.",
        });
        return;
      }
      expires_at = parsed.toISOString();
    }

    // ── Attachment ────────────────────────────────────────────────────────
    const attachment_url = req.file ? req.file.filename : null;
    const attachment_type = req.file ? mimeToType(req.file.mimetype) : null;

    // ── Persist ───────────────────────────────────────────────────────────
    const id = randomUUID();
    const now = new Date().toISOString();

    db.prepare(`
      INSERT INTO notices
        (id, title, description, category, attachment_url, attachment_type,
         created_at, updated_at, expires_at, is_pinned, status, created_by)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      title,
      description,
      category,
      attachment_url,
      attachment_type,
      now,
      now,
      expires_at,
      is_pinned,
      rawStatus,
      createdBy,
    );

    const created = db
      .prepare("SELECT * FROM notices WHERE id = ?")
      .get(id) as NoticeRow;

    res.status(201).json({ success: true, data: toPublicNotice(created) });
  });
});

export default router;
