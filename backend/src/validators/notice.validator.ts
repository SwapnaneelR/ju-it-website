import { z } from "zod";
import { NOTICE_STATUSES } from "../models/Notice";

export const noticeQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
  category: z.string().trim().optional(),
  search: z.string().trim().optional(),
});

export const createNoticeSchema = z.object({
  title: z.string().trim().min(1, "title is required."),
  description: z.string().trim().optional(),
  category: z.string().trim().optional(),
  status: z.enum(NOTICE_STATUSES).default("published"),
  isPinned: z.string().trim().optional(),
  expiresAt: z.string().trim().optional(),
});

export const manageQuerySchema = noticeQuerySchema.extend({
  tab: z.enum(["live", "drafts", "expired"]).default("live"),
});

// Every field is optional: only what is sent gets changed.
export const updateNoticeSchema = z.object({
  title: z.string().trim().min(1, "title is required.").optional(),
  description: z.string().trim().optional(),
  category: z.string().trim().optional(),
  status: z.enum(NOTICE_STATUSES).optional(),
  isPinned: z.string().trim().optional(),
  expiresAt: z.string().trim().optional(),
});

export type ManageQueryInput = z.infer<typeof manageQuerySchema>;
export type UpdateNoticeInput = z.infer<typeof updateNoticeSchema>;
export type NoticeQueryInput = z.infer<typeof noticeQuerySchema>;
export type CreateNoticeInput = z.infer<typeof createNoticeSchema>;
