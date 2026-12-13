import mongoose, { type QueryFilter } from "mongoose";
import { Notice, type INotice } from "../models/Notice";
import { Admin } from "../models/Admin";
import { env } from "../config/env";
import { AppError } from "../middleware/error.middleware";
import { parsePagination, type Pagination } from "../utils/pagination";
import { escapeRegex } from "../utils/regex";
import { safeDeleteFile } from "../utils/file";
import type {
  CreateNoticeInput,
  ManageQueryInput,
  NoticeQueryInput,
  UpdateNoticeInput,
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

function searchFilter(search: string): QueryFilter<INotice> {
  const pattern = escapeRegex(search);
  return {
    $or: [
      { title: { $regex: pattern, $options: "i" } },
      { description: { $regex: pattern, $options: "i" } },
    ],
  };
}

function tabFilter(tab: ManageQueryInput["tab"]): QueryFilter<INotice> {
  const now = new Date();

  if (tab === "drafts") return { status: "draft" };
  if (tab === "expired") {
    return {
      $or: [
        { status: "archived" },
        { status: "published", expires_at: { $ne: null, $lte: now } },
      ],
    };
  }
  return {
    status: "published",
    $or: [{ expires_at: null }, { expires_at: { $gt: now } }],
  };
}

/** Admin view: every notice in a tab, with the name of whoever posted it. */
export async function listForAdmin(
  input: ManageQueryInput,
): Promise<NoticeListResult> {
  const pagination = parsePagination(input.page, input.limit);
  const search = input.search?.trim();
  const filters = [tabFilter(input.tab)];
  if (search) filters.push(searchFilter(search));
  const query: QueryFilter<INotice> = { $and: filters };

  const [total, rows] = await Promise.all([
    Notice.countDocuments(query),
    Notice.find(query)
      .sort({ is_pinned: -1, createdAt: -1 })
      .skip(pagination.offset)
      .limit(pagination.limit)
      .lean(),
  ]);

  const posterIds = rows.flatMap((row) => (row.created_by ? [row.created_by] : []));
  const posters = await Admin.find({ _id: { $in: posterIds } })
    .select("username")
    .lean();
  const names = new Map(posters.map((p) => [p._id.toString(), p.username]));

  return {
    data: rows.map((row) => ({
      ...toPublicNotice(row),
      created_by_name: names.get(row.created_by?.toString() ?? "") ?? null,
    })),
    pagination: buildPagination(pagination, total),
  };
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
    filters.push(searchFilter(search));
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

export function computeExpiresAt(raw: string | undefined): Date | null {
  const value = raw?.trim() ?? "";

  if (value === "never" || value === "null") {
    return null;
  }

  if (!value) {
    const expiresAt = new Date();
    expiresAt.setUTCDate(expiresAt.getUTCDate() + env.DEFAULT_EXPIRY_DAYS);
    return expiresAt;
  }

  // A date without a time stays valid until the end of that day in India.
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T23:59:59.999+05:30`)
    : new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    throw new AppError(400, `Invalid expiresAt: "${value}".`);
  }
  if (parsed <= new Date()) {
    throw new AppError(400, "expiresAt must be a future date.");
  }

  return parsed;
}

function parsePinned(raw: string): boolean {
  const value = raw.toLowerCase();
  return value === "true" || value === "1";
}

export async function createNotice(
  input: CreateNoticeInput,
  file: UploadedFile | undefined,
  createdBy: string | null,
): Promise<Record<string, unknown>> {
  if (!file) {
    throw new AppError(400, "An attachment is required.");
  }

  try {
    const doc = await Notice.create({
      title: input.title,
      description: input.description || null,
      category: input.category || "General",
      attachment_url: file.filename,
      attachment_type: mimeToType(file.mimetype),
      expires_at: computeExpiresAt(input.expiresAt),
      is_pinned: parsePinned(input.isPinned ?? ""),
      status: input.status,
      created_by: createdBy ? new mongoose.Types.ObjectId(createdBy) : null,
    });

    return toPublicNotice(doc.toObject());
  } catch (err) {
    safeDeleteFile(file.filename);
    throw err;
  }
}

export async function updateNotice(
  id: string,
  input: UpdateNoticeInput,
  file: UploadedFile | undefined,
): Promise<Record<string, unknown>> {
  try {
    const doc = await Notice.findById(id);
    if (!doc) {
      throw new AppError(404, "Notice not found.");
    }

    const wasDraft = doc.status === "draft";
    const oldFile = doc.attachment_url;

    if (input.title !== undefined) doc.title = input.title;
    if (input.description !== undefined) doc.description = input.description || null;
    if (input.category) doc.category = input.category;
    if (input.status) doc.status = input.status;
    if (input.isPinned !== undefined) doc.is_pinned = parsePinned(input.isPinned);
    if (input.expiresAt !== undefined) doc.expires_at = computeExpiresAt(input.expiresAt);
    if (file) {
      doc.attachment_url = file.filename;
      doc.attachment_type = mimeToType(file.mimetype);
    }

    const publishing = input.status === "published";
    if (publishing && !doc.attachment_url) {
      throw new AppError(400, "An attachment is required.");
    }
    if (publishing && doc.expires_at && doc.expires_at <= new Date()) {
      throw new AppError(400, "This notice has expired. Choose a new expiry date.");
    }
    // A draft counts as posted on the day it is published.
    if (publishing && wasDraft) {
      doc.set("createdAt", new Date(), { overwriteImmutable: true });
    }

    await doc.save();
    if (file && oldFile) safeDeleteFile(oldFile);

    return toPublicNotice(doc.toObject());
  } catch (err) {
    if (file) safeDeleteFile(file.filename);
    throw err;
  }
}

export async function deleteNotice(id: string): Promise<void> {
  const doc = await Notice.findByIdAndDelete(id);
  if (!doc) {
    throw new AppError(404, "Notice not found.");
  }
  if (doc.attachment_url) safeDeleteFile(doc.attachment_url);
}
