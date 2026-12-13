import mongoose from "mongoose";
import { ContactMessage, type IContactMessage } from "../models/ContactMessage";
import { AppError } from "../middleware/error.middleware";
import { parsePagination } from "../utils/pagination";
import type { CreateContactInput, ContactQueryInput } from "../validators/contact.validator";

type ContactDoc = IContactMessage & { _id: mongoose.Types.ObjectId };

function toPublic(doc: ContactDoc | Record<string, unknown>) {
  const d = doc as ContactDoc;
  return {
    id: d._id.toString(),
    name: d.name,
    email: d.email,
    subject: d.subject,
    message: d.message,
    read: d.read,
    created_at: new Date(d.createdAt).toISOString(),
  };
}

export async function createMessage(input: CreateContactInput) {
  const doc = await ContactMessage.create(input);
  return toPublic(doc.toObject() as ContactDoc);
}

export async function listMessages(input: ContactQueryInput) {
  const pagination = parsePagination(input.page, 20);
  const filter: Record<string, unknown> = {};
  if (input.read !== undefined) filter["read"] = input.read === "true";

  const [total, rows] = await Promise.all([
    ContactMessage.countDocuments(filter),
    ContactMessage.find(filter)
      .sort({ createdAt: -1 })
      .skip(pagination.offset)
      .limit(pagination.limit)
      .lean(),
  ]);

  return {
    data: (rows as ContactDoc[]).map(toPublic),
    pagination: {
      page: pagination.page,
      limit: pagination.limit,
      total,
      totalPages: Math.ceil(total / pagination.limit),
    },
  };
}

export async function markRead(id: string): Promise<ReturnType<typeof toPublic>> {
  if (!mongoose.Types.ObjectId.isValid(id)) throw new AppError(404, "Message not found.");
  const doc = await ContactMessage.findByIdAndUpdate(id, { read: true }, { new: true }).lean();
  if (!doc) throw new AppError(404, "Message not found.");
  return toPublic(doc as ContactDoc);
}

export async function deleteMessage(id: string): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(id)) throw new AppError(404, "Message not found.");
  const result = await ContactMessage.findByIdAndDelete(id);
  if (!result) throw new AppError(404, "Message not found.");
}
