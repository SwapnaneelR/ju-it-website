import mongoose, { Schema, Document, Model, Types } from "mongoose";

export const EVENT_CATEGORIES = ["departmental", "extramural"] as const;
export const EVENT_STATUSES = ["upcoming", "ongoing", "completed", "draft"] as const;

export type EventCategory = (typeof EVENT_CATEGORIES)[number];
export type EventStatus = (typeof EVENT_STATUSES)[number];

export interface IEvent extends Document {
  title: string;
  type: string;
  eventCategory: EventCategory;
  startDate: Date;
  endDate: Date;
  description: string | null;
  venue: string | null;
  coverImage: string | null;
  status: EventStatus;
  sponsor: string | null;
  coordinator: string | null;
  organizer: string | null;
  participants: string[];
  achievement: string | null;
  created_by: Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const eventSchema = new Schema<IEvent>(
  {
    title: { type: String, required: true },
    type: { type: String, required: true },
    eventCategory: { type: String, enum: EVENT_CATEGORIES, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    description: { type: String, default: null },
    venue: { type: String, default: null },
    coverImage: { type: String, default: null },
    status: { type: String, enum: EVENT_STATUSES, default: "upcoming" },
    sponsor: { type: String, default: null },
    coordinator: { type: String, default: null },
    organizer: { type: String, default: null },
    participants: { type: [String], default: [] },
    achievement: { type: String, default: null },
    created_by: { type: Schema.Types.ObjectId, ref: "Admin", default: null },
  },
  { timestamps: true },
);

eventSchema.index({ eventCategory: 1, status: 1, startDate: -1 });
eventSchema.index({ status: 1, startDate: -1 });

export const Event: Model<IEvent> =
  mongoose.models["Event"] ?? mongoose.model<IEvent>("Event", eventSchema);
