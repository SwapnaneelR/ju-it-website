import mongoose, { type QueryFilter } from "mongoose";
import { Notice, type INotice } from "../models/Notice";
import { env } from "../config/env";
import { AppError } from "../middleware/error.middleware";
import { parsePagination, type Pagination } from "../utils/pagination";
import { escapeRegex } from "../utils/regex";
import { safeDeleteFile } from "../utils/file";
import type {
  CreateNoticeInput,
  NoticeQueryInput,
} from "../validators/notice.validator";

const ATTACHMENT_BASE_URL = env.ATTACHMENT_BASE_URL.replace(/\/$/, "");

export interface UploadedFile {
  filename: string;
  mimetype: string;
}

interface NoticeLike {
  _id: mongoose.Types.ObjectId;
  title: string;
  description: string | null;
  category: string;
  attachment_url: string | null;
  attachment_type: string | null;
  expires_at: Date | null;
  is_pinned: boolean;
  status: string;
  created_by: mongoose.Types.ObjectId | string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface NoticeListResult {
  data: Record<string, unknown>[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

function mimeToType(mime: string): string {
  const map: Record<string, string> = {
    "application/pdf": "pdf",
    "image/jpeg": "jpeg",
    "image/png": "png",
  };
  return map[mime] ?? "unknown";
}

export function toPublicNotice(doc: NoticeLike): Record<string, unknown> {
  return {
    id: doc._id.toString(),
    title: doc.title,
    description: doc.description ?? null,
    category: doc.category,
    attachment_url: doc.attachment_url
      ? `${ATTACHMENT_BASE_URL}/uploads/notices/${doc.attachment_url}`
      : null,
    attachment_type: doc.attachment_type ?? null,
    created_at: new Date(doc.createdAt).toISOString(),
    updated_at: new Date(doc.updatedAt).toISOString(),
    expires_at: doc.expires_at ? new Date(doc.expires_at).toISOString() : null,
    is_pinned: Boolean(doc.is_pinned),
    status: doc.status,
    created_by: doc.created_by ? doc.created_by.toString() : null,
  };
}

function buildPagination(
  { page, limit }: Pagination,
  total: number,
): NoticeListResult["pagination"] {
  return { page, limit, total, totalPages: Math.ceil(total / limit) };
}

export async function listPublished(
  input: NoticeQueryInput,
): Promise<NoticeListResult> {
  const pagination = parsePagination(input.page, input.limit);

  const filters: QueryFilter<INotice>[] = [
    { status: "published" },
    { $or: [{ expires_at: null }, { expires_at: { $gt: new Date() } }] },
  ];

  const category = input.category?.trim();
  const search = input.search?.trim();

  if (category && category !== "All") {
    filters.push({ category });
  }

  if (search) {
    const pattern = escapeRegex(search);
    filters.push({
      $or: [
        { title: { $regex: pattern, $options: "i" } },
        { description: { $regex: pattern, $options: "i" } },
      ],
    });
  }

  const query: QueryFilter<INotice> = { $and: filters };

  const [total, rows] = await Promise.all([
    Notice.countDocuments(query),
    Notice.find(query)
      .sort({ is_pinned: -1, createdAt: -1 })
      .skip(pagination.offset)
      .limit(pagination.limit)
      .lean(),
  ]);

  return {
    data: rows.map((row) => toPublicNotice(row)),
    pagination: buildPagination(pagination, total),
  };
}

export async function listArchived(
  input: NoticeQueryInput,
): Promise<NoticeListResult> {
  const pagination = parsePagination(input.page, input.limit);

  const query: QueryFilter<INotice> = {
    $or: [
      { status: "archived" },
      { status: "published", expires_at: { $ne: null, $lte: new Date() } },
    ],
  };

  const [total, rows] = await Promise.all([
    Notice.countDocuments(query),
    Notice.find(query)
      .sort({ createdAt: -1 })
      .skip(pagination.offset)
      .limit(pagination.limit)
      .lean(),
  ]);

  return {
    data: rows.map((row) => toPublicNotice(row)),
    pagination: buildPagination(pagination, total),
  };
}

export async function getPublishedById(
  id: string,
): Promise<Record<string, unknown>> {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(404, "Notice not found.");
  }

  const doc = await Notice.findById(id).lean();
  if (!doc) {
    throw new AppError(404, "Notice not found.");
  }

  const expired =
    doc.expires_at != null && new Date(doc.expires_at) <= new Date();
  if (doc.status !== "published" || expired) {
    throw new AppError(404, "Notice not found.");
  }

  return toPublicNotice(doc);
}

function computeExpiresAt(
  raw: string | undefined,
  file: UploadedFile | undefined,
): Date | null {
  const value = raw?.trim() ?? "";

  if (value === "never" || value === "null") {
    return null;
  }

  if (!value) {
    const expiresAt = new Date();
    expiresAt.setUTCDate(expiresAt.getUTCDate() + env.DEFAULT_EXPIRY_DAYS);
    return expiresAt;
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    if (file) safeDeleteFile(file.filename);
    throw new AppError(400, `Invalid expiresAt: "${value}".`);
  }
  if (parsed <= new Date()) {
    if (file) safeDeleteFile(file.filename);
    throw new AppError(400, "expiresAt must be a future date.");
  }

  return parsed;
}

export async function createNotice(
  input: CreateNoticeInput,
  file: UploadedFile | undefined,
  createdBy: string | null,
): Promise<Record<string, unknown>> {
  const expiresAt = computeExpiresAt(input.expiresAt, file);
  const isPinnedRaw = input.isPinned?.toLowerCase();
  const isPinned = isPinnedRaw === "true" || isPinnedRaw === "1";

  try {
    const doc = await Notice.create({
      title: input.title,
      description: input.description || null,
      category: input.category || "General",
      attachment_url: file ? file.filename : null,
      attachment_type: file ? mimeToType(file.mimetype) : null,
      expires_at: expiresAt,
      is_pinned: isPinned,
      status: input.status,
      created_by: createdBy ? new mongoose.Types.ObjectId(createdBy) : null,
    });

    return toPublicNotice(doc.toObject());
  } catch (err) {
    if (file) safeDeleteFile(file.filename);
    throw err;
  }
}
