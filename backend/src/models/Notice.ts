import mongoose, { Schema, Document, Model, Types } from "mongoose";

export const NOTICE_STATUSES = ["draft", "published", "archived"] as const;
export type NoticeStatus = (typeof NOTICE_STATUSES)[number];

export interface INotice extends Document {
  title: string;
  description: string | null;
  category: string;
  /** File name of an upload that predates Google Drive. */
  attachment_url: string | null;
  drive_file_id: string | null;
  attachment_type: string | null;
  expires_at: Date | null;
  is_pinned: boolean;
  status: NoticeStatus;
  created_by: Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const noticeSchema = new Schema<INotice>(
  {
    title: { type: String, required: true },
    description: { type: String, default: null },
    category: { type: String, default: "General" },
    attachment_url: { type: String, default: null },
    drive_file_id: { type: String, default: null },
    attachment_type: { type: String, default: null },
    expires_at: { type: Date, default: null },
    is_pinned: { type: Boolean, default: false },
    status: { type: String, enum: NOTICE_STATUSES, default: "published" },
    created_by: { type: Schema.Types.ObjectId, ref: "Admin", default: null },
  },
  { timestamps: true },
);

noticeSchema.index({ status: 1, createdAt: -1 });
noticeSchema.index({ is_pinned: -1 });
noticeSchema.index({ expires_at: 1 });

export const Notice: Model<INotice> =
  mongoose.models["Notice"] ?? mongoose.model<INotice>("Notice", noticeSchema);
