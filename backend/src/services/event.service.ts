import mongoose, { type QueryFilter } from "mongoose";
import { Event as EventModel, type IEvent, type EventCategory } from "../models/Event";
import { AppError } from "../middleware/error.middleware";
import { parsePagination } from "../utils/pagination";
import { escapeRegex } from "../utils/regex";
import type {
  CreateEventInput,
  EventQueryInput,
  UpdateEventInput,
} from "../validators/event.validator";

export interface EventListResult {
  data: Record<string, unknown>[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

type EventLike = {
  _id: mongoose.Types.ObjectId;
  title: string;
  type: string;
  eventCategory: EventCategory;
  startDate: Date;
  endDate: Date;
  description: string | null;
  venue: string | null;
  coverImage: string | null;
  status: string;
  sponsor: string | null;
  coordinator: string | null;
  organizer: string | null;
  participants: string[];
  achievement: string | null;
  created_by: mongoose.Types.ObjectId | string | null;
  createdAt: Date;
  updatedAt: Date;
};

export function toPublicEvent(doc: EventLike): Record<string, unknown> {
  const base: Record<string, unknown> = {
    id: doc._id.toString(),
    title: doc.title,
    type: doc.type,
    eventCategory: doc.eventCategory,
    startDate: doc.startDate instanceof Date ? doc.startDate.toISOString() : doc.startDate,
    endDate: doc.endDate instanceof Date ? doc.endDate.toISOString() : doc.endDate,
    description: doc.description ?? null,
    venue: doc.venue ?? null,
    coverImage: doc.coverImage ?? null,
    status: doc.status,
    created_by: doc.created_by ? doc.created_by.toString() : null,
    created_at: new Date(doc.createdAt).toISOString(),
    updated_at: new Date(doc.updatedAt).toISOString(),
  };

  if (doc.eventCategory === "departmental") {
    base["sponsor"] = doc.sponsor ?? null;
    base["coordinator"] = doc.coordinator ?? null;
  } else {
    base["organizer"] = doc.organizer ?? null;
    base["participants"] = doc.participants ?? [];
    base["achievement"] = doc.achievement ?? null;
  }

  return base;
}

function buildPagination(
  { page, limit }: { page: number; limit: number },
  total: number,
): EventListResult["pagination"] {
  return { page, limit, total, totalPages: Math.ceil(total / limit) };
}

export async function listEvents(
  category: EventCategory | undefined,
  input: EventQueryInput,
): Promise<EventListResult> {
  const pagination = parsePagination(input.page, input.limit);

  const filters: QueryFilter<IEvent>[] = [];

  if (category) filters.push({ eventCategory: category });

  if (input.status === "all") {
    // no status filter — admin view, show everything including drafts
  } else if (input.status) {
    filters.push({ status: input.status });
  } else {
    filters.push({ status: { $ne: "draft" } });
  }

  if (input.search?.trim()) {
    const pattern = escapeRegex(input.search.trim());
    filters.push({
      $or: [
        { title: { $regex: pattern, $options: "i" } },
        { type: { $regex: pattern, $options: "i" } },
        { description: { $regex: pattern, $options: "i" } },
      ],
    });
  }

  const query: QueryFilter<IEvent> = filters.length > 0 ? { $and: filters } : {};

  const [total, rows] = await Promise.all([
    EventModel.countDocuments(query),
    EventModel.find(query)
      .sort({ startDate: -1 })
      .skip(pagination.offset)
      .limit(pagination.limit)
      .lean(),
  ]);

  return {
    data: rows.map((row) => toPublicEvent(row as unknown as EventLike)),
    pagination: buildPagination(pagination, total),
  };
}

export async function getEventById(id: string): Promise<Record<string, unknown>> {
  if (!mongoose.Types.ObjectId.isValid(id)) throw new AppError(404, "Event not found.");

  const doc = await EventModel.findById(id).lean();
  if (!doc) throw new AppError(404, "Event not found.");

  return toPublicEvent(doc as unknown as EventLike);
}

export async function createEvent(
  input: CreateEventInput,
  createdBy: string | null,
): Promise<Record<string, unknown>> {
  const doc = await EventModel.create({
    ...input,
    created_by: createdBy ? new mongoose.Types.ObjectId(createdBy) : null,
  });

  return toPublicEvent(doc.toObject() as unknown as EventLike);
}

export async function updateEvent(
  id: string,
  input: UpdateEventInput,
): Promise<Record<string, unknown>> {
  if (!mongoose.Types.ObjectId.isValid(id)) throw new AppError(404, "Event not found.");

  const doc = await EventModel.findByIdAndUpdate(
    id,
    { $set: input },
    { new: true, runValidators: true },
  ).lean();

  if (!doc) throw new AppError(404, "Event not found.");

  return toPublicEvent(doc as unknown as EventLike);
}

export async function deleteEvent(id: string): Promise<void> {
  if (!mongoose.Types.ObjectId.isValid(id)) throw new AppError(404, "Event not found.");

  const result = await EventModel.findByIdAndDelete(id);
  if (!result) throw new AppError(404, "Event not found.");
}
