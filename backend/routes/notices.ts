import { Router, type Request, type Response } from "express";
import multer from "multer";
import fs from "node:fs";
import path from "node:path";
import mongoose from "mongoose";
import { Notice } from "../models/Notice";
import { upload, UPLOADS_DIR, MAX_FILE_SIZE_MB } from "../middleware/upload";
import { authenticate } from "../middleware/auth";

const router = Router();

const DEFAULT_EXPIRY_DAYS = parseInt(
  process.env["DEFAULT_EXPIRY_DAYS"] ?? "30",
  10,
);
const ATTACHMENT_BASE_URL = (
  process.env["ATTACHMENT_BASE_URL"] ?? "http://localhost:5000"
).replace(/\/$/, "");

const VALID_STATUSES = new Set(["draft", "published", "archived"]);

type NoticeStatus = "draft" | "published" | "archived";

function mimeToType(mime: string): string {
  const map: Record<string, string> = {
    "application/pdf": "pdf",
    "image/jpeg": "jpeg",
    "image/png": "png",
  };
  return map[mime] ?? "unknown";
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toPublicNotice(doc: any) {
  return {
    id: (doc._id as mongoose.Types.ObjectId).toString(),
    title: doc.title as string,
    description: (doc.description as string | null) ?? null,
    category: doc.category as string,
    attachment_url: (doc.attachment_url as string | null)
      ? `${ATTACHMENT_BASE_URL}/uploads/notices/${doc.attachment_url as string}`
      : null,
    attachment_type: (doc.attachment_type as string | null) ?? null,
    created_at: (doc.createdAt as Date).toISOString(),
    updated_at: (doc.updatedAt as Date).toISOString(),
    expires_at: (doc.expires_at as Date | null)?.toISOString() ?? null,
    is_pinned: Boolean(doc.is_pinned),
    status: doc.status as string,
    created_by: (doc.created_by as string | null) ?? null,
  };
}

function safeDeleteFile(filename: string): void {
  try {
    fs.unlinkSync(path.join(UPLOADS_DIR, filename));
  } catch {
    // ignore
  }
}

// ── GET /notices ──────────────────────────────────────────────────────────────
router.get("/notices", async (req, res) => {
  const page   = Math.max(1, parseInt(req.query["page"]  as string || "1",  10) || 1);
  const limit  = Math.min(50, Math.max(1, parseInt(req.query["limit"] as string || "20", 10) || 20));
  const offset = (page - 1) * limit;
  const category = (req.query["category"] as string)?.trim() ?? "";
  const search   = (req.query["search"]   as string)?.trim() ?? "";

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filters: any[] = [
    { status: "published" },
    { $or: [{ expires_at: null }, { expires_at: { $gt: new Date() } }] },
  ];

  if (category && category !== "All") filters.push({ category });
  if (search) {
    filters.push({
      $or: [
        { title:       { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ],
    });
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const query: any = { $and: filters };

  const [total, rows] = await Promise.all([
    Notice.countDocuments(query),
    Notice.find(query)
      .sort({ is_pinned: -1, createdAt: -1 })
      .skip(offset)
      .limit(limit)
      .lean(),
  ]);

  res.json({
    success: true,
    data: rows.map(toPublicNotice),
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
});

// ── GET /notices/archive ──────────────────────────────────────────────────────
router.get("/notices/archive", authenticate, async (req, res) => {
  const page   = Math.max(1, parseInt(req.query["page"]  as string || "1",  10) || 1);
  const limit  = Math.min(50, Math.max(1, parseInt(req.query["limit"] as string || "20", 10) || 20));
  const offset = (page - 1) * limit;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const query: any = {
    $or: [
      { status: "archived" },
      { status: "published", expires_at: { $ne: null, $lte: new Date() } },
    ],
  };

  const [total, rows] = await Promise.all([
    Notice.countDocuments(query),
    Notice.find(query)
      .sort({ createdAt: -1 })
      .skip(offset)
      .limit(limit)
      .lean(),
  ]);

  res.json({
    success: true,
    data: rows.map(toPublicNotice),
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
});

// ── GET /notices/:id ──────────────────────────────────────────────────────────
router.get("/notices/:id", async (req, res) => {
  const id = req.params["id"];

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(404).json({ success: false, error: "Notice not found." });
    return;
  }

  const doc = await Notice.findById(id).lean();

  if (!doc) {
    res.status(404).json({ success: false, error: "Notice not found." });
    return;
  }

  const expired =
    doc.expires_at != null && new Date(doc.expires_at) <= new Date();
  if (doc.status !== "published" || expired) {
    res.status(404).json({ success: false, error: "Notice not found." });
    return;
  }

  res.json({ success: true, data: toPublicNotice(doc) });
});

// ── POST /addnotice ───────────────────────────────────────────────────────────
router.post("/addnotice", (req: Request, res: Response) => {
  upload.single("attachment")(req, res, async (err: unknown) => {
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

    const title = (req.body.title as string | undefined)?.trim();
    if (!title) {
      if (req.file) safeDeleteFile(req.file.filename);
      res.status(400).json({ success: false, error: "title is required." });
      return;
    }

    const description = (req.body.description as string | undefined)?.trim() || null;
    const category    = (req.body.category   as string | undefined)?.trim() || "General";
    const rawStatus   = ((req.body.status as string | undefined)?.trim() ?? "published") as NoticeStatus;

    if (!VALID_STATUSES.has(rawStatus)) {
      if (req.file) safeDeleteFile(req.file.filename);
      res
        .status(400)
        .json({ success: false, error: `Invalid status "${rawStatus}".` });
      return;
    }

    const isPinnedRaw = (req.body.isPinned as string | undefined)?.toLowerCase();
    const is_pinned   = isPinnedRaw === "true" || isPinnedRaw === "1";
    const createdBy   = req.admin?.id ?? null;

    const expiresAtRaw = (req.body.expiresAt as string | undefined)?.trim() ?? "";
    let expires_at: Date | null;

    if (expiresAtRaw === "never" || expiresAtRaw === "null") {
      expires_at = null;
    } else if (!expiresAtRaw) {
      const d = new Date();
      d.setUTCDate(d.getUTCDate() + DEFAULT_EXPIRY_DAYS);
      expires_at = d;
    } else {
      const parsed = new Date(expiresAtRaw);
      if (isNaN(parsed.getTime())) {
        if (req.file) safeDeleteFile(req.file.filename);
        res
          .status(400)
          .json({ success: false, error: `Invalid expiresAt: "${expiresAtRaw}".` });
        return;
      }
      if (parsed <= new Date()) {
        if (req.file) safeDeleteFile(req.file.filename);
        res
          .status(400)
          .json({ success: false, error: "expiresAt must be a future date." });
        return;
      }
      expires_at = parsed;
    }

    const attachment_url  = req.file ? req.file.filename : null;
    const attachment_type = req.file ? mimeToType(req.file.mimetype) : null;

    try {
      const doc = await Notice.create({
        title,
        description,
        category,
        attachment_url,
        attachment_type,
        expires_at,
        is_pinned,
        status: rawStatus,
        created_by: createdBy,
      });

      res.status(201).json({ success: true, data: toPublicNotice(doc.toObject()) });
    } catch {
      if (req.file) safeDeleteFile(req.file.filename);
      res.status(500).json({ success: false, error: "Failed to create notice." });
    }
  });
});

export default router;
